'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import styles from '../admin.module.css';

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
  const [uploadStatus, setUploadStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function save() {
    if (!slug.trim()) { setUploadStatus('Informe o slug'); return; }
    setSaving(true);
    setUploadStatus('');
    if (isNew) {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, content }),
      });
      if (res.ok) {
        setUploadStatus('Post criado! Deploy em andamento…');
        setTimeout(() => router.push('/admin/blog'), 1500);
      } else {
        setUploadStatus('Erro ao criar post.');
      }
    } else {
      const res = await fetch(`/api/admin/posts/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha }),
      });
      setUploadStatus(res.ok ? 'Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    }
    setSaving(false);
  }

  async function uploadFile(file: File) {
    setUploading(true);
    setUploadStatus(`Enviando ${file.name}…`);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('postSlug', slug || 'sem-slug');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (res.ok) {
        setContent((prev) => prev + `\n${data.markdown}\n`);
        setUploadStatus(`✓ ${file.name} enviado!`);
      } else {
        setUploadStatus(`Erro ${res.status}: ${data.error ?? 'falha no upload'}`);
      }
    } catch (e) {
      setUploadStatus(`Erro de rede: ${e instanceof Error ? e.message : String(e)}`);
    }
    setUploading(false);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link href="/admin/blog" className={styles.backLink}>
          <ArrowLeft size={14} /> Blog
        </Link>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className={styles.btnGhost}
          >
            <Upload size={14} />
            {uploading ? 'Enviando…' : 'Mídia → Drive'}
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

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,audio/mpeg,audio/wav,audio/ogg,audio/flac,video/mp4,video/webm"
        style={{ display: 'none' }}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadFile(f); e.target.value = ''; }}
      />

      <div className={styles.fieldGroup} data-color-mode="dark">
        <label className={styles.label}>Conteúdo</label>
        <MDEditor value={content} onChange={(v) => setContent(v ?? '')} height={560} preview="live" />
      </div>

      <div className={styles.infoBox}>
        <p className={styles.infoTitle}>Upload de mídia → Google Drive</p>
        <ul className={styles.infoList}>
          <li>Clique em <strong>Mídia → Drive</strong> e selecione imagem, áudio ou vídeo</li>
          <li>O arquivo vai direto para a pasta do Drive e o código é inserido no post</li>
          <li><strong>Imagem:</strong> aparece inline no post</li>
          <li><strong>Áudio:</strong> vira um player inline <code>[audio drive="…"]</code></li>
          <li><strong>Vídeo:</strong> vira um link para o Drive</li>
        </ul>
        <p className={styles.infoTitle} style={{ marginTop: '0.75rem' }}>YouTube</p>
        <ul className={styles.infoList}>
          <li>Digite manualmente: <code>{`[youtube id="ID_DO_VIDEO"]`}</code></li>
        </ul>
        <p className={styles.infoTitle} style={{ marginTop: '0.75rem' }}>Campos do frontmatter</p>
        <ul className={styles.infoList}>
          <li><code>titulo</code>, <code>data</code> (YYYY-MM-DD), <code>resumo</code></li>
          <li><code>categoria</code>: <code>evento</code> | <code>noticia</code> | <code>participacao</code></li>
          <li><code>destaque</code>: <code>true</code> para aparecer em destaque</li>
        </ul>
      </div>

      {uploadStatus && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          background: uploadStatus.startsWith('Erro') ? '#3b1212' : '#0f2b1a',
          border: `1px solid ${uploadStatus.startsWith('Erro') ? '#f87171' : '#86efac'}`,
          color: uploadStatus.startsWith('Erro') ? '#f87171' : '#86efac',
          padding: '0.75rem 1.25rem', borderRadius: '8px',
          fontSize: '0.85rem', zIndex: 9999, maxWidth: '420px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}>
          {uploadStatus}
        </div>
      )}
    </div>
  );
}
