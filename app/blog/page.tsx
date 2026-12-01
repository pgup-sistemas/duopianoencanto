import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from '@/data/site';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Blog — Notícias e Eventos',
  description: 'Acompanhe as novidades, eventos e participações do Duo PianoEncanto.',
  openGraph: {
    title: 'Blog — Duo PianoEncanto',
    description: 'Notícias, eventos e participações do Duo PianoEncanto.',
    url: `${siteConfig.url}/blog`,
  },
};

const categoriaLabel: Record<string, string> = {
  evento: 'Evento',
  noticia: 'Notícia',
  participacao: 'Participação',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <span className={styles.eyebrow}>Novidades</span>
        <h1 className={styles.titulo}>Blog & Eventos</h1>
        <p className={styles.sub}>Notícias, apresentações e participações do Duo PianoEncanto.</p>
      </div>

      <div className={styles.inner}>
        {posts.length === 0 ? (
          <p className={styles.vazio}>Nenhum post publicado ainda.</p>
        ) : (
          <div className={styles.grid}>
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cat}>{categoriaLabel[post.categoria] ?? post.categoria}</span>
                  <span className={styles.data}>
                    {new Date(post.data + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <h2 className={styles.cardTitulo}>{post.titulo}</h2>
                <p className={styles.cardResumo}>{post.resumo}</p>
                <span className={styles.ler}>Ler mais →</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
