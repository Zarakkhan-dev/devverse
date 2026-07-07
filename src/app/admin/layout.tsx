'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LayoutDashboard, FolderOpen, MessageSquare, Briefcase, Users, FileText, LogOut, Menu, ExternalLink, Code, Globe, Star, Zap, Mail } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Site Info', href: '/admin/siteinfo', icon: Globe },
  { name: 'Services', href: '/admin/services', icon: Code },
  { name: 'Projects', href: '/admin/projects', icon: FolderOpen },
  { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  { name: 'Jobs', href: '/admin/jobs', icon: Briefcase },
  { name: 'Applications', href: '/admin/applications', icon: Users },
  { name: 'Messages', href: '/admin/contacts', icon: FileText },
  { name: 'Skills', href: '/admin/skills', icon: Zap },
  { name: 'Perks', href: '/admin/perks', icon: Star },
  { name: 'Templates', href: '/admin/templates', icon: Mail },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(); const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ email: string; role: string } | null>(null);

  useEffect(() => {
    fetch('/api/auth/me').then(r => { if (!r.ok) { router.push('/login'); return null; } return r.json(); }).then(d => setUser(d?.user)).catch(() => router.push('/login')).finally(() => setLoading(false));
  }, []);

  const logout = async () => { await fetch('/api/auth/logout', { method: 'POST' }); router.push('/login'); };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]"><div className="w-12 h-12 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <div className="fixed inset-0 z-50 lg:hidden">
        <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)} />
        <div className={`fixed inset-y-0 left-0 w-72 bg-[var(--bg-secondary)] border-r border-[var(--border)] transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <Sidebar pathname={pathname} user={user} onLogout={logout} />
        </div>
      </div>
      <div className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-72">
        <div className="flex flex-col w-full bg-[var(--bg-secondary)] border-r border-[var(--border)]"><Sidebar pathname={pathname} user={user} onLogout={logout} /></div>
      </div>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-[var(--bg-primary)]/80 border-b border-[var(--border)]">
          <div className="flex items-center justify-between h-16 px-4 lg:px-8">
            <button onClick={() => setIsOpen(true)} className="lg:hidden p-2 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"><Menu className="w-5 h-5" /></button>
            <div className="flex items-center gap-4 ml-auto">
              <Link href="/" target="_blank" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] bg-[var(--bg-glass)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"><ExternalLink className="w-4 h-4" /><span className="hidden sm:inline">View Site</span></Link>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-xs font-semibold text-white">{user?.email?.charAt(0).toUpperCase() || 'A'}</div>
                <span className="hidden sm:inline text-sm text-[var(--text-primary)]">{user?.email}</span>
              </div>
              <button onClick={logout} className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-red-400 hover:bg-red-500/10 transition-all" title="Logout"><LogOut className="w-5 h-5" /></button>
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function Sidebar({ pathname, user, onLogout }: { pathname: string; user: { email: string; role: string } | null; onLogout: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-[var(--border)]">
        <Link href="/admin/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-[var(--accent-glow)] group-hover:scale-110 transition-transform">D</div>
          <div className="flex flex-col"><span className="text-lg font-bold text-[var(--text-primary)]">Devverse</span><span className="text-[10px] text-[var(--text-muted)] tracking-widest uppercase">Admin Panel</span></div>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
          return (
            <Link key={item.name} href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${active ? 'bg-[var(--accent-muted)] text-[var(--accent)] border border-[var(--accent)]/30' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass)]'}`}>
              <Icon className="w-5 h-5" />{item.name}{active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[var(--border)]">
        <div className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] flex items-center justify-center text-white font-bold text-xs">{user?.email?.charAt(0).toUpperCase() || 'A'}</div>
            <div><p className="text-[var(--text-primary)] text-sm font-medium">{user?.email}</p><p className="text-[var(--text-muted)] text-xs capitalize">{user?.role || 'Administrator'}</p></div>
          </div>
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-red-400 hover:bg-red-500/10 transition-all"><LogOut className="w-4 h-4" /> Sign Out</button>
        </div>
      </div>
    </div>
  );
}
