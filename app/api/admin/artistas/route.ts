import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getFile, putFile } from '@/lib/github';

const FOTOS_PATH = 'content/artistas-fotos.json';

const DEFAULT_FOTOS = JSON.stringify({ 'livia-lavorente': '', 'edilson-schultz': '' }, null, 2);

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const file = await getFile(FOTOS_PATH);
  if (!file) return NextResponse.json({ content: DEFAULT_FOTOS, sha: null });
  return NextResponse.json({ content: file.content, sha: file.sha });
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { content, sha } = await req.json();
  const ok = await putFile(FOTOS_PATH, content, 'admin: atualiza fotos dos artistas', sha ?? undefined);
  if (!ok) return NextResponse.json({ error: 'Falha ao salvar no GitHub' }, { status: 409 });
  return NextResponse.json({ ok: true });
}
