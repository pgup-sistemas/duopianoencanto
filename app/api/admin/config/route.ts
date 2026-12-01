import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { getFile, putFile } from '@/lib/github';

const CONFIG_PATH = 'app/content/site-config.json';

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const file = await getFile(CONFIG_PATH);
  if (!file) return NextResponse.json({ error: 'Config não encontrada' }, { status: 404 });
  return NextResponse.json({ content: file.content, sha: file.sha });
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { content, sha } = await req.json();
  const ok = await putFile(CONFIG_PATH, content, 'admin: atualiza configurações do site', sha);
  return NextResponse.json({ ok });
}
