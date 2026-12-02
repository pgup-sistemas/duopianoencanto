'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Upload, Image as ImageIcon, Eye, EyeOff } from 'lucide-react';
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

interface Frontmatter {
  titulo: string;
  data: string;
  resumo: string;
  categoria: string;
  capa: string;
  destaque: boolean;
  publicado: boolean;
}

function parseFrontmatter(raw: string): { fm: Frontmatter; body: string } {
  const defaultFm: Frontmatter = {
    titulo: '',
    data: new Date().toISOString().slice(0, 10),
    resumo: '',
    categoria: 'noticia',
    capa: '',
    destaque: false,
    publicado: false,
  };

  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { fm: defaultFm, body: raw };

  const yamlStr = match[1];
  const body = match[2].trimStart();
  const fm = { ...defaultFm };

  for (const line of yamlStr.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim().replace(/^"(.*)"$/, '$1');
    if (key === 'titulo') fm.titulo = val;
    else if (key === 'data') fm.data = val;
    else if (key === 'resumo') fm.resumo = val;
    else if (key === 'categoria') fm.categoria = val;
    else if (key === 'capa') fm.capa = val;
    else if (key === 'destaque') fm.destaque = val === 'true';
    else if (key === 'publicado') fm.publicado = val === 'true';
  }

  return { fm, body };
}

