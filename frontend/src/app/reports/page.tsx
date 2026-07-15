'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { DisclaimerCard } from '@/components/DisclaimerCard';
import { RiskBadge } from '@/components/RiskBadge';
import { getScreenings } from '@/lib/api';
import { getCurrentUser } from '@/lib/auth';
import { Screening } from '@/lib/types';

export default function ReportsPage() {
  const [items, setItems] = useState<Screening[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) return;
    getScreenings(user.id)
      .then((data) => {
        const latest = localStorage.getItem('vetguard_latest_screening');
        const parsedLatest = latest ? JSON.parse(latest) as Screening : null;
        const merged = parsedLatest && !data.some((item) => item.id === parsedLatest.id) ? [parsedLatest, ...data] : data;
        setItems(merged);
        setSelectedId(merged[0]?.id || '');
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load reports.'));
  }, []);

  const current = items.find((item) => item.id === selectedId) || items[0];

  return (
    <AppShell title="Reports" subtitle="PDF-style summaries for veterinary discussion and project demo.">
      {error ? <div className="mb-5 rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm font-semibold text-danger">{error}</div> : null}
      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-4">
          {items.map((item) => <button key={item.id} onClick={() => setSelectedId(item.id)} className={`w-full text-left soft-card p-5 transition ${selectedId === item.id ? 'border-primary ring-4 ring-primary/10' : ''}`}><div className="flex items-center justify-between gap-3"><div><p className="font-bold text-ink">{item.dogName}</p><p className="text-sm text-subtext">{item.date}</p></div><RiskBadge level={item.result.riskLevel} /></div><span className="btn-secondary mt-4 w-full">Preview report</span></button>)}
          {items.length === 0 ? <div className="rounded-2xl bg-muted p-8 text-center text-subtext">No reports yet. Run a screening first.</div> : null}
        </div>
        {current ? <div className="card p-8 print:shadow-none">
          <div className="flex items-start justify-between gap-6 border-b border-border pb-6"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">VetGuard AI Report</p><h2 className="mt-2 text-3xl font-extrabold text-ink">Screening Summary</h2><p className="mt-2 text-sm text-subtext">Generated for preliminary zoonotic disease risk discussion.</p></div><RiskBadge level={current.result.riskLevel} /></div>
          <div className="mt-6 grid gap-4 md:grid-cols-2"><Info title="Dog" value={current.dogName} /><Info title="Screening date" value={current.date} /><Info title="Risk score" value={`${current.result.riskScore}%`} /><Info title="Confidence" value={`${current.result.confidence}%`} /><Info title="Human exposure risk" value={current.result.humanExposureRisk} /><Info title="Possible category" value={current.result.possibleDiseaseCategory} /></div>
          <div className="mt-6"><h3 className="font-bold text-ink">Observation</h3><p className="mt-2 rounded-2xl bg-muted p-4 text-sm leading-6 text-subtext">{current.observation || 'No written observation provided.'}</p></div>
          <div className="mt-6"><h3 className="font-bold text-ink">Recommendation</h3><p className="mt-2 rounded-2xl bg-muted p-4 text-sm leading-6 text-subtext">{current.result.recommendation}</p></div>
          <div className="mt-6"><DisclaimerCard /></div>
          <button onClick={() => window.print()} className="btn-primary mt-6">Download / Print</button>
        </div> : null}
      </div>
    </AppShell>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return <div className="rounded-2xl border border-border p-4"><p className="text-sm text-subtext">{title}</p><p className="mt-1 font-bold text-ink">{value}</p></div>;
}
