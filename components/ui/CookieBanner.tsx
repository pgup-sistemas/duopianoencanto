'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './CookieBanner.module.css';

const STORAGE_KEY = 'duo_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label="Consentimento de cookies" aria-live="polite">
      <div className={styles.inner}>
        <div className={styles.text}>
          <strong className={styles.title}>Privacidade & Cookies</strong>
          <p className={styles.desc}>
            Este site usa apenas cookies essenciais para funcionamento. Não utilizamos
            rastreamento ou analytics. Saiba mais em nossa{' '}
            <Link href="/privacidade" className={styles.link}>
              Política de Privacidade
            </Link>.
          </p>
        </div>
        <div className={styles.actions}>
          <button className={styles.btnAccept} onClick={accept} aria-label="Aceitar cookies essenciais">
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
