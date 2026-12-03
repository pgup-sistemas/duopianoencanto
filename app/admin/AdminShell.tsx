'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, Settings, LogOut, Music, ChevronLeft, ChevronRight, Users, BookOpen, Image, Video } from 'lucide-react';
import styles from './admin.module.css';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/blog', label: 'Blog', icon: FileText },
  { href: '/admin/artistas', label: 'Artistas', icon: Users },
  { href: '/admin/obras', label: 'Obras', icon: BookOpen },
  { href: '/admin/galeria', label: 'Galeria', icon: Image },
  { href: '/admin/videos', label: 'Vídeos', icon: Video },
  { href: '/admin/config', label: 'Configurações', icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  if (pathname === '/admin/login') return <>{children}</>;

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  }

  return (
    <div className={`${styles.shell} ${collapsed ? styles.shellCollapsed : ''}`}>
      <aside className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}>
        <div className={styles.sidebarLogo}>
          <Music size={18} />
          {!collapsed && <span>PianoEncanto</span>}
        </div>
        <nav className={styles.sidebarNav}>
          {nav.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                title={collapsed ? label : undefined}
              >
                <Icon size={16} />
                {!collapsed && label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className={styles.logoutBtn} title={collapsed ? 'Sair' : undefined}>
          <LogOut size={15} />
          {!collapsed && 'Sair'}
        </button>
        <button onClick={() => setCollapsed(c => !c)} className={styles.collapseBtn} title={collapsed ? 'Expandir menu' : 'Recolher menu'}>
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </aside>
      <main className={styles.content}>{children}</main>
    </div>
  );
}
