'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, RefreshCw, GripVertical } from 'lucide-react';
import styles from '../admin.module.css';
import { repertorio as defaultRepertorio, categoriasLabel, type CategoriaRepertorio } from '@/data/repertorio';

interface Peca {
  titulo: string;
  compositor: string;
  categoria: CategoriaRepertorio;
  duracao?: string;
  nota?: string;
}

const CATEGORIAS: CategoriaRepertorio[] = ['sacro', 'operistico', 'romantico', 'popular-erudito', 'natalino'];
const PECAS_VAZIAS: Peca = { titulo: '', compositor: '', categoria: 'sacro', duracao: '', nota: '' };

export default function AdminObrasPage() {
  const [pecas, setPecas] = useState<Peca[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await fetch('/api/admin/conteudo/repertorio');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setPecas(content ? JSON.parse(content) : defaultRepertorio);
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  async function save() {
    setSaving(true);
    setMsg('');
    let shaToUse = sha;
    const content = JSON.stringify(pecas, null, 2);

    async function attempt(s: string | null): Promise<boolean> {
      const res = await fetch('/api/admin/conteudo/repertorio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, sha: s }),
      });
      if (res.ok) { await load(); return true; }
      if (res.status === 409) {
        const r = await fetch('/api/admin/conteudo/repertorio');
        if (r.ok) { const d = await r.json(); shaToUse = d.sha; return attempt(shaToUse); }
      }
      return false;
    }

    const ok = await attempt(shaToUse);
    setMsg(ok ? '✓ Salvo! Deploy em andamento…' : 'Erro ao salvar.');
    setSaving(false);
  }

  function update(i: number, field: keyof Peca, val: string) {
    setPecas(prev => prev.map((p, idx) => idx === i ? { ...p, [field]: val } : p));
  }

  function add() {
    setPecas(prev => [...prev, { ...PECAS_VAZIAS }]);
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 50);
  }

  function remove(i: number) {
    if (!confirm('Remover esta obra?')) return;
    setPecas(prev => prev.filter((_, idx) => idx !== i));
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

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Obras Interpretadas</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={add} className={styles.btnGhost} style={{ marginTop: 0 }}>
            <Plus size={14} /> Adicionar obra
          </button>
          <button onClick={save} disabled={saving} className={styles.btnPrimary}>
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
        </div>
      </div>

      <p className={styles.muted} style={{ marginBottom: '1.5rem' }}>
        {pecas.length} obra{pecas.length !== 1 ? 's' : ''} no repertório. As primeiras 8 aparecem no site; o visitante pode expandir para ver todas.
      </p>

      <div className={styles.table}>
        <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr 1fr 130px 90px 80px 36px', gap: '0.5rem', alignItems: 'center', padding: '0.6rem 1rem', background: '#161616', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#5a5450' }}>
          <span />
          <span>Título</span>
          <span>Compositor</span>
          <span>Categoria</span>
          <span>Duração</span>
          <span>Nota</span>
          <span />
        </div>

        {pecas.map((peca, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 1fr 130px 90px 80px 36px', gap: '0.5rem', alignItems: 'center', padding: '0.5rem 1rem', borderTop: '1px solid rgba(198,161,91,0.06)' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(198,161,91,0.04)')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            {/* Reorder */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
              <button onClick={() => move(i, -1)} disabled={i === 0}
                style={{ background: 'none', border: 'none', color: '#5a5450', cursor: 'pointer', padding: '1px', lineHeight: 1 }}>▲</button>
              <GripVertical size={12} color="#3a3835" />
              <button onClick={() => move(i, 1)} disabled={i === pecas.length - 1}
                style={{ background: 'none', border: 'none', color: '#5a5450', cursor: 'pointer', padding: '1px', lineHeight: 1 }}>▼</button>
            </div>

            <input value={peca.titulo} onChange={e => update(i, 'titulo', e.target.value)}
              placeholder="Título da obra" className={styles.input} style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />

            <input value={peca.compositor} onChange={e => update(i, 'compositor', e.target.value)}
              placeholder="Compositor" className={styles.input} style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />

            <select value={peca.categoria} onChange={e => update(i, 'categoria', e.target.value as CategoriaRepertorio)}
              className={styles.input} style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem', cursor: 'pointer' }}>
              {CATEGORIAS.map(c => <option key={c} value={c}>{categoriasLabel[c]}</option>)}
            </select>

            <input value={peca.duracao ?? ''} onChange={e => update(i, 'duracao', e.target.value)}
              placeholder="ex: 4:00" className={styles.input} style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />

            <input value={peca.nota ?? ''} onChange={e => update(i, 'nota', e.target.value)}
              placeholder="Observação" className={styles.input} style={{ padding: '0.35rem 0.5rem', fontSize: '0.82rem' }} />

            <button onClick={() => remove(i)} className={`${styles.iconBtn} ${styles.iconBtnDanger}`} title="Remover">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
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
