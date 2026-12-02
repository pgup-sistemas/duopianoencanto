import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPostSlugs } from '@/lib/posts';
import { siteConfig } from '@/data/site';
import styles from './post.module.css';

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.titulo,
    description: post.resumo,
    openGraph: {
      title: post.titulo,
      description: post.resumo,
      url: `${siteConfig.url}/blog/${slug}`,
      ...(post.capa ? { images: [post.capa] } : {}),
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <Link href="/blog" className={styles.voltar}>← Blog & Eventos</Link>

        <header className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.cat}>{post.categoria}</span>
            <span className={styles.data}>
              {new Date(post.data + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </span>
          </div>
          <h1 className={styles.titulo}>{post.titulo}</h1>
          <p className={styles.resumo}>{post.resumo}</p>
        </header>

        <article
          className={styles.conteudo}
          dangerouslySetInnerHTML={{ __html: post.conteudoHtml }}
        />

        <div className={styles.footer}>
          <Link href="/blog" className={styles.voltarFooter}>← Voltar para o blog</Link>
        </div>
      </div>
    </main>
  );
}
