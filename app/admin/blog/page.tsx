'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, RefreshCw } from 'lucide-react';
import styles from '../admin.module.css';

interface PostItem { slug: string; sha: string }

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/posts');
    if (res.ok) setPosts(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function remove(slug: string) {
    if (!confirm(`Remover o post "${slug}"?`)) return;
    await fetch(`/api/admin/posts/${slug}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Blog</h1>
        <Link href="/admin/blog/novo" className={styles.btnPrimary}>
          <Plus size={15} /> Novo Post
        </Link>
      </div>

      {loading ? (
        <p className={styles.muted}>Carregando…</p>
      ) : posts.length === 0 ? (
        <p className={styles.muted}>Nenhum post encontrado.</p>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHead}>
            <span>Slug</span>
            <span>Ações</span>
          </div>
          {posts.map((p) => (
            <div key={p.slug} className={styles.tableRow}>
              <span className={styles.tableSlug}>{p.slug}</span>
              <div className={styles.tableActions}>
                <Link href={`/admin/blog/${p.slug}`} className={styles.iconBtn} title="Editar">
                  <Pencil size={15} />
                </Link>
                <a
                  href={`/blog/${p.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconBtn}
                  title="Ver post"
                >
                  ↗
                </a>
                <button onClick={() => remove(p.slug)} className={`${styles.iconBtn} ${styles.iconBtnDanger}`} title="Remover">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <button onClick={load} className={styles.btnGhost}>
        <RefreshCw size={14} /> Atualizar lista
      </button>
    </div>
  );
}
