'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2, RefreshCw, Upload, Music, ChevronDown, X } from 'lucide-react';
import styles from '../admin.module.css';
import { repertorio as defaultRepertorio, categoriasLabel, type CategoriaRepertorio } from '@/data/repertorio';

interface Peca {
  titulo: string;
  compositor: string;
  categoria: CategoriaRepertorio;
  duracao?: string;
  nota?: string;
  audioSrc?: string;
}

const CATEGORIAS: CategoriaRepertorio[] = ['sacro', 'operistico', 'romantico', 'popular-erudito', 'natalino'];

export default function AdminObrasPage() {
  const [pecas, setPecas] = useState<Peca[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [msg, setMsg] = useState('');
  const audioRefs = useRef<Record<number, HTMLInputElement | null>>({});

  async function load() {
    const res = await fetch('/api/admin/conteudo/repertorio');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setPecas(content ? JSON.parse(content) : defaultRepertorio);
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  async function save(lista?: Peca[]) {
    setSaving(true);
    setMsg('');
    const toSave = lista ?? pecas;
    const content = JSON.stringify(toSave, null, 2);

    async function attempt(s: string | null): Promise<boolean> {
      const res = await fetch('/api/admin/conteudo/repertorio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha: s }),
      });
      if (res.ok) { await load(); return true; }
      if (res.status === 409) {
        const r = await fetch('/api/admin/conteudo/repertorio');
        if (r.ok) { const d = await r.json(); return attempt(d.sha); }
      }
      return false;
    }

    const ok = await attempt(sha);
    setMsg(ok ? '✓ Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    setSaving(false);
  }

  function update(i: number, field: keyof Peca, val: string) {
    setPecas(prev => prev.map((p, idx) => idx === i ? { ...p, [field]: val } : p));
  }

  function add() {
    const nova: Peca = { titulo: '', compositor: '', categoria: 'sacro', duracao: '', nota: '' };
    setPecas(prev => [...prev, nova]);
    setExpanded(pecas.length);
  }

  function remove(i: number) {
    if (!confirm('Remover esta obra?')) return;
    setPecas(prev => prev.filter((_, idx) => idx !== i));
    setExpanded(null);
  }

  function move(i: number, dir: -1 | 1) {
    setPecas(prev => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  async function uploadAudio(i: number, file: File) {
    setUploadingIdx(i);
    setMsg(`Enviando "${file.name}"…`);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('postSlug', 'repertorio');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) { setMsg(`Erro: ${data.error ?? 'falha no upload'}`); return; }
      const updated = pecas.map((p, idx) => idx === i ? { ...p, audioSrc: data.url } : p);
      setPecas(updated);
      await save(updated);
    } catch (e) {
      setMsg(`Erro: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setUploadingIdx(null);
    }
  }

  function removeAudio(i: number) {
    setPecas(prev => prev.map((p, idx) => {
      if (idx !== i) return p;
      const { audioSrc: _, ...rest } = p;
      return rest as Peca;
    }));
  }

  const temAudio = pecas.filter(p => p.audioSrc).length;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Obras Interpretadas</h1>
          <p className={styles.muted} style={{ margin: 0 }}>
            {pecas.length} obra{pecas.length !== 1 ? 's' : ''} · {temAudio} com áudio
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={add} className={styles.btnGhost} style={{ marginTop: 0 }}>
            <Plus size={14} /> Adicionar
          </button>
          <button onClick={() => save()} disabled={saving} className={styles.btnPrimary}>
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
        </div>
      </div>

      <p className={styles.muted} style={{ marginBottom: '1.5rem' }}>
        As primeiras 8 obras aparecem na seção do site; o visitante pode expandir para ver todas.
        Clique em uma obra para editar. Faça upload de áudio MP3 para habilitar o player de prévia.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {pecas.map((peca, i) => {
          const isOpen = expanded === i;
          const isUploading = uploadingIdx === i;

          return (
            <div key={i} style={{
              background: '#161616',
              border: `1px solid ${isOpen ? 'rgba(198,161,91,0.3)' : 'rgba(198,161,91,0.08)'}`,
              borderRadius: 8,
              overflow: 'hidden',
              transition: 'border-color 0.2s',
            }}>
              {/* Header da obra */}
              <div
                onClick={() => setExpanded(isOpen ? null : i)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '32px 1fr auto auto auto',
                  gap: '0.75rem',
                  alignItems: 'center',
                  padding: '0.65rem 1rem',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                {/* Reorder */}
                <div onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                  <button onClick={() => move(i, -1)} disabled={i === 0}
                    style={{ background: 'none', border: 'none', color: '#5a5450', cursor: 'pointer', padding: '1px', lineHeight: 1, fontSize: '0.65rem' }}>▲</button>
                  <span style={{ fontSize: '0.65rem', color: '#3a3835' }}>#{i + 1}</span>
                  <button onClick={() => move(i, 1)} disabled={i === pecas.length - 1}
                    style={{ background: 'none', border: 'none', color: '#5a5450', cursor: 'pointer', padding: '1px', lineHeight: 1, fontSize: '0.65rem' }}>▼</button>
                </div>

                {/* Info */}
                <div>
                  <span style={{ fontSize: '0.88rem', color: peca.titulo ? '#e8e3da' : '#5a5450' }}>
                    {peca.titulo || 'Sem título'}
                  </span>
                  {peca.compositor && (
                    <span style={{ fontSize: '0.75rem', color: '#6b6460', marginLeft: '0.5rem' }}>
                      — {peca.compositor}
                    </span>
                  )}
                </div>

                {/* Badge categoria */}
                <span style={{
                  fontSize: '0.68rem', padding: '2px 8px', borderRadius: 4,
                  background: 'rgba(198,161,91,0.08)', color: '#C6A15B',
                  border: '1px solid rgba(198,161,91,0.15)', whiteSpace: 'nowrap',
                }}>
                  {categoriasLabel[peca.categoria]}
                </span>

                {/* Badge áudio */}
                {peca.audioSrc ? (
                  <span style={{
                    fontSize: '0.68rem', padding: '2px 8px', borderRadius: 4,
                    background: 'rgba(134,239,172,0.1)', color: '#86efac',
                    border: '1px solid rgba(134,239,172,0.25)', whiteSpace: 'nowrap',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    <Music size={10} /> Áudio
                  </span>
                ) : (
                  <span style={{ width: 52 }} />
                )}

                <ChevronDown size={15} color="#5a5450" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </div>

              {/* Painel expandido */}
              {isOpen && (
                <div style={{ padding: '0 1rem 1rem', borderTop: '1px solid rgba(198,161,91,0.08)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.75rem' }}>
                    <div>
                      <label className={styles.label}>Título</label>
                      <input value={peca.titulo} onChange={e => update(i, 'titulo', e.target.value)}
                        placeholder="Título da obra" className={styles.input} style={{ padding: '0.4rem 0.6rem' }} />
                    </div>
                    <div>
                      <label className={styles.label}>Compositor</label>
                      <input value={peca.compositor} onChange={e => update(i, 'compositor', e.target.value)}
                        placeholder="Nome do compositor" className={styles.input} style={{ padding: '0.4rem 0.6rem' }} />
                    </div>
                    <div>
                      <label className={styles.label}>Categoria</label>
                      <select value={peca.categoria} onChange={e => update(i, 'categoria', e.target.value)}
                        className={styles.input} style={{ padding: '0.4rem 0.6rem', cursor: 'pointer' }}>
                        {CATEGORIAS.map(c => <option key={c} value={c}>{categoriasLabel[c]}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={styles.label}>Duração <span className={styles.hint}>(ex: 4:00)</span></label>
                      <input value={peca.duracao ?? ''} onChange={e => update(i, 'duracao', e.target.value)}
                        placeholder="4:00" className={styles.input} style={{ padding: '0.4rem 0.6rem' }} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label className={styles.label}>Nota <span className={styles.hint}>(observação opcional, ex: &quot;de Gianni Schicchi&quot;)</span></label>
                      <input value={peca.nota ?? ''} onChange={e => update(i, 'nota', e.target.value)}
                        placeholder="Observação" className={styles.input} style={{ padding: '0.4rem 0.6rem' }} />
                    </div>
                  </div>

                  {/* Áudio */}
                  <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: '#111', borderRadius: 6, border: '1px solid rgba(198,161,91,0.08)' }}>
                    <label className={styles.label} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Music size={13} /> Prévia de áudio
                      <span className={styles.hint}>(MP3 · máx. 200 MB)</span>
                    </label>

                    {peca.audioSrc ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <audio controls src={peca.audioSrc} style={{ flex: 1, height: 36, minWidth: 0 }} />
                        <button
                          onClick={() => removeAudio(i)}
                          title="Remover áudio"
                          style={{
                            background: 'none', border: '1px solid rgba(248,113,113,0.3)',
                            borderRadius: 5, color: '#f87171', width: 28, height: 28,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', flexShrink: 0,
                          }}>
                          <X size={13} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => audioRefs.current[i]?.click()}
                        disabled={isUploading}
                        className={styles.btnGhost}
                        style={{ marginTop: 0 }}
                      >
                        <Upload size={13} /> {isUploading ? 'Enviando…' : 'Enviar áudio (MP3/WAV/OGG)'}
                      </button>
                    )}

                    <input
                      ref={el => { audioRefs.current[i] = el; }}
                      type="file"
                      accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/flac"
                      style={{ display: 'none' }}
                      onChange={e => { const f = e.target.files?.[0]; if (f) uploadAudio(i, f); e.target.value = ''; }}
                    />
                  </div>

                  {/* Ações do card */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
                    <button onClick={() => remove(i)} className={`${styles.iconBtn} ${styles.iconBtnDanger}`} title="Remover obra">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button onClick={add} className={styles.btnGhost} style={{ marginTop: 0 }}>
          <Plus size={14} /> Adicionar obra
        </button>
        <button onClick={load} className={styles.btnGhost} style={{ marginTop: 0 }}>
          <RefreshCw size={14} /> Recarregar
        </button>
      </div>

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
