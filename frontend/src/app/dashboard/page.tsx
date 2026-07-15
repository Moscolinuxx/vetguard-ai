'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { StatCard } from '@/components/StatCard';
import { RiskBadge } from '@/components/RiskBadge';
import { getDogs, getModelInfo, getScreenings } from '@/lib/api';
import { getCurrentUser } from '@/lib/auth';
import { Dog, Screening } from '@/lib/types';

export default function DashboardPage() {
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [screenings, setScreenings] = useState<Screening[]>([]);
  const [modelStatus, setModelStatus] = useState('Prototype decision-support engine');
  const [error, setError] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) return;
    Promise.all([getDogs(user.id), getScreenings(user.id)])
      .then(([dogData, screeningData]) => {
        setDogs(dogData);
        setScreenings(screeningData);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load dashboard data.'));
    getModelInfo().then((info) => setModelStatus(info.status)).catch(() => null);
  }, []);

  const latest = screenings[0];
  const highRisk = screenings.filter((s) => s.result.riskLevel === 'High Risk' || s.result.riskLevel === 'Emergency Warning').length;
  const lowRisk = screenings.filter((s) => s.result.riskLevel === 'Low Risk').length;
  const moderateRisk = screenings.filter((s) => s.result.riskLevel === 'Moderate Risk').length;

  return (
    <AppShell title="Dog Owner Dashboard" subtitle="Monitor your dogs, screening history, and next health checks.">
      {error ? <div className="mb-5 rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm font-semibold text-danger">{error}</div> : null}

      <div className="mb-5 rounded-2xl border border-border bg-white p-4 text-sm text-subtext shadow-soft">
        <span className="font-bold text-ink">Model status:</span> {modelStatus}. Results are preliminary decision support, not confirmed diagnosis.
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="My Dogs" value={dogs.length} helper="Registered dog profiles" icon="D" />
        <StatCard title="Total Screenings" value={screenings.length} helper="Saved risk checks" icon="S" />
        <StatCard title="High Risk Cases" value={highRisk} helper="Needs vet attention" icon="H" />
        <StatCard title="Next Check" value="Monthly" helper="Suggested routine" icon="R" />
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
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase text-subtext"><tr><th className="py-3">Dog</th><th>Date</th><th>Risk</th><th>Category</th><th>Status</th></tr></thead>
              <tbody className="divide-y divide-border">
                {screenings.map((item) => (
                  <tr key={item.id}><td className="py-4 font-semibold">{item.dogName}</td><td>{item.date}</td><td><RiskBadge level={item.result.riskLevel} /></td><td>{item.result.possibleDiseaseCategory}</td><td>{item.status}</td></tr>
                ))}
              </tbody>
            </table>
            {screenings.length === 0 ? <div className="mt-6 rounded-2xl bg-muted p-8 text-center text-subtext">No screenings yet. Add a dog and start the first check.</div> : null}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink">Risk distribution</h2>
            <div className="mt-5 space-y-4">
              {[
                ['Low Risk', lowRisk, 'bg-success'],
                ['Moderate Risk', moderateRisk, 'bg-amber'],
                ['High/Emergency', highRisk, 'bg-danger']
              ].map(([label, value, color]) => (
                <div key={label as string}>
                  <div className="mb-2 flex justify-between text-sm"><span className="font-semibold">{label}</span><span>{value}</span></div>
                  <div className="h-3 rounded-full bg-muted"><div className={`h-3 rounded-full ${color}`} style={{ width: `${Math.min(100, Math.max(8, Number(value) * 35))}%` }} /></div>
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
