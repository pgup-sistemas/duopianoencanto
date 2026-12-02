import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getFile, putFile, deleteFile } from '@/lib/github';

type Params = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { slug } = await params;
  const file = await getFile(`content/posts/${slug}.md`);
  if (!file) return NextResponse.json({ error: 'Post não encontrado' }, { status: 404 });
  return NextResponse.json(file);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { slug } = await params;
  const { content, sha } = await req.json();
  const ok = await putFile(`content/posts/${slug}.md`, content, `admin: edita post "${slug}"`, sha);
  if (!ok) return NextResponse.json({ error: 'Falha ao salvar no GitHub (SHA desatualizado?)' }, { status: 409 });
  return NextResponse.json({ ok });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { slug } = await params;
  const file = await getFile(`content/posts/${slug}.md`);
  if (!file) return NextResponse.json({ error: 'Post não encontrado' }, { status: 404 });
  const ok = await deleteFile(`content/posts/${slug}.md`, file.sha, `admin: remove post "${slug}"`);
  return NextResponse.json({ ok });
}
