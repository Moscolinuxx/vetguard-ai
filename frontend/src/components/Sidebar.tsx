import Link from 'next/link';

const nav = [
  ['Dashboard', '/dashboard', '⌂'],
  ['My Dogs', '/dogs', '🐕'],
  ['New Screening', '/screening', '✓'],
  ['History', '/history', '≡'],
  ['Reminders', '/reminders', '⏱'],
  ['Disease Library', '/disease-library', '✚'],
  ['Prevention', '/prevention', '🛡'],
  ['Reports', '/reports', '▣'],
  ['Vet Review', '/vet', '⚕'],
  ['Admin', '/admin', '⚙'],
  ['Architecture', '/architecture', '◇'],
  ['Profile', '/profile', '◉']
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-border bg-white p-5 lg:block">
      <Link href="/" className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">VG</div>
        <div>
          <p className="font-extrabold text-ink">VetGuard AI</p>
          <p className="text-xs text-subtext">Dog zoonotic risk screening</p>
        </div>
      </Link>
      <nav className="space-y-1">
        {nav.map(([label, href, icon]) => (
          <Link key={href} href={href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-subtext transition hover:bg-primarySoft hover:text-primary">
            <span className="w-5 text-center">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
