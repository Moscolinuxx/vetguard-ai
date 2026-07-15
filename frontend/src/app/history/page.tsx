'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { RiskBadge } from '@/components/RiskBadge';
import { getScreenings } from '@/lib/api';
import { getCurrentUser } from '@/lib/auth';
import { Screening } from '@/lib/types';

export default function HistoryPage() {
  const [items, setItems] = useState<Screening[]>([]);
  const [query, setQuery] = useState('');
  const [risk, setRisk] = useState('All');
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
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load screening history.'));
  }, []);

  const filtered = items.filter((item) => item.dogName.toLowerCase().includes(query.toLowerCase()) && (risk === 'All' || item.result.riskLevel === risk));

  return (
    <AppShell title="Screening History" subtitle="Search and review previous dog health screenings.">
      {error ? <div className="mb-5 rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm font-semibold text-danger">{error}</div> : null}
      <div className="card p-6">
        <div className="grid gap-3 md:grid-cols-[1fr_220px]">
          <input className="input" placeholder="Search by dog name" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="input" value={risk} onChange={(e) => setRisk(e.target.value)}><option>All</option><option>Low Risk</option><option>Moderate Risk</option><option>High Risk</option><option>Emergency Warning</option></select>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="text-xs uppercase text-subtext"><tr><th className="py-3">Dog Name</th><th>Date</th><th>Risk Level</th><th>Human Exposure</th><th>Disease Category</th><th>Confidence</th><th>Status</th></tr></thead>
            <tbody className="divide-y divide-border">
              {filtered.map((item) => <tr key={item.id}><td className="py-4 font-semibold">{item.dogName}</td><td>{item.date}</td><td><RiskBadge level={item.result.riskLevel} /></td><td><RiskBadge level={item.result.humanExposureRisk} /></td><td>{item.result.possibleDiseaseCategory}</td><td>{item.result.confidence}%</td><td>{item.status}</td></tr>)}
            </tbody>
          </table>
          {filtered.length === 0 ? <div className="mt-6 rounded-2xl bg-muted p-8 text-center text-subtext">No screening history yet. Start your first dog health screening.</div> : null}
        </div>
      </div>
    </AppShell>
  );
}
