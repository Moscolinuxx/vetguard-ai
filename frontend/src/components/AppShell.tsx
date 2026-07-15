'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { clearSession, getCurrentUser } from '@/lib/auth';
import type { User } from '@/lib/types';

const allNav = [
  { label: 'Dashboard', href: '/dashboard', icon: 'D', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'My Dogs', href: '/dogs', icon: 'M', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'New Screening', href: '/screening', icon: 'S', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'History', href: '/history', icon: 'H', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'Reminders', href: '/reminders', icon: 'R', roles: ['Dog Owner'] },
  { label: 'Disease Library', href: '/disease-library', icon: 'L', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'Prevention', href: '/prevention', icon: 'P', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'Reports', href: '/reports', icon: 'T', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] },
  { label: 'Vet Review', href: '/vet', icon: 'V', roles: ['Veterinary Officer', 'Admin'] },
  { label: 'Admin', href: '/admin', icon: 'A', roles: ['Admin'] },
  { label: 'Architecture', href: '/architecture', icon: 'X', roles: ['Admin'] },
  { label: 'Profile', href: '/profile', icon: 'U', roles: ['Dog Owner', 'Veterinary Officer', 'Admin'] }
] as const;

type NavItem = (typeof allNav)[number];

export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const current = getCurrentUser();
    if (!current) {
      router.replace('/login');
      return;
    }
    setUser(current);
    setCheckingAuth(false);
  }, [router]);

  const nav = useMemo(() => allNav.filter((item) => user && (item.roles as readonly string[]).includes(user.role)), [user]);

  function logout() {
    clearSession();
    router.replace('/login');
  }

  if (checkingAuth) {
    return (
      <main className="grid min-h-screen place-items-center bg-background px-4">
        <div className="card max-w-sm p-6 text-center">
          <div className="mx-auto mb-4 h-10 w-10 rounded-2xl bg-primary" />
          <p className="font-bold text-ink">Opening VetGuard AI</p>
          <p className="mt-2 text-sm text-subtext">Checking your secure session...</p>
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden min-h-screen w-72 shrink-0 border-r border-border bg-white p-5 lg:block">
        <Brand />
        <NavList nav={nav} pathname={pathname} />
        <UserCard user={user} onLogout={logout} />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" onClick={() => setMenuOpen(false)}>
          <aside className="h-full w-[86vw] max-w-sm bg-white p-5 shadow-card" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <Brand />
              <button onClick={() => setMenuOpen(false)} className="rounded-xl border border-border px-3 py-2 text-sm font-bold text-ink">Close</button>
            </div>
            <NavList nav={nav} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
            <UserCard user={user} onLogout={logout} />
          </aside>
        </div>
      ) : null}

      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-ink sm:text-2xl">{title}</h1>
              {subtitle ? <p className="mt-1 hidden text-sm text-subtext sm:block">{subtitle}</p> : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link href="/screening" className="btn-primary hidden sm:inline-flex">New Screening</Link>
              <button onClick={() => setMenuOpen(true)} className="rounded-xl border border-border bg-white px-3 py-2 text-sm font-semibold text-ink lg:hidden">Menu</button>
            </div>
          </div>
        </header>
        <div className="px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div>
      <div>
        <p className="font-extrabold text-ink">VetGuard AI</p>
        <p className="text-xs text-subtext">Dog zoonotic risk screening</p>
      </div>
    </Link>
  );
}

function NavList({ nav, pathname, onNavigate }: { nav: NavItem[]; pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="mt-8 space-y-1">
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link key={item.href} href={item.href} onClick={onNavigate} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active ? 'bg-primary text-white' : 'text-subtext hover:bg-primarySoft hover:text-primary'}`}>
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${active ? 'bg-white/20 text-white' : 'bg-muted text-primary'}`}>{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function UserCard({ user, onLogout }: { user: User | null; onLogout: () => void }) {
  return (
    <div className="mt-8 rounded-2xl border border-border bg-muted p-4">
      <p className="text-sm font-bold text-ink">{user?.fullName}</p>
      <p className="mt-1 text-xs text-subtext">{user?.role}</p>
      <button onClick={onLogout} className="mt-4 w-full rounded-xl border border-border bg-white px-3 py-2 text-sm font-bold text-ink hover:border-danger hover:text-danger">Logout</button>
    </div>
  );
}
