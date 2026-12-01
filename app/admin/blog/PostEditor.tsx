'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import styles from '../admin.module.css';

interface Props {
  initialSlug?: string;
  initialContent?: string;
  sha?: string;
  isNew?: boolean;
}

const TEMPLATE = `---
titulo: ""
data: "${new Date().toISOString().slice(0, 10)}"
resumo: ""
categoria: "noticia"
destaque: false
---

Escreva o conteúdo do post aqui em Markdown.
`;

export default function PostEditor({ initialSlug = '', initialContent = TEMPLATE, sha, isNew = false }: Props) {
  const router = useRouter();
  const [slug, setSlug] = useState(initialSlug);
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function save() {
    if (!slug.trim()) { setMsg('Informe o slug (nome do arquivo sem .md)'); return; }
    setSaving(true);
    setMsg('');

    if (isNew) {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, content }),
      });
      if (res.ok) {
        setMsg('Post criado! Deploy em andamento…');
        setTimeout(() => router.push('/admin/blog'), 1500);
      } else {
        setMsg('Erro ao criar post.');
      }
    } else {
      const res = await fetch(`/api/admin/posts/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha }),
      });
      if (res.ok) {
        setMsg('Salvo! Deploy em andamento…');
      } else {
        setMsg('Erro ao salvar.');
      }
    }
    setSaving(false);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link href="/admin/blog" className={styles.backLink}>
          <ArrowLeft size={14} /> Blog
        </Link>
        <button onClick={save} disabled={saving} className={styles.btnPrimary}>
          <Save size={15} /> {saving ? 'Salvando…' : 'Salvar'}
        </button>
      </div>

      <h1 className={styles.pageTitle}>{isNew ? 'Novo Post' : `Editando: ${slug}`}</h1>

      {isNew && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Slug <span className={styles.hint}>(nome do arquivo, sem .md, sem espaços)</span></label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))}
            placeholder="ex: recital-natal-2026"
            className={styles.input}
          />
        </div>
      )}

      <div className={styles.fieldGroup}>
        <label className={styles.label}>
          Conteúdo Markdown
          <span className={styles.hint}> — frontmatter no topo, conteúdo abaixo</span>
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={styles.textarea}
          spellCheck={false}
        />
      </div>

      <div className={styles.infoBox}>
        <p className={styles.infoTitle}>Campos do frontmatter</p>
        <ul className={styles.infoList}>
          <li><code>titulo</code> — título do post</li>
          <li><code>data</code> — formato YYYY-MM-DD</li>
          <li><code>resumo</code> — resumo para listagem</li>
          <li><code>categoria</code> — <code>evento</code>, <code>noticia</code> ou <code>participacao</code></li>
          <li><code>destaque</code> — <code>true</code> para aparecer em destaque</li>
        </ul>
        <p className={styles.infoTitle} style={{marginTop: '0.75rem'}}>Vídeo do YouTube</p>
        <ul className={styles.infoList}>
          <li>Cole no post: <code>{`[youtube id="ID_DO_VIDEO"]`}</code></li>
          <li>ID está na URL: <code>youtube.com/watch?v=<strong>ID_DO_VIDEO</strong></code></li>
          <li>Com título opcional: <code>{`[youtube id="abc123" titulo="Recital 2025"]`}</code></li>
        </ul>
        <p className={styles.infoTitle} style={{marginTop: '0.75rem'}}>Áudio do Google Drive</p>
        <ul className={styles.infoList}>
          <li>Suba o <code>.mp3</code> no Drive → Compartilhar → "Qualquer pessoa com o link"</li>
          <li>Copie o ID da URL: <code>drive.google.com/file/d/<strong>ID</strong>/view</code></li>
          <li>Cole no post: <code>{`[audio drive="ID_DO_ARQUIVO"]`}</code></li>
          <li>Com título: <code>{`[audio drive="ID" titulo="Ave Maria — Schubert"]`}</code></li>
        </ul>
      </div>

      {msg && <p className={styles.saveMsg}>{msg}</p>}
    </div>
  );
}
