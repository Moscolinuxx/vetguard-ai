'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { StatCard } from '@/components/StatCard';
import { getAdminAnalytics } from '@/lib/api';

type Analytics = { totalUsers: number; totalDogs: number; totalScreenings: number; highRiskCases: number; modelVersion: string; modelAccuracy: string };

export default function AdminPage() {
  const [data, setData] = useState<Analytics | null>(null);
  useEffect(() => { getAdminAnalytics().then((x) => setData(x as Analytics)); }, []);
  return (
    <AppShell title="Admin Dashboard" subtitle="System monitoring, model versioning, and activity overview.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"><StatCard title="Total users" value={data?.totalUsers || 0} icon="◉" /><StatCard title="Dogs registered" value={data?.totalDogs || 0} icon="🐕" /><StatCard title="Screenings" value={data?.totalScreenings || 0} icon="✓" /><StatCard title="High-risk cases" value={data?.highRiskCases || 0} icon="⚠" /></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="card p-6"><h2 className="text-xl font-bold">Model monitoring</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-muted p-5"><p className="text-sm text-subtext">Model version</p><p className="mt-1 font-bold">{data?.modelVersion}</p></div><div className="rounded-2xl bg-muted p-5"><p className="text-sm text-subtext">Accuracy placeholder</p><p className="mt-1 font-bold">{data?.modelAccuracy}</p></div></div><p className="mt-4 text-sm leading-6 text-subtext">This prototype uses a transparent risk engine. A trained Logistic Regression, Random Forest, SVM, or Gradient Boosting model can replace it after dataset preparation.</p></div>
        <div className="card p-6"><h2 className="text-xl font-bold">Common symptom patterns</h2><div className="mt-5 space-y-4">{[['Skin issues', 55], ['Diarrhea/vomiting', 38], ['Human exposure', 27], ['Parasite signs', 31]].map(([label, value]) => <div key={label as string}><div className="mb-2 flex justify-between text-sm"><span>{label}</span><span>{value}%</span></div><div className="h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-primary" style={{ width: `${value}%` }} /></div></div>)}</div></div>
        <div className="card p-6 xl:col-span-2"><h2 className="text-xl font-bold">System activity log</h2><div className="mt-4 divide-y divide-border text-sm">{['User created dog profile', 'Screening submitted', 'High-risk result flagged for vet review', 'Report generated', 'Reminder created'].map((item) => <div key={item} className="py-3 text-subtext">{item}</div>)}</div></div>
      </div>
    </AppShell>
  );
}
