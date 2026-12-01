import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { listFiles, putFile } from '@/lib/github';

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const files = await listFiles('app/content/posts');
  const posts = files
    .filter((f) => f.name.endsWith('.md'))
    .map((f) => ({ slug: f.name.replace(/\.md$/, ''), sha: f.sha }));

  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const { slug, content } = await req.json();
  if (!slug || !content) return NextResponse.json({ error: 'slug e content são obrigatórios' }, { status: 400 });

  const path = `app/content/posts/${slug}.md`;
  const ok = await putFile(path, content, `admin: cria post "${slug}"`);
  return NextResponse.json({ ok });
}
