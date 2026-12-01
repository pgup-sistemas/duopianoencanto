import Link from 'next/link';
import { FileText, Settings, ExternalLink } from 'lucide-react';
import styles from './admin.module.css';

export default function AdminDashboard() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Dashboard</h1>
      <p className={styles.pageSubtitle}>Bem-vindo ao painel do Duo PianoEncanto.</p>

      <div className={styles.cardGrid}>
        <Link href="/admin/blog" className={styles.dashCard}>
          <FileText size={28} className={styles.dashCardIcon} />
          <div>
            <p className={styles.dashCardTitle}>Blog</p>
            <p className={styles.dashCardDesc}>Criar, editar e remover posts</p>
          </div>
        </Link>

        <Link href="/admin/config" className={styles.dashCard}>
          <Settings size={28} className={styles.dashCardIcon} />
          <div>
            <p className={styles.dashCardTitle}>Configurações</p>
            <p className={styles.dashCardDesc}>Contato, redes sociais, WhatsApp</p>
          </div>
        </Link>

        <a href="/" target="_blank" rel="noopener noreferrer" className={styles.dashCard}>
          <ExternalLink size={28} className={styles.dashCardIcon} />
          <div>
            <p className={styles.dashCardTitle}>Ver Site</p>
            <p className={styles.dashCardDesc}>Abre o site público em nova aba</p>
          </div>
        </a>
      </div>

      <div className={styles.infoBox}>
        <p className={styles.infoTitle}>Como funciona</p>
        <ul className={styles.infoList}>
          <li>Posts do blog são salvos diretamente no GitHub (pasta <code>content/posts/</code>).</li>
          <li>Após salvar, a Vercel faz o deploy automático em ~1 min.</li>
          <li>Mídias (vídeo/áudio): suba no Google Drive, compartilhe como público e cole o link no post.</li>
        </ul>
      </div>
    </div>
  );
}
