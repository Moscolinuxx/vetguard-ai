import Link from 'next/link';
import { Sidebar } from './Sidebar';

export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <h1 className="text-xl font-bold text-ink sm:text-2xl">{title}</h1>
              {subtitle ? <p className="mt-1 text-sm text-subtext">{subtitle}</p> : null}
            </div>
            <div className="flex items-center gap-2">
              <Link href="/screening" className="btn-primary hidden sm:inline-flex">New Screening</Link>
              <Link href="/" className="rounded-xl border border-border bg-white px-3 py-2 text-sm font-semibold text-subtext lg:hidden">Menu</Link>
            </div>
          </div>
        </header>
        <div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
