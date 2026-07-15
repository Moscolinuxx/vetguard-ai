'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { login } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('dennis@example.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const user = await login(email, password);
    localStorage.setItem('vetguard_user', JSON.stringify(user));
    setLoading(false);
    router.push('/dashboard');
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10 grid-bg">
      <div className="w-full max-w-md card p-6 sm:p-8">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div>
          <div>
            <p className="font-extrabold text-ink">VetGuard AI</p>
            <p className="text-xs text-subtext">Welcome back</p>
          </div>
        </Link>
        <h1 className="text-2xl font-bold text-ink">Login</h1>
        <p className="mt-2 text-sm text-subtext">Access your dogs, screenings, reminders, and reports.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div><label className="label">Email address</label><input className="input mt-2" value={email} onChange={(e) => setEmail(e.target.value)} type="email" /></div>
          <div><label className="label">Password</label><input className="input mt-2" value={password} onChange={(e) => setPassword(e.target.value)} type="password" /></div>
          <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 text-subtext"><input type="checkbox" defaultChecked /> Remember me</label><a className="font-semibold text-primary">Forgot password?</a></div>
          <button className="btn-primary w-full" type="submit">{loading ? 'Signing in...' : 'Login'}</button>
        </form>
        <p className="mt-6 text-center text-sm text-subtext">New here? <Link href="/register" className="font-bold text-primary">Create account</Link></p>
      </div>
    </main>
  );
}
