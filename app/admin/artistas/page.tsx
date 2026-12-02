'use client';

import { useEffect, useRef, useState } from 'react';
import { RefreshCw, Upload, User } from 'lucide-react';
import styles from '../admin.module.css';
import { artistas } from '@/data/artistas';

interface FotosMap { [slug: string]: string }

export default function AdminArtistasPage() {
  const [fotos, setFotos] = useState<FotosMap>({});
  const [sha, setSha] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  async function load() {
    const res = await fetch('/api/admin/artistas');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setFotos(JSON.parse(content));
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  async function uploadFoto(slug: string, file: File) {
    setUploading(slug);
    setMsg('');
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('postSlug', `artista-${slug}`);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) { setMsg(`Erro: ${data.error ?? 'falha no upload'}`); return; }

      const newFotos = { ...fotos, [slug]: data.url };
      await saveFotos(newFotos);
    } catch (e) {
      setMsg(`Erro: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setUploading(null);
    }
  }

  async function saveFotos(newFotos: FotosMap) {
    let shaToUse = sha;
    if (!shaToUse) {
      const r = await fetch('/api/admin/artistas');
      if (r.ok) { const d = await r.json(); shaToUse = d.sha; }
    }
    const res = await fetch('/api/admin/artistas', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: JSON.stringify(newFotos, null, 2), sha: shaToUse }),
    });
    if (res.ok) {
      setFotos(newFotos);
      setMsg('✓ Foto salva! Deploy em andamento…');
      await load();
    } else if (res.status === 409) {
      const r2 = await fetch('/api/admin/artistas');
      if (r2.ok) {
        const d = await r2.json();
        setSha(d.sha);
        const retry = await fetch('/api/admin/artistas', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: JSON.stringify(newFotos, null, 2), sha: d.sha }),
        });
        if (retry.ok) {
          setFotos(newFotos);
          setMsg('✓ Foto salva! Deploy em andamento…');
          await load();
        } else {
          setMsg('Erro ao salvar (conflito).');
        }
      }
    } else {
      const err = await res.json().catch(() => ({}));
      setMsg(`Erro: ${err.error ?? 'falha ao salvar'}`);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Artistas — Fotos</h1>
      </div>
      <p className={styles.muted} style={{ marginBottom: '2rem' }}>
        Faça upload da foto de perfil de cada artista. A imagem será salva no Cloudinary e exibida na seção &quot;Os Músicos&quot; e nas páginas de perfil.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {artistas.map((artista) => {
          const fotoUrl = fotos[artista.slug] || '';
          const isUploading = uploading === artista.slug;

          return (
            <div key={artista.slug} style={{
              background: '#161616',
              border: '1px solid rgba(198,161,91,0.1)',
              borderRadius: 10,
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}>
              {/* Foto */}
              <div style={{
                width: 120, height: 120, borderRadius: '50%', overflow: 'hidden',
                background: '#1e1e1e', border: '2px solid rgba(198,161,91,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {fotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fotoUrl} alt={artista.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <User size={48} color="#5a5450" />
                )}
              </div>

              {/* Info */}
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.95rem', fontWeight: 500, color: '#e8e3da', margin: 0 }}>{artista.nome}</p>
                <p style={{ fontSize: '0.78rem', color: '#6b6460', margin: '0.2rem 0 0' }}>{artista.titulo}</p>
              </div>

              {/* Status */}
              <span style={{
                fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.05em',
                padding: '2px 10px', borderRadius: 4,
                background: fotoUrl ? 'rgba(134,239,172,0.12)' : 'rgba(251,191,36,0.12)',
                color: fotoUrl ? '#86efac' : '#fbbf24',
                border: `1px solid ${fotoUrl ? 'rgba(134,239,172,0.3)' : 'rgba(251,191,36,0.3)'}`,
              }}>
                {fotoUrl ? '● Foto definida' : '○ Sem foto'}
              </span>

              {/* Botão upload */}
              <button
                onClick={() => fileRefs.current[artista.slug]?.click()}
                disabled={isUploading}
                className={styles.btnPrimary}
                style={{ width: '100%' }}
              >
                <Upload size={14} />
                {isUploading ? 'Enviando…' : fotoUrl ? 'Trocar foto' : 'Enviar foto'}
              </button>

              {/* Se já tem foto, mostrar URL */}
              {fotoUrl && (
                <a
                  href={fotoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.72rem', color: '#6b6460', wordBreak: 'break-all', textAlign: 'center', textDecoration: 'none' }}
                >
                  {fotoUrl.replace(/^https?:\/\//, '').slice(0, 60)}…
                </a>
              )}

              <input
                ref={(el) => { fileRefs.current[artista.slug] = el; }}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadFoto(artista.slug, f);
                  e.target.value = '';
                }}
              />
            </div>
          );
        })}
      </div>

      {msg && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          background: msg.startsWith('Erro') ? '#3b1212' : '#0f2b1a',
          border: `1px solid ${msg.startsWith('Erro') ? '#f87171' : '#86efac'}`,
          color: msg.startsWith('Erro') ? '#f87171' : '#86efac',
          padding: '0.75rem 1.25rem', borderRadius: '8px', fontSize: '0.85rem',
          zIndex: 9999, boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}>
          {msg}
        </div>
      )}

      <button onClick={load} className={styles.btnGhost} style={{ marginTop: '1.5rem' }}>
        <RefreshCw size={14} /> Atualizar
      </button>
    </div>
  );
}
