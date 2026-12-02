import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';

const ALLOWED_IMAGE = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_AUDIO = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/flac'];
const ALLOWED_VIDEO = ['video/mp4', 'video/webm', 'video/quicktime'];
const MAX_MB_IMAGE = 10;
const MAX_MB_MEDIA = 200;

const FOLDER = process.env.CLOUDINARY_FOLDER ?? 'duopianoencanto';

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get('file') as File | null;
  const postSlug = (form.get('postSlug') as string) || 'geral';

  if (!file) return NextResponse.json({ error: 'Arquivo não enviado' }, { status: 400 });

  const isImage = ALLOWED_IMAGE.includes(file.type);
  const isAudio = ALLOWED_AUDIO.includes(file.type);
  const isVideo = ALLOWED_VIDEO.includes(file.type);

  if (!isImage && !isAudio && !isVideo) {
    return NextResponse.json({ error: `Tipo não permitido: ${file.type}` }, { status: 400 });
  }

  const maxMB = isImage ? MAX_MB_IMAGE : MAX_MB_MEDIA;
  if (file.size > maxMB * 1024 * 1024) {
    return NextResponse.json({ error: `Máximo ${maxMB}MB para este tipo` }, { status: 400 });
  }

  const safeName = file.name
    .toLowerCase()
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9\-_]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);
  const finalName = `${postSlug}-${Date.now()}-${safeName}`;

  const resourceType = isImage ? 'image' : isVideo ? 'video' : 'raw';
  const subfolder = isImage ? 'imagens' : isAudio ? 'audios' : 'videos';
  const folder = `${FOLDER}/${subfolder}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const result = await uploadToCloudinary(buffer, { folder, resourceType, filename: finalName });

    let markdown = '';
    if (isImage) {
      markdown = `![${file.name}](${result.secureUrl})`;
    } else if (isAudio) {
      // Cloudinary audio: embed via raw URL
      markdown = `[audio url="${result.secureUrl}" titulo="${file.name.replace(/\.[^.]+$/, '')}"]`;
    } else {
      markdown = `[Link: ${file.name}](${result.secureUrl})`;
    }

    return NextResponse.json({
      id: result.publicId,
      url: result.secureUrl,
      markdown,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Erro no upload';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
