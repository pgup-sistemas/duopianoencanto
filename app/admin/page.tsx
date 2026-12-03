import Link from 'next/link';
import { FileText, Settings, ExternalLink, Users, BookOpen, Image, Video } from 'lucide-react';
import styles from './admin.module.css';

const cards = [
  {
    href: '/admin/blog',
    icon: FileText,
    title: 'Blog',
    desc: 'Criar, editar e publicar posts',
  },
  {
    href: '/admin/artistas',
    icon: Users,
    title: 'Artistas',
    desc: 'Fotos de Lívia e Edilson',
  },
  {
    href: '/admin/obras',
    icon: BookOpen,
    title: 'Obras',
    desc: 'Repertório de peças musicais',
  },
  {
    href: '/admin/galeria',
    icon: Image,
    title: 'Galeria',
    desc: 'Fotos de apresentações',
  },
  {
    href: '/admin/videos',
    icon: Video,
    title: 'Vídeos',
    desc: 'Links do YouTube',
  },
  {
    href: '/admin/config',
    icon: Settings,
    title: 'Configurações',
    desc: 'Contato, redes sociais, WhatsApp',
  },
];

export default function AdminDashboard() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Dashboard</h1>
      <p className={styles.pageSubtitle}>Bem-vindo ao painel do Duo PianoEncanto.</p>

      <div className={styles.cardGrid}>
        {cards.map(({ href, icon: Icon, title, desc }) => (
          <Link key={href} href={href} className={styles.dashCard}>
            <Icon size={28} className={styles.dashCardIcon} />
            <div>
              <p className={styles.dashCardTitle}>{title}</p>
              <p className={styles.dashCardDesc}>{desc}</p>
            </div>
          </Link>
        ))}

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
          <li>Todas as alterações são salvas no GitHub e o deploy é automático pela Vercel em ~1 min.</li>
          <li>Fotos e mídias vão para o Cloudinary (CDN); os dados ficam em <code>content/</code> no GitHub.</li>
          <li>Blog: posts ficam em <code>content/posts/</code>. Rascunhos não aparecem no site público.</li>
        </ul>
      </div>
    </div>
  );
}
