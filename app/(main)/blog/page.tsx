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

const categoriaImagem: Record<string, string> = {
  evento: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop',
  noticia: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80&auto=format&fit=crop',
  participacao: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&q=80&auto=format&fit=crop',
};

const fallbackImagem = 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=80&auto=format&fit=crop';

export const revalidate = 0;

export default async function BlogPage() {
  const posts = await getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <main className={styles.main}>
      {/* Hero da página */}
      <div className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Novidades</span>
          <h1 className={styles.titulo}>Blog & Eventos</h1>
          <p className={styles.sub}>Notícias, apresentações e participações do Duo PianoEncanto.</p>
        </div>
      </div>

      <div className={styles.inner}>
        {posts.length === 0 ? (
          <p className={styles.vazio}>Nenhum post publicado ainda.</p>
        ) : (
          <>
            {/* Card destaque — full width */}
            {featured && (
              <Link href={`/blog/${featured.slug}`} className={styles.cardFeatured}>
                <div
                  className={styles.cardFeaturedBg}
                  style={{ backgroundImage: `url(${featured.capa || categoriaImagem[featured.categoria] || fallbackImagem})` }}
                  aria-hidden="true"
                />
                <div className={styles.cardFeaturedOverlay} aria-hidden="true" />
                <div className={styles.cardFeaturedBody}>
                  <div className={styles.cardMeta}>
                    <span className={`${styles.cat} ${styles['cat--' + featured.categoria]}`}>
                      {categoriaLabel[featured.categoria] ?? featured.categoria}
                    </span>
                    <span className={styles.data}>
                      {new Date(featured.data + 'T12:00:00').toLocaleDateString('pt-BR', {
                        day: '2-digit', month: 'long', year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className={styles.cardFeaturedTitulo}>{featured.titulo}</h2>
                  <p className={styles.cardFeaturedResumo}>{featured.resumo}</p>
                  <span className={styles.ler}>
                    Ler matéria completa
                    <span className={styles.lerArrow} aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            )}

            {/* Grid dos demais posts */}
            {rest.length > 0 && (
              <div className={styles.grid}>
                {rest.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
                    <div
                      className={styles.cardImg}
                      style={{ backgroundImage: `url(${post.capa || categoriaImagem[post.categoria] || fallbackImagem})` }}
                      aria-hidden="true"
                    />
                    <div className={styles.cardImgOverlay} aria-hidden="true" />
                    <div className={styles.cardBody}>
                      <div className={styles.cardMeta}>
                        <span className={`${styles.cat} ${styles['cat--' + post.categoria]}`}>
                          {categoriaLabel[post.categoria] ?? post.categoria}
                        </span>
                        <span className={styles.data}>
                          {new Date(post.data + 'T12:00:00').toLocaleDateString('pt-BR', {
                            day: '2-digit', month: 'short', year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h2 className={styles.cardTitulo}>{post.titulo}</h2>
                      <p className={styles.cardResumo}>{post.resumo}</p>
                      <span className={styles.ler}>
                        Ler mais <span className={styles.lerArrow} aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
