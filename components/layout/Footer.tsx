import Link from 'next/link';
import { Share2, Play, Link2 } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from './Footer.module.css';

const year = new Date().getFullYear();

const socialLinks = [
  { href: siteConfig.social.instagram, Icon: Share2, label: 'Instagram' },
  { href: siteConfig.social.youtube, Icon: Play, label: 'YouTube' },
  { href: siteConfig.social.linktree, Icon: Link2, label: 'Linktree' },
];

const footerLinks = [
  { label: 'Artistas', href: '/#artistas' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Participações', href: '/participacoes' },
  { label: 'Contato', href: '/#contato' },
  { label: 'Privacidade', href: '/privacidade' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.logo}>
            <span className={styles.logoName}>Duo PianoEncanto</span>
            <span className={styles.logoSub}>Soprano &amp; Piano</span>
            <p className={styles.logoDesc}>
              Música erudita ao vivo para casamentos, cerimônias
              e eventos em Porto Velho e Rondônia.
            </p>
          </div>

          <div className={styles.social}>
            {socialLinks.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} Duo PianoEncanto. Todos os direitos reservados.
          </p>
          <nav className={styles.footerLinks} aria-label="Links do rodapé">
            {footerLinks.map((l) => (
              <Link key={l.href} href={l.href} className={styles.footerLink}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
