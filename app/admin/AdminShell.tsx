'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, Settings, LogOut, Music } from 'lucide-react';
import styles from './admin.module.css';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/blog', label: 'Blog', icon: FileText },
  { href: '/admin/config', label: 'Configurações', icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Login page has no shell
  if (pathname === '/admin/login') return <>{children}</>;

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Music size={18} />
          <span>PianoEncanto</span>
        </div>
        <nav className={styles.sidebarNav}>
          {nav.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className={styles.logoutBtn}>
          <LogOut size={15} />
          Sair
        </button>
      </aside>
      <main className={styles.content}>{children}</main>
    </div>
  );
}
