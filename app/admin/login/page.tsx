'use client';

import { Suspense, useState, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import styles from '../admin.module.css';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push(params.get('from') ?? '/admin');
    } else {
      setError('Senha incorreta.');
    }
    setLoading(false);
  }

  return (
    <form onSubmit={submit} className={styles.loginForm}>
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={styles.loginInput}
        autoFocus
        required
      />
      {error && <p className={styles.loginError}>{error}</p>}
      <button type="submit" disabled={loading} className={styles.loginBtn}>
        {loading ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className={styles.loginWrap}>
      <div className={styles.loginCard}>
        <div className={styles.loginIcon}>
          <Lock size={28} />
        </div>
        <h1 className={styles.loginTitle}>Painel Admin</h1>
        <p className={styles.loginSub}>Duo PianoEncanto</p>
        <Suspense fallback={<div className={styles.muted}>Carregando…</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