function yamlStr(val: string): string {
  // escape internal quotes and wrap safely
  return `"${val.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function buildContent(fm: Frontmatter, body: string): string {
  const lines = [
    '---',
    `titulo: ${yamlStr(fm.titulo)}`,
    `data: "${fm.data}"`,
    `resumo: ${yamlStr(fm.resumo)}`,
    `categoria: "${fm.categoria}"`,
  ];
  if (fm.capa) lines.push(`capa: ${yamlStr(fm.capa)}`);
  lines.push(`destaque: ${fm.destaque}`);
  lines.push(`publicado: ${fm.publicado}`);
  lines.push('---', '', body.trim());
  return lines.join('\n');
}

const CATEGORIAS = [
  { value: 'noticia', label: 'Notícia' },
  { value: 'evento', label: 'Evento' },
  { value: 'participacao', label: 'Participação' },
];

export default function PostEditor({ initialSlug = '', initialContent = '', sha, isNew = false }: Props) {
  const router = useRouter();
  const { fm: initFm, body: initBody } = parseFrontmatter(initialContent || `---
titulo: ""
data: "${new Date().toISOString().slice(0, 10)}"
resumo: ""
categoria: "noticia"
capa: ""
destaque: false
publicado: false
---

`);

  const [slug, setSlug] = useState(initialSlug);
  const [fm, setFm] = useState<Frontmatter>(initFm);
  const [body, setBody] = useState(initBody);
  const bodyRef = useRef(initBody);
  const [currentSha, setCurrentSha] = useState(sha);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const capaInputRef = useRef<HTMLInputElement>(null);

  function updateFm(key: keyof Frontmatter, value: string | boolean) {
    setFm(prev => ({ ...prev, [key]: value }));
  }

  async function save(overridePublicado?: boolean) {
    if (!slug.trim()) { setStatus('Informe o slug'); return; }
    setSaving(true);
    setStatus('');
    const fmToSave = overridePublicado !== undefined ? { ...fm, publicado: overridePublicado } : fm;
    if (overridePublicado !== undefined) setFm(fmToSave);
    const content = buildContent(fmToSave, bodyRef.current);
    if (isNew) {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, content }),
      });
      if (res.ok) {
        setStatus('Post criado!');
        setTimeout(() => router.push('/admin/blog'), 1500);
      } else setStatus('Erro ao criar post.');
    } else {
      // busca SHA atual caso esteja desatualizado
      let shaToUse = currentSha;
      if (!shaToUse) {
        const r = await fetch(`/api/admin/posts/${slug}`);
        if (r.ok) { const d = await r.json(); shaToUse = d.sha; setCurrentSha(d.sha); }
      }
      const res = await fetch(`/api/admin/posts/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha: shaToUse }),
      });
      if (res.ok) {
        // atualiza SHA para próximo save sem recarregar a página
        const updated = await fetch(`/api/admin/posts/${slug}`);
        if (updated.ok) { const d = await updated.json(); setCurrentSha(d.sha); }
        setStatus('Salvo!');
      } else {
        const err = await res.json().catch(() => ({}));
        if (res.status === 409) {
          // SHA desatualizado — busca novo SHA e tenta novamente
          const r2 = await fetch(`/api/admin/posts/${slug}`);
          if (r2.ok) {
            const d = await r2.json();
            setCurrentSha(d.sha);
            const retry = await fetch(`/api/admin/posts/${slug}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ content, sha: d.sha }),
            });
            if (retry.ok) {
              const upd = await fetch(`/api/admin/posts/${slug}`);
              if (upd.ok) { const d2 = await upd.json(); setCurrentSha(d2.sha); }
              setStatus('Salvo!');
            } else {
              setStatus('Erro ao salvar (conflito).');
            }
          }
        } else {
          setStatus(`Erro: ${err.error ?? 'falha ao salvar'}`);
        }
      }
    }
    setSaving(false);
  }

  async function uploadFile(file: File, forCapa = false) {
    setUploading(true);
    setStatus(`Enviando ${file.name}…`);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('postSlug', slug || 'geral');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (res.ok) {
        if (forCapa) {
          // Extrai URL da imagem do markdown retornado
          const urlMatch = data.markdown.match(/\(([^)]+)\)/);
          if (urlMatch) updateFm('capa', urlMatch[1]);
          setStatus('✓ Capa definida!');
        } else {
          setBody(prev => { const next = prev + `\n${data.markdown}\n`; bodyRef.current = next; return next; });
          setStatus(`✓ ${file.name} enviado!`);
        }
      } else {
        setStatus(`Erro ${res.status}: ${data.error ?? 'falha'}`);
      }
    } catch (e) {
      setStatus(`Erro: ${e instanceof Error ? e.message : String(e)}`);
    }
    setUploading(false);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <Link href="/admin/blog" className={styles.backLink}>
          <ArrowLeft size={14} /> Blog
        </Link>
      </div>

      <h1 className={styles.pageTitle}>{isNew ? 'Novo Post' : `Editando: ${slug}`}</h1>

      {/* Slug (só novo) */}
      {isNew && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Slug <span className={styles.hint}>(sem espaços, sem .md)</span></label>
          <input
            type="text"
            value={slug}
            onChange={e => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''))}
            placeholder="ex: recital-natal-2026"
            className={styles.input}
          />
        </div>
      )}

      {/* Título */}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Título</label>
        <input type="text" value={fm.titulo} onChange={e => updateFm('titulo', e.target.value)}
          placeholder="Título do post" className={styles.input} />
      </div>

      {/* Data + Categoria + Destaque */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <label className={styles.label}>Data</label>
          <input type="date" value={fm.data} onChange={e => updateFm('data', e.target.value)} className={styles.input} />
        </div>
        <div>
          <label className={styles.label}>Categoria</label>
          <select value={fm.categoria} onChange={e => updateFm('categoria', e.target.value)}
            className={styles.input} style={{ cursor: 'pointer' }}>
            {CATEGORIAS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '2px' }}>
          <label className={styles.label}>Destaque</label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#9e9589', fontSize: '0.85rem' }}>
            <input type="checkbox" checked={fm.destaque} onChange={e => updateFm('destaque', e.target.checked)}
              style={{ width: 16, height: 16, accentColor: '#C6A15B' }} />
            Post em destaque
          </label>
        </div>
      </div>

      {/* Resumo */}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Resumo <span className={styles.hint}>(aparece no card do blog)</span></label>
        <input type="text" value={fm.resumo} onChange={e => updateFm('resumo', e.target.value)}
          placeholder="Breve descrição do post" className={styles.input} />
      </div>

      {/* Imagem de capa */}
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Imagem de capa <span className={styles.hint}>(aparece no card)</span></label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input type="text" value={fm.capa} onChange={e => updateFm('capa', e.target.value)}
            placeholder="URL da imagem (ou use o botão para fazer upload)" className={styles.input} />
          <button onClick={() => capaInputRef.current?.click()} disabled={uploading}
            className={styles.btnGhost} style={{ whiteSpace: 'nowrap', marginTop: 0 }}>
            <ImageIcon size={14} /> Upload
          </button>
        </div>
        {fm.capa && (
          <img src={fm.capa} alt="capa" style={{ marginTop: '0.5rem', maxHeight: 120, borderRadius: 6, border: '1px solid rgba(198,161,91,0.2)' }} />
        )}
      </div>

      {/* Editor de conteúdo */}
      <div className={styles.fieldGroup} data-color-mode="dark">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <label className={styles.label} style={{ margin: 0 }}>Conteúdo</label>
            <span style={{
              fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.05em',
              padding: '2px 8px', borderRadius: 4,
              background: fm.publicado ? 'rgba(134,239,172,0.12)' : 'rgba(251,191,36,0.12)',
              color: fm.publicado ? '#86efac' : '#fbbf24',
              border: `1px solid ${fm.publicado ? 'rgba(134,239,172,0.3)' : 'rgba(251,191,36,0.3)'}`,
            }}>
              {fm.publicado ? '● Publicado' : '○ Rascunho'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={() => fileInputRef.current?.click()} disabled={uploading} className={styles.btnGhost}>
              <Upload size={14} /> {uploading ? 'Enviando…' : 'Mídia'}
            </button>
            {fm.publicado ? (
              <button onClick={() => save(false)} disabled={saving} className={styles.btnGhost}
                style={{ color: '#fbbf24', borderColor: 'rgba(251,191,36,0.4)' }}>
                <EyeOff size={14} /> {saving ? 'Salvando…' : 'Despublicar'}
              </button>
            ) : (
              <button onClick={() => save(false)} disabled={saving} className={styles.btnGhost}>
                <Save size={14} /> {saving ? 'Salvando…' : 'Salvar rascunho'}
              </button>
            )}
            <button onClick={() => save(true)} disabled={saving} className={styles.btnPrimary}>
              <Eye size={15} /> {saving ? 'Salvando…' : fm.publicado ? 'Atualizar' : 'Publicar'}
            </button>
          </div>
        </div>
        <MDEditor value={body} onChange={v => { const val = v ?? ''; setBody(val); bodyRef.current = val; }} height={480} preview="live" />
      </div>

      {/* Inputs ocultos */}
      <input ref={fileInputRef} type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,audio/mpeg,audio/wav,audio/ogg,audio/flac,video/mp4,video/webm"
        style={{ display: 'none' }}
        onChange={e => { const f = e.target.files?.[0]; if (f) uploadFile(f); e.target.value = ''; }} />
      <input ref={capaInputRef} type="file" accept="image/*" style={{ display: 'none' }}
        onChange={e => { const f = e.target.files?.[0]; if (f) uploadFile(f, true); e.target.value = ''; }} />

      {status && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          background: status.startsWith('Erro') ? '#3b1212' : '#0f2b1a',
          border: `1px solid ${status.startsWith('Erro') ? '#f87171' : '#86efac'}`,
          color: status.startsWith('Erro') ? '#f87171' : '#86efac',
          padding: '0.75rem 1.25rem', borderRadius: '8px', fontSize: '0.85rem',
          zIndex: 9999, maxWidth: '420px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}>
          {status}
        </div>
      )}
    </div>
  );
}
