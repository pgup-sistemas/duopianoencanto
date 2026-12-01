'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styles from '../admin.module.css';

// Editor carregado apenas no cliente (sem SSR)
const MDEditor = dynamic(() => import('@uiw/react-md-editor'), { ssr: false });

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

Escreva o conteúdo do post aqui.
`;

export default function PostEditor({ initialSlug = '', initialContent = TEMPLATE, sha, isNew = false }: Props) {
  const router = useRouter();
  const [slug, setSlug] = useState(initialSlug);
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      setMsg(res.ok ? 'Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    }
    setSaving(false);
  }

  async function uploadImage(file: File) {
    setUploading(true);
    setMsg('');
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
    if (res.ok) {
      const { url } = await res.json();
      const alt = file.name.replace(/\.[^.]+$/, '');
      const mdImg = `\n![${alt}](${url})\n`;
      setContent((prev) => prev + mdImg);
      setMsg(`Imagem enviada: ${url}`);
    } else {
      const { error } = await res.json();
      setMsg(`Erro no upload: ${error}`);
    }
    setUploading(false);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link href="/admin/blog" className={styles.backLink}>
          <ArrowLeft size={14} /> Blog
        </Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className={styles.btnGhost}
            title="Enviar imagem"
          >
            <ImageIcon size={14} /> {uploading ? 'Enviando…' : 'Upload imagem'}
          </button>
          <button onClick={save} disabled={saving} className={styles.btnPrimary}>
            <Save size={15} /> {saving ? 'Salvando…' : 'Salvar'}
          </button>
        </div>
      </div>

      <h1 className={styles.pageTitle}>{isNew ? 'Novo Post' : `Editando: ${slug}`}</h1>

      {isNew && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Slug <span className={styles.hint}>(nome do arquivo, sem .md, sem espaços)</span>
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))}
            placeholder="ex: recital-natal-2026"
            className={styles.input}
          />
        </div>
      )}

      {/* Input de arquivo oculto */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        style={{ display: 'none' }}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); e.target.value = ''; }}
      />

      {/* Editor Markdown com preview */}
      <div className={styles.fieldGroup} data-color-mode="dark">
        <label className={styles.label}>Conteúdo</label>
        <MDEditor
          value={content}
          onChange={(v) => setContent(v ?? '')}
          height={560}
          preview="live"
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
        <p className={styles.infoTitle} style={{ marginTop: '0.75rem' }}>Vídeo do YouTube</p>
        <ul className={styles.infoList}>
          <li><code>{`[youtube id="ID_DO_VIDEO"]`}</code></li>
        </ul>
        <p className={styles.infoTitle} style={{ marginTop: '0.75rem' }}>Áudio do Google Drive</p>
        <ul className={styles.infoList}>
          <li><code>{`[audio drive="ID_DO_ARQUIVO"]`}</code></li>
        </ul>
      </div>

      {msg && <p className={styles.saveMsg}>{msg}</p>}
    </div>
  );
}
