'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { StatCard } from '@/components/StatCard';
import { RiskBadge } from '@/components/RiskBadge';
import { getDogs, getScreenings } from '@/lib/api';
import { defaultUser } from '@/lib/mock-data';
import { Dog, Screening } from '@/lib/types';

export default function DashboardPage() {
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [screenings, setScreenings] = useState<Screening[]>([]);

  useEffect(() => {
    getDogs(defaultUser.id).then(setDogs);
    getScreenings(defaultUser.id).then(setScreenings);
  }, []);

  const latest = screenings[0];
  const highRisk = screenings.filter((s) => s.result.riskLevel === 'High Risk' || s.result.riskLevel === 'Emergency Warning').length;
  const lowRisk = screenings.filter((s) => s.result.riskLevel === 'Low Risk').length;
  const moderateRisk = screenings.filter((s) => s.result.riskLevel === 'Moderate Risk').length;

  return (
    <AppShell title="Dog Owner Dashboard" subtitle="Monitor your dogs, screening history, and next health checks.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="My Dogs" value={dogs.length} helper="Registered dog profiles" icon="🐕" />
        <StatCard title="Total Screenings" value={screenings.length} helper="Saved risk checks" icon="✓" />
        <StatCard title="High Risk Cases" value={highRisk} helper="Needs vet attention" icon="⚠" />
        <StatCard title="Next Check" value="Monthly" helper="Suggested routine" icon="⏱" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-ink">Recent screening history</h2>
              <p className="text-sm text-subtext">Latest saved checks across your dog profiles.</p>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-subtext"><tr><th className="py-3">Dog</th><th>Date</th><th>Risk</th><th>Category</th><th>Status</th></tr></thead>
              <tbody className="divide-y divide-border">
                {screenings.map((item) => (
                  <tr key={item.id}><td className="py-4 font-semibold">{item.dogName}</td><td>{item.date}</td><td><RiskBadge level={item.result.riskLevel} /></td><td>{item.result.possibleDiseaseCategory}</td><td>{item.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink">Risk distribution</h2>
            <div className="mt-5 space-y-4">
              {[['Low Risk', lowRisk, 'bg-success'], ['Moderate Risk', moderateRisk, 'bg-amber'], ['High/Emergency', highRisk, 'bg-danger']].map(([label, value, color]) => (
                <div key={label as string}>
                  <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">{label}</span><span>{value}</span></div>
                  <div className="h-3 rounded-full bg-muted"><div className={`h-3 rounded-full ${color}`} style={{ width: `${Math.max(12, Number(value) * 35)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink">Health tip of the day</h2>
            <p className="mt-3 text-sm leading-6 text-subtext">Wash hands after handling dog waste, bowls, toys, bedding, saliva, or after close contact with a sick dog. Keep vaccination and parasite control records updated.</p>
          </div>
          {latest ? <div className="card p-6"><h2 className="text-xl font-bold">Latest result</h2><p className="mt-2 text-sm text-subtext">{latest.dogName} • {latest.date}</p><div className="mt-4"><RiskBadge level={latest.result.riskLevel} /></div><p className="mt-4 text-sm leading-6 text-subtext">{latest.result.recommendation}</p></div> : null}
        </div>
      </div>
    </AppShell>
  );
}
