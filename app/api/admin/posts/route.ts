import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth';
import { listFiles, getFile, putFile } from '@/lib/github';
import matter from 'gray-matter';

export async function GET() {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const files = await listFiles('content/posts');
  const mdFiles = files.filter((f) => f.name.endsWith('.md'));

  const posts = await Promise.all(mdFiles.map(async (f) => {
    const slug = f.name.replace(/\.md$/, '');
    const file = await getFile(`content/posts/${f.name}`);
    if (!file) return { slug, sha: f.sha, publicado: false, titulo: slug };
    const { data } = matter(file.content);
    return {
      slug,
      sha: f.sha,
      titulo: data.titulo || slug,
      publicado: data.publicado !== false, // sem campo = backward compat = publicado
    };
  }));

  return NextResponse.json(posts.sort((a, b) => a.slug < b.slug ? 1 : -1));
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });

  const { slug, content } = await req.json();
  if (!slug || !content) return NextResponse.json({ error: 'slug e content são obrigatórios' }, { status: 400 });

  const path = `content/posts/${slug}.md`;
  const ok = await putFile(path, content, `admin: cria post "${slug}"`);
  return NextResponse.json({ ok });
}
