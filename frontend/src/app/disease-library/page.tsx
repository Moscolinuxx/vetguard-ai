'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { getDiseases } from '@/lib/api';
import { Disease } from '@/lib/types';

export default function DiseaseLibraryPage() {
  const [items, setItems] = useState<Disease[]>([]);
  useEffect(() => { getDiseases().then(setItems); }, []);
  return (
    <AppShell title="Disease Library" subtitle="Plain-language education for dog-associated zoonotic disease categories.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((disease) => (
          <div key={disease.name} className="card p-6">
            <div className="flex items-start justify-between gap-4"><div><p className="text-xl font-bold text-ink">{disease.name}</p><p className="mt-1 text-sm font-semibold text-primary">{disease.type}</p></div><span className="badge bg-amberSoft text-amber">Human risk</span></div>
            <p className="mt-4 text-sm leading-6 text-subtext"><strong>Can it spread?</strong> {disease.spreadsToHumans}</p>
            <div className="mt-4"><p className="text-sm font-bold">Common dog signs</p><div className="mt-2 flex flex-wrap gap-2">{disease.dogSigns.map((sign) => <span key={sign} className="badge bg-primarySoft text-primary">{sign}</span>)}</div></div>
            <p className="mt-4 text-sm leading-6 text-subtext"><strong>Prevention:</strong> {disease.prevention.join(', ')}.</p>
            <p className="mt-4 rounded-2xl bg-muted p-4 text-sm leading-6 text-subtext"><strong>Visit vet:</strong> {disease.whenToVisitVet}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
