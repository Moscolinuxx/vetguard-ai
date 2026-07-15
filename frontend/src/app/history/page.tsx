'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { RiskBadge } from '@/components/RiskBadge';
import { getScreenings } from '@/lib/api';
import { defaultUser } from '@/lib/mock-data';
import { Screening } from '@/lib/types';

export default function HistoryPage() {
  const [items, setItems] = useState<Screening[]>([]);
  const [query, setQuery] = useState('');
  const [risk, setRisk] = useState('All');

  useEffect(() => { getScreenings(defaultUser.id).then((data) => {
    const latest = localStorage.getItem('vetguard_latest_screening');
    setItems(latest ? [JSON.parse(latest), ...data] : data);
  }); }, []);

  const filtered = items.filter((item) => item.dogName.toLowerCase().includes(query.toLowerCase()) && (risk === 'All' || item.result.riskLevel === risk));

  return (
    <AppShell title="Screening History" subtitle="Search and review previous dog health screenings.">
      <div className="card p-6">
        <div className="grid gap-3 md:grid-cols-[1fr_220px]">
          <input className="input" placeholder="Search by dog name" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="input" value={risk} onChange={(e) => setRisk(e.target.value)}><option>All</option><option>Low Risk</option><option>Moderate Risk</option><option>High Risk</option><option>Emergency Warning</option></select>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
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
