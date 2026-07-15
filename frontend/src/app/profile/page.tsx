import { AppShell } from '@/components/AppShell';

export default function ProfilePage() {
  return (
    <AppShell title="Profile" subtitle="User account and notification preferences.">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form className="card p-6">
          <h2 className="text-xl font-bold text-ink">Account details</h2>
          <div className="mt-6 space-y-4"><div><label className="label">Full name</label><input className="input mt-2" defaultValue="Dennis Adeoti" /></div><div><label className="label">Email</label><input className="input mt-2" defaultValue="dennis@example.com" /></div><div><label className="label">Role</label><input className="input mt-2" defaultValue="Dog Owner" readOnly /></div><div><label className="label">New password</label><input className="input mt-2" type="password" placeholder="Optional" /></div></div>
          <button type="button" className="btn-primary mt-6">Update Profile</button>
        </form>
        <div className="space-y-6"><div className="card p-6"><h2 className="text-xl font-bold text-ink">Notifications</h2><div className="mt-5 space-y-4 text-sm"><label className="flex items-center justify-between rounded-2xl bg-muted p-4"><span>Health screening reminders</span><input type="checkbox" defaultChecked /></label><label className="flex items-center justify-between rounded-2xl bg-muted p-4"><span>Vaccination reminders</span><input type="checkbox" defaultChecked /></label><label className="flex items-center justify-between rounded-2xl bg-muted p-4"><span>High-risk alerts</span><input type="checkbox" defaultChecked /></label></div></div><div className="card p-6"><h2 className="text-xl font-bold text-ink">Account security</h2><p className="mt-2 text-sm leading-6 text-subtext">For production, connect this to JWT authentication, password hashing, and protected API routes. The current version is a project-ready prototype.</p></div></div>
      </div>
    </AppShell>
  );
}
