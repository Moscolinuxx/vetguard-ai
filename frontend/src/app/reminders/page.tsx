'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { getDogs } from '@/lib/api';
import { defaultUser } from '@/lib/mock-data';
import { Dog } from '@/lib/types';

export default function RemindersPage() {
  const [dogs, setDogs] = useState<Dog[]>([]);
  useEffect(() => { getDogs(defaultUser.id).then(setDogs); }, []);
  return (
    <AppShell title="Reminders" subtitle="Periodic checks help owners catch risk signals earlier.">
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <form className="card p-6">
          <h2 className="text-xl font-bold text-ink">Create reminder</h2>
          <div className="mt-6 space-y-4">
            <div><label className="label">Select dog</label><select className="input mt-2">{dogs.map((dog) => <option key={dog.id}>{dog.name}</option>)}</select></div>
            <div><label className="label">Reminder type</label><select className="input mt-2"><option>Periodic health screening</option><option>Rabies vaccination</option><option>Deworming</option><option>Tick/flea prevention</option><option>Veterinary visit</option></select></div>
            <div><label className="label">Frequency</label><select className="input mt-2"><option>Weekly</option><option>Monthly</option><option>Every 3 months</option></select></div>
            <div><label className="label">Next check date</label><input className="input mt-2" type="date" /></div>
          </div>
          <button type="button" className="btn-primary mt-6 w-full">Save Reminder</button>
        </form>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ['Bruno', 'Monthly health screening', '2026-08-01'],
            ['Ruby', 'Deworming follow-up', '2026-07-20'],
            ['Ruby', 'Tick/flea prevention', '2026-07-28'],
            ['Bruno', 'Rabies vaccination review', '2026-09-14']
          ].map(([dog, title, date]) => <div key={`${dog}-${title}`} className="soft-card p-6"><p className="text-sm font-semibold text-primary">{dog}</p><h2 className="mt-2 font-bold text-ink">{title}</h2><p className="mt-3 text-sm text-subtext">Next date: {date}</p></div>)}
        </div>
      </div>
    </AppShell>
  );
}
