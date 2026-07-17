'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { clearSession, getCurrentUser } from '@/lib/auth';
import type { User } from '@/lib/types';
const owner = [['Dashboard','/dashboard'],['My Dogs','/dogs'],['Screening','/screening'],['History','/history'],['Reports','/reports'],['Disease Library','/disease-library'],['Prevention','/prevention'],['Reminders','/reminders'],['Profile','/profile']];
const admin = [['Admin','/admin'],['Architecture','/architecture']];
export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  const router = useRouter(); const pathname = usePathname(); const [user,setUser]=useState<User|null>(null); const [open,setOpen]=useState(false);
  useEffect(()=>{ const u=getCurrentUser(); if(!u){ router.replace('/login'); return; } setUser(u); },[router]);
  if(!user) return <main className="grid min-h-screen place-items-center bg-background"><div className="card p-6 text-sm font-semibold text-subtext">Loading workspace...</div></main>;
  const nav = [...owner, ...(user.role === 'Admin' ? admin : [])];
  const signOut=()=>{clearSession(); router.push('/login');};
  const Sidebar = <aside className="h-full w-72 shrink-0 border-r border-border bg-white p-5"><Link href="/dashboard" className="mb-8 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div><div><p className="font-extrabold text-ink">VetGuard AI</p><p className="text-xs text-subtext">Zoonotic screening</p></div></Link><div className="mb-5 rounded-2xl bg-muted p-4"><p className="text-sm font-bold text-ink">{user.fullName}</p><p className="mt-1 text-xs text-subtext">{user.role}</p></div><nav className="space-y-1">{nav.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={`block rounded-xl px-4 py-3 text-sm font-semibold transition ${pathname===href?'bg-primary text-white':'text-subtext hover:bg-primarySoft hover:text-primary'}`}>{label}</Link>)}</nav><button onClick={signOut} className="mt-8 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-danger hover:bg-dangerSoft">Logout</button></aside>;
  return <div className="flex min-h-screen bg-background"><div className="hidden lg:block">{Sidebar}</div>{open?<div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close menu" onClick={()=>setOpen(false)} className="absolute inset-0 bg-ink/40"/><div className="absolute left-0 top-0 h-full bg-white">{Sidebar}</div></div>:null}<main className="min-w-0 flex-1"><header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur"><div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"><div className="flex min-w-0 items-center gap-3"><button className="btn-ghost lg:hidden" onClick={()=>setOpen(true)}>Menu</button><div className="min-w-0"><h1 className="truncate text-xl font-bold text-ink sm:text-2xl">{title}</h1>{subtitle?<p className="mt-1 hidden text-sm text-subtext sm:block">{subtitle}</p>:null}</div></div><Link href="/screening" className="btn-primary hidden sm:inline-flex">New Screening</Link></div></header><div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div></main></div>;
}
