'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { StatCard } from '@/components/StatCard';
import { getAdminAnalytics } from '@/lib/api';

export default function Admin() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getAdminAnalytics().then(setData);
  }, []);

  const model = data?.model;

  return (
    <AppShell title="Admin Dashboard" subtitle="System monitoring and model information for project defense.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Users" value={data?.totalUsers || 0} />
        <StatCard title="Dogs" value={data?.totalDogs || 0} />
        <StatCard title="Screenings" value={data?.totalScreenings || 0} />
        <StatCard title="Review cases" value={data?.reviewCases || 0} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Model details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Info title="Model" value={model?.modelName || 'Tuned Logistic Regression'} />
            <Info title="Accuracy" value={`${Math.round((model?.accuracy || 0.568) * 100)}%`} />
            <Info title="Macro F1" value={`${Math.round((model?.macroF1 || 0.561) * 100)}%`} />
            <Info title="Feature count" value={`${model?.featureCount || 26}`} />
            <Info title="Classes" value={(model?.classes || ['Helminthosis','Leptospirosis','Rabies','Ringworm','Scabies']).join(', ')} />
            <Info title="Status" value={model?.status || 'Frontend fallback mode until backend is connected'} />
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Project alignment</h2>
          <p className="mt-2 text-sm leading-6 text-subtext">
            The app follows the project methodology: structured dog-health input, preprocessing, multiclass machine-learning prediction, preliminary disease output, and veterinary referral. The model is an academic prototype trained on simulated dog-health records, so the interface avoids diagnosis or treatment claims.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted p-4">
      <p className="text-sm text-subtext">{title}</p>
      <p className="mt-1 font-bold text-ink">{value}</p>
    </div>
  );
}
