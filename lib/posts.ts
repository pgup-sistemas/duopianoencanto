import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { remarkEmbeds } from './remarkEmbeds';
import { listFiles, getFile } from './github';

export interface PostMeta {
  slug: string;
  titulo: string;
  data: string;
  resumo: string;
  categoria: string;
  capa?: string;
  destaque?: boolean;
  publicado?: boolean;
}

export interface Post extends PostMeta {
  conteudoHtml: string;
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const files = await listFiles('content/posts');
  const mdFiles = files.filter((f) => f.name.endsWith('.md'));

  const posts = await Promise.all(
    mdFiles.map(async (f) => {
      const slug = f.name.replace(/\.md$/, '');
      const file = await getFile(`content/posts/${f.name}`);
      if (!file) return null;
      const { data } = matter(file.content);
      return { slug, ...data } as PostMeta;
    })
  );

  return posts
    .filter((p): p is PostMeta => p !== null && p.publicado !== false)
    .sort((a, b) => (a.data < b.data ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  const file = await getFile(`content/posts/${slug}.md`);
  if (!file) return null;
  const { data, content } = matter(file.content);
  const processed = await remark().use(remarkEmbeds).use(html, { sanitize: false }).process(content);
  return { slug, ...data, conteudoHtml: processed.toString() } as Post;
}

export async function getPostSlugs(): Promise<string[]> {
  const files = await listFiles('content/posts');
  return files
    .filter((f) => f.name.endsWith('.md'))
    .map((f) => f.name.replace(/\.md$/, ''));
}
