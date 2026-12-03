import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getFile, putFile } from '@/lib/github';

type Params = { params: Promise<{ secao: string }> };

const SECOES_PERMITIDAS = ['repertorio', 'galeria', 'videos'];

export async function GET(_req: NextRequest, { params }: Params) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { secao } = await params;
  if (!SECOES_PERMITIDAS.includes(secao)) return NextResponse.json({ error: 'Seção inválida' }, { status: 400 });

  const file = await getFile(`content/${secao}.json`);
  if (!file) return NextResponse.json({ content: null, sha: null });
  return NextResponse.json({ content: file.content, sha: file.sha });
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { secao } = await params;
  if (!SECOES_PERMITIDAS.includes(secao)) return NextResponse.json({ error: 'Seção inválida' }, { status: 400 });

  const { content, sha } = await req.json();
  const ok = await putFile(`content/${secao}.json`, content, `admin: atualiza ${secao}`, sha ?? undefined);
  if (!ok) return NextResponse.json({ error: 'Falha ao salvar (SHA desatualizado?)' }, { status: 409 });
  return NextResponse.json({ ok: true });
}
