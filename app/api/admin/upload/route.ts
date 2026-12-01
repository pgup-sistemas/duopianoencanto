import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { uploadToDrive } from '@/lib/gdrive';

const ALLOWED_IMAGE = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_AUDIO = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/flac'];
const ALLOWED_VIDEO = ['video/mp4', 'video/webm', 'video/quicktime'];
const MAX_MB_IMAGE = 5;
const MAX_MB_MEDIA = 200;

// IDs das pastas no Google Drive (configurar como env vars)
// GDRIVE_FOLDER_IMAGES, GDRIVE_FOLDER_AUDIO, GDRIVE_FOLDER_VIDEO
// Se não configurado, usa a pasta raiz da conta de serviço

function getFolderId(mimeType: string): string {
  if (ALLOWED_IMAGE.includes(mimeType)) {
    return process.env.GDRIVE_FOLDER_IMAGES ?? process.env.GDRIVE_FOLDER_ROOT ?? 'root';
  }
  if (ALLOWED_AUDIO.includes(mimeType)) {
    return process.env.GDRIVE_FOLDER_AUDIO ?? process.env.GDRIVE_FOLDER_ROOT ?? 'root';
  }
  return process.env.GDRIVE_FOLDER_VIDEO ?? process.env.GDRIVE_FOLDER_ROOT ?? 'root';
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get('file') as File | null;
  const postSlug = (form.get('postSlug') as string) ?? '';

  if (!file) return NextResponse.json({ error: 'Arquivo não enviado' }, { status: 400 });

  const isImage = ALLOWED_IMAGE.includes(file.type);
  const isAudio = ALLOWED_AUDIO.includes(file.type);
  const isVideo = ALLOWED_VIDEO.includes(file.type);

  if (!isImage && !isAudio && !isVideo) {
    return NextResponse.json({ error: 'Tipo não permitido' }, { status: 400 });
  }

  const maxMB = isImage ? MAX_MB_IMAGE : MAX_MB_MEDIA;
  if (file.size > maxMB * 1024 * 1024) {
    return NextResponse.json({ error: `Máximo ${maxMB}MB para este tipo` }, { status: 400 });
  }

  // Nome do arquivo: slug do post + timestamp + nome original
  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-');
  const prefix = postSlug ? `${postSlug}-` : '';
  const finalName = `${prefix}${Date.now()}-${safeName}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const folderId = getFolderId(file.type);

  try {
    const result = await uploadToDrive(
      { buffer, name: finalName, mimeType: file.type },
      folderId
    );

    // Retorna dados para inserir no Markdown
    let markdown = '';
    if (isImage) {
      markdown = `![${file.name}](${result.embedUrl})`;
    } else if (isAudio) {
      markdown = `[audio drive="${result.id}" titulo="${file.name.replace(/\.[^.]+$/, '')}"]`;
    } else {
      markdown = `[Link: ${file.name}](${result.driveUrl})`;
    }

    return NextResponse.json({
      id: result.id,
      name: result.name,
      driveUrl: result.driveUrl,
      embedUrl: result.embedUrl,
      markdown,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Erro no upload';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
