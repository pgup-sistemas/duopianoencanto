import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { remarkEmbeds } from './remarkEmbeds';

const postsDir = path.join(process.cwd(), 'content/posts');

export interface PostMeta {
  slug: string;
  titulo: string;
  data: string;         // 'YYYY-MM-DD'
  resumo: string;
  categoria: string;    // 'evento' | 'noticia' | 'participacao'
  capa?: string;        // URL da imagem de capa (opcional)
  destaque?: boolean;
}

export interface Post extends PostMeta {
  conteudoHtml: string;
}

function getSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

export function getAllPosts(): PostMeta[] {
  return getSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(postsDir, `${slug}.md`), 'utf8');
      const { data } = matter(raw);
      return { slug, ...data } as PostMeta;
    })
    .sort((a, b) => (a.data < b.data ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  const filePath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkEmbeds).use(html, { sanitize: false }).process(content);
  return { slug, ...data, conteudoHtml: processed.toString() } as Post;
}

export function getPostSlugs(): string[] {
  return getSlugs();
}
