'use client';

import { useEffect, useState } from 'react';
import { Save, RefreshCw } from 'lucide-react';
import styles from '../admin.module.css';

interface Config {
  name: string;
  description: string;
  url: string;
  email: string;
  whatsapp: string;
  whatsappFallback: string;
  social: {
    instagram: string;
    youtube: string;
    linktree: string;
  };
}

export default function ConfigPage() {
  const [config, setConfig] = useState<Config | null>(null);
  const [sha, setSha] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await fetch('/api/admin/config');
    if (res.ok) {
      const { content, sha: s } = await res.json();
      setConfig(JSON.parse(content));
      setSha(s);
    }
  }

  useEffect(() => { load(); }, []);

  function set<K extends keyof Config>(key: K, val: Config[K]) {
    setConfig((prev) => prev ? { ...prev, [key]: val } : prev);
  }

  function setSocial(key: keyof Config['social'], val: string) {
    setConfig((prev) => prev ? { ...prev, social: { ...prev.social, [key]: val } } : prev);
  }

  async function save() {
    if (!config) return;
    setSaving(true);
    setMsg('');
    const res = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: JSON.stringify(config, null, 2), sha }),
    });
    const data = await res.json();
    if (data.ok) {
      setMsg('Salvo! Deploy em andamento…');
      await load();
    } else {
      setMsg('Erro ao salvar.');
    }
    setSaving(false);
  }

  if (!config) return <div className={styles.page}><p className={styles.muted}>Carregando…</p></div>;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Configurações</h1>
        <button onClick={save} disabled={saving} className={styles.btnPrimary}>
          <Save size={15} /> {saving ? 'Salvando…' : 'Salvar'}
        </button>
      </div>

      <section className={styles.configSection}>
        <h2 className={styles.sectionLabel}>Geral</h2>
        <Field label="Nome do Duo" value={config.name} onChange={(v) => set('name', v)} />
        <Field label="Descrição (SEO)" value={config.description} onChange={(v) => set('description', v)} textarea />
        <Field label="URL do site" value={config.url} onChange={(v) => set('url', v)} placeholder="https://duopianoencanto.com.br" />
      </section>

      <section className={styles.configSection}>
        <h2 className={styles.sectionLabel}>Contato</h2>
        <Field label="E-mail" value={config.email} onChange={(v) => set('email', v)} type="email" />
        <Field label="WhatsApp (somente números)" value={config.whatsapp} onChange={(v) => set('whatsapp', v)} placeholder="556981234567" />
        <Field label="WhatsApp Fallback (URL)" value={config.whatsappFallback} onChange={(v) => set('whatsappFallback', v)} />
      </section>

      <section className={styles.configSection}>
        <h2 className={styles.sectionLabel}>Redes Sociais</h2>
        <Field label="Instagram" value={config.social.instagram} onChange={(v) => setSocial('instagram', v)} />
        <Field label="YouTube" value={config.social.youtube} onChange={(v) => setSocial('youtube', v)} />
        <Field label="Linktree" value={config.social.linktree} onChange={(v) => setSocial('linktree', v)} />
      </section>

      {msg && <p className={styles.saveMsg}>{msg}</p>}
      <button onClick={load} className={styles.btnGhost}>
        <RefreshCw size={14} /> Recarregar
      </button>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, type = 'text', textarea,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; textarea?: boolean;
}) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.label}>{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} className={styles.textarea} rows={3} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={styles.input} />
      )}
    </div>
  );
}
