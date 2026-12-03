'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, RefreshCw, ExternalLink } from 'lucide-react';
import styles from '../admin.module.css';
import { videos as defaultVideos } from '@/data/videos';

interface Video {
  youtubeId: string;
  titulo: string;
  descricao?: string;
  ano?: number;
}

function ytIdFromUrl(input: string): string {
  // Aceita ID direto ou URLs como watch?v=ID, youtu.be/ID, /embed/ID
  const m = input.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : input.trim();
}

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await fetch('/api/admin/conteudo/videos');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setVideos(content ? JSON.parse(content) : defaultVideos.filter(v => !v.youtubeId.startsWith('placeholder')));
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  async function save() {
    setSaving(true);
    setMsg('');
    const content = JSON.stringify(videos, null, 2);

    async function attempt(s: string | null): Promise<boolean> {
      const res = await fetch('/api/admin/conteudo/videos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha: s }),
      });
      if (res.ok) { await load(); return true; }
      if (res.status === 409) {
        const r = await fetch('/api/admin/conteudo/videos');
        if (r.ok) { const d = await r.json(); return attempt(d.sha); }
      }
      return false;
    }

    const ok = await attempt(sha);
    setMsg(ok ? '✓ Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    setSaving(false);
  }

  function add() {
    setVideos(prev => [...prev, { youtubeId: '', titulo: '', descricao: '', ano: new Date().getFullYear() }]);
  }

  function remove(i: number) {
    if (!confirm('Remover este vídeo?')) return;
    setVideos(prev => prev.filter((_, idx) => idx !== i));
  }

  function move(i: number, dir: -1 | 1) {
    setVideos(prev => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function update(i: number, field: keyof Video, val: string | number) {
    setVideos(prev => prev.map((v, idx) => {
      if (idx !== i) return v;
      if (field === 'youtubeId') return { ...v, youtubeId: ytIdFromUrl(String(val)) };
      return { ...v, [field]: val };
    }));
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Vídeos e Apresentações</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={add} className={styles.btnGhost} style={{ marginTop: 0 }}>
            <Plus size={14} /> Adicionar vídeo
          </button>
          <button onClick={save} disabled={saving} className={styles.btnPrimary}>
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
        </div>
      </div>

      <p className={styles.muted} style={{ marginBottom: '1.5rem' }}>
        Cole o link do YouTube (ex: <code style={{ color: '#C6A15B' }}>https://youtube.com/watch?v=XXXXXXXXXXX</code>) ou apenas o ID de 11 caracteres.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {videos.map((video, i) => {
          const isValid = video.youtubeId.length === 11 && !video.youtubeId.startsWith('placeholder');
          return (
            <div key={i} style={{
              background: '#161616', border: '1px solid rgba(198,161,91,0.1)',
              borderRadius: 8, padding: '1rem', display: 'grid',
              gridTemplateColumns: '200px 1fr auto', gap: '1rem', alignItems: 'start',
            }}>
              {/* Thumb YouTube */}
              <div style={{ position: 'relative' }}>
                {isValid ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                    alt={video.titulo}
                    style={{ width: '100%', borderRadius: 6, border: '1px solid rgba(198,161,91,0.15)' }}
                  />
                ) : (
                  <div style={{
                    width: '100%', aspectRatio: '16/9', background: '#111', borderRadius: 6,
                    border: '1px dashed rgba(198,161,91,0.15)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', color: '#5a5450', fontSize: '0.75rem',
                  }}>
                    Prévia aqui
                  </div>
                )}
                {isValid && (
                  <a href={`https://youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer"
                    style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.7)', borderRadius: 4, padding: '2px 4px', color: '#9e9589' }}>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>

              {/* Campos */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div>
                  <label className={styles.label} style={{ marginBottom: '0.25rem' }}>Link ou ID do YouTube</label>
                  <input
                    value={video.youtubeId}
                    onChange={e => update(i, 'youtubeId', e.target.value)}
                    placeholder="https://youtube.com/watch?v=... ou ID"
                    className={styles.input}
                    style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem', fontFamily: 'monospace' }}
                  />
                </div>
                <div>
                  <label className={styles.label} style={{ marginBottom: '0.25rem' }}>Título</label>
                  <input value={video.titulo} onChange={e => update(i, 'titulo', e.target.value)}
                    placeholder="Nome do vídeo / apresentação" className={styles.input}
                    style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem' }}>
                  <div>
                    <label className={styles.label} style={{ marginBottom: '0.25rem' }}>Descrição <span className={styles.hint}>(opcional)</span></label>
                    <input value={video.descricao ?? ''} onChange={e => update(i, 'descricao', e.target.value)}
                      placeholder="Breve descrição" className={styles.input}
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />
                  </div>
                  <div>
                    <label className={styles.label} style={{ marginBottom: '0.25rem' }}>Ano</label>
                    <input type="number" value={video.ano ?? ''} onChange={e => update(i, 'ano', Number(e.target.value))}
                      placeholder="2025" className={styles.input}
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem', width: 80 }} />
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
                <button onClick={() => move(i, -1)} disabled={i === 0} className={styles.iconBtn} title="Mover para cima">▲</button>
                <button onClick={() => move(i, 1)} disabled={i === videos.length - 1} className={styles.iconBtn} title="Mover para baixo">▼</button>
                <button onClick={() => remove(i)} className={`${styles.iconBtn} ${styles.iconBtnDanger}`} title="Remover">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}

        {/* Card adicionar */}
        <div onClick={add} style={{
          border: '2px dashed rgba(198,161,91,0.15)', borderRadius: 8, padding: '2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
          cursor: 'pointer', color: '#5a5450', fontSize: '0.85rem', transition: 'border-color 0.2s, color 0.2s',
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(198,161,91,0.4)'; (e.currentTarget as HTMLElement).style.color = '#C6A15B'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(198,161,91,0.15)'; (e.currentTarget as HTMLElement).style.color = '#5a5450'; }}
        >
          <Plus size={18} /> Adicionar vídeo
        </div>
      </div>

      <button onClick={load} className={styles.btnGhost} style={{ marginTop: '1rem' }}>
        <RefreshCw size={14} /> Recarregar
      </button>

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
