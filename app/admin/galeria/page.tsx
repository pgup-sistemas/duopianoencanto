'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, RefreshCw, Upload } from 'lucide-react';
import styles from '../admin.module.css';
import { galeria as defaultGaleria } from '@/data/galeria';

interface FotoGaleria {
  src: string;
  alt: string;
  categoria?: string;
}

export default function AdminGaleriaPage() {
  const [fotos, setFotos] = useState<FotoGaleria[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    const res = await fetch('/api/admin/conteudo/galeria');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setFotos(content ? JSON.parse(content) : defaultGaleria.filter(f => !f.src.includes('placeholder')));
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  async function save(novasFotos?: FotoGaleria[]) {
    setSaving(true);
    setMsg('');
    const lista = novasFotos ?? fotos;
    const content = JSON.stringify(lista, null, 2);

    async function attempt(s: string | null): Promise<boolean> {
      const res = await fetch('/api/admin/conteudo/galeria', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha: s }),
      });
      if (res.ok) { await load(); return true; }
      if (res.status === 409) {
        const r = await fetch('/api/admin/conteudo/galeria');
        if (r.ok) { const d = await r.json(); return attempt(d.sha); }
      }
      return false;
    }

    const ok = await attempt(sha);
    setMsg(ok ? '✓ Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    setSaving(false);
  }

  async function uploadFotos(files: FileList) {
    setUploading(true);
    setMsg('');
    const novas: FotoGaleria[] = [];
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.append('file', file);
      form.append('postSlug', 'galeria');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (res.ok) {
        novas.push({ src: data.url, alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), categoria: '' });
      } else {
        setMsg(`Erro ao enviar ${file.name}: ${data.error}`);
      }
    }
    if (novas.length) {
      const atualizadas = [...fotos, ...novas];
      setFotos(atualizadas);
      await save(atualizadas);
    }
    setUploading(false);
  }

  function update(i: number, field: keyof FotoGaleria, val: string) {
    setFotos(prev => prev.map((f, idx) => idx === i ? { ...f, [field]: val } : f));
  }

  function remove(i: number) {
    if (!confirm('Remover esta foto da galeria?')) return;
    setFotos(prev => prev.filter((_, idx) => idx !== i));
  }

  function move(i: number, dir: -1 | 1) {
    setFotos(prev => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Galeria de Fotos</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => fileRef.current?.click()} disabled={uploading} className={styles.btnGhost} style={{ marginTop: 0 }}>
            <Upload size={14} /> {uploading ? 'Enviando…' : 'Enviar fotos'}
          </button>
          <button onClick={() => save()} disabled={saving} className={styles.btnPrimary}>
            {saving ? 'Salvando…' : 'Salvar ordem / legendas'}
          </button>
        </div>
      </div>

      <p className={styles.muted} style={{ marginBottom: '1.5rem' }}>
        {fotos.length} foto{fotos.length !== 1 ? 's' : ''} na galeria. Envie várias de uma vez. Arraste a ordem usando ▲▼.
      </p>

      {fotos.length === 0 ? (
        <div style={{
          border: '2px dashed rgba(198,161,91,0.2)', borderRadius: 10, padding: '3rem',
          textAlign: 'center', color: '#5a5450',
        }}>
          <p style={{ margin: '0 0 1rem', fontSize: '0.9rem' }}>Nenhuma foto na galeria ainda.</p>
          <button onClick={() => fileRef.current?.click()} className={styles.btnPrimary}>
            <Upload size={14} /> Enviar primeiras fotos
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {fotos.map((foto, i) => (
            <div key={i} style={{
              background: '#161616', border: '1px solid rgba(198,161,91,0.1)',
              borderRadius: 8, overflow: 'hidden',
            }}>
              {/* Thumb */}
              <div style={{ position: 'relative', aspectRatio: '4/3', background: '#111' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={foto.src} alt={foto.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <button onClick={() => remove(i)}
                  style={{
                    position: 'absolute', top: 6, right: 6,
                    background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(248,113,113,0.4)',
                    borderRadius: 5, color: '#f87171', width: 28, height: 28,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  }}>
                  <Trash2 size={13} />
                </button>
              </div>

              {/* Campos */}
              <div style={{ padding: '0.75rem' }}>
                <input value={foto.alt} onChange={e => update(i, 'alt', e.target.value)}
                  placeholder="Legenda / descrição" className={styles.input}
                  style={{ padding: '0.3rem 0.5rem', fontSize: '0.78rem', marginBottom: '0.4rem' }} />
                <input value={foto.categoria ?? ''} onChange={e => update(i, 'categoria', e.target.value)}
                  placeholder="Categoria (ex: Concerto, Casamento…)" className={styles.input}
                  style={{ padding: '0.3rem 0.5rem', fontSize: '0.78rem' }} />

                <div style={{ display: 'flex', gap: 4, marginTop: '0.4rem', justifyContent: 'flex-end' }}>
                  <button onClick={() => move(i, -1)} disabled={i === 0}
                    style={{ background: 'none', border: '1px solid rgba(198,161,91,0.15)', borderRadius: 4, color: '#7a7570', width: 26, height: 26, cursor: 'pointer', fontSize: '0.75rem' }}>▲</button>
                  <button onClick={() => move(i, 1)} disabled={i === fotos.length - 1}
                    style={{ background: 'none', border: '1px solid rgba(198,161,91,0.15)', borderRadius: 4, color: '#7a7570', width: 26, height: 26, cursor: 'pointer', fontSize: '0.75rem' }}>▼</button>
                  <span style={{ fontSize: '0.7rem', color: '#5a5450', alignSelf: 'center', marginLeft: 4 }}>#{i + 1}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Card para adicionar */}
          <div onClick={() => fileRef.current?.click()} style={{
            border: '2px dashed rgba(198,161,91,0.15)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            aspectRatio: '4/3', cursor: 'pointer', color: '#5a5450',
            flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem',
            transition: 'border-color 0.2s, color 0.2s',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(198,161,91,0.4)'; (e.currentTarget as HTMLElement).style.color = '#C6A15B'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(198,161,91,0.15)'; (e.currentTarget as HTMLElement).style.color = '#5a5450'; }}
          >
            <Plus size={28} />
            <span>Adicionar fotos</span>
          </div>
        </div>
      )}

      <button onClick={load} className={styles.btnGhost} style={{ marginTop: '1.5rem' }}>
        <RefreshCw size={14} /> Recarregar
      </button>

      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple style={{ display: 'none' }}
        onChange={e => { const f = e.target.files; if (f?.length) uploadFotos(f); e.target.value = ''; }} />

      {msg && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          background: msg.startsWith('Erro') ? '#3b1212' : '#0f2b1a',
          border: `1px solid ${msg.startsWith('Erro') ? '#f87171' : '#86efac'}`,
          color: msg.startsWith('Erro') ? '#f87171' : '#86efac',
          padding: '0.75rem 1.25rem', borderRadius: '8px', fontSize: '0.85rem',
          zIndex: 9999, boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}>{msg}</div>
      )}
    </div>
  );
}
