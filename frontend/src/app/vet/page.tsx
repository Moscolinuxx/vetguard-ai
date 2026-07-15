'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { RiskBadge } from '@/components/RiskBadge';
import { StatCard } from '@/components/StatCard';
import { getScreenings } from '@/lib/api';
import { defaultUser } from '@/lib/mock-data';
import { Screening } from '@/lib/types';

export default function VetDashboardPage() {
  const [screenings, setScreenings] = useState<Screening[]>([]);
  useEffect(() => { getScreenings(defaultUser.id).then(setScreenings); }, []);
  const pending = screenings.filter((item) => item.status === 'Pending').length;
  const high = screenings.filter((item) => item.result.riskLevel === 'High Risk' || item.result.riskLevel === 'Emergency Warning').length;
  const selected = screenings[0];
  return (
    <AppShell title="Veterinary Officer Dashboard" subtitle="Simple case review interface for project demonstration.">
      <div className="grid gap-5 md:grid-cols-3"><StatCard title="Submitted cases" value={screenings.length} icon="▣" /><StatCard title="High-risk cases" value={high} icon="⚠" /><StatCard title="Awaiting review" value={pending} icon="⏱" /></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="card p-6"><h2 className="text-xl font-bold text-ink">Recent cases</h2><div className="mt-5 space-y-3">{screenings.map((item) => <div key={item.id} className="rounded-2xl border border-border p-4"><div className="flex items-center justify-between"><div><p className="font-bold">{item.dogName}</p><p className="text-sm text-subtext">{item.date}</p></div><RiskBadge level={item.result.riskLevel} /></div><p className="mt-3 text-sm text-subtext">{item.result.possibleDiseaseCategory}</p></div>)}</div></div>
        {selected ? <div className="card p-6"><h2 className="text-xl font-bold text-ink">Case review</h2><div className="mt-5 grid gap-4 md:grid-cols-2"><Info title="Dog" value={selected.dogName} /><Info title="Risk" value={selected.result.riskLevel} /><Info title="Human exposure" value={selected.result.humanExposureRisk} /><Info title="Confidence" value={`${selected.result.confidence}%`} /></div><div className="mt-5"><h3 className="font-bold">Observation</h3><p className="mt-2 rounded-2xl bg-muted p-4 text-sm text-subtext">{selected.observation}</p></div><div className="mt-5"><label className="label">Veterinary comment</label><textarea className="input mt-2" rows={5} placeholder="Add professional review notes here..." /></div><div className="mt-4 grid gap-3 sm:grid-cols-2"><select className="input"><option>Pending</option><option>Reviewed</option><option>Referred</option><option>Closed</option></select><button className="btn-primary">Update Status</button></div></div> : null}
      </div>
    </AppShell>
  );
}
function Info({ title, value }: { title: string; value: string }) { return <div className="rounded-2xl border border-border p-4"><p className="text-sm text-subtext">{title}</p><p className="mt-1 font-bold">{value}</p></div>; }
