import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { putFile } from '@/lib/github';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MAX_MB = 5;

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get('file') as File | null;

  if (!file) return NextResponse.json({ error: 'Arquivo não enviado' }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: 'Tipo não permitido' }, { status: 400 });
  if (file.size > MAX_MB * 1024 * 1024) return NextResponse.json({ error: `Máximo ${MAX_MB}MB` }, { status: 400 });

  const ext = file.name.split('.').pop() ?? 'jpg';
  const safeName = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .slice(0, 40);
  const filename = `${Date.now()}-${safeName}.${ext}`;
  const path = `public/uploads/${filename}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const content = buffer.toString('base64');

  // Usa a GitHub API diretamente com base64
  const TOKEN = process.env.GITHUB_TOKEN ?? '';
  const REPO = process.env.GITHUB_REPO ?? 'pgup-sistemas/duopianoencanto';
  const BRANCH = process.env.GITHUB_BRANCH ?? 'main';

  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: `upload: imagem ${filename}`,
      content,
      branch: BRANCH,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    return NextResponse.json({ error: err.message ?? 'Erro no upload' }, { status: 500 });
  }

  // URL pública da imagem no site
  const url = `/uploads/${filename}`;
  return NextResponse.json({ url });
}
