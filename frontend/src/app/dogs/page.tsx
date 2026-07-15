'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { DogCard } from '@/components/DogCard';
import { addDog, getDogs } from '@/lib/api';
import { getCurrentUser } from '@/lib/auth';
import { Dog } from '@/lib/types';

const emptyDog = {
  name: '', breed: '', age: '', sex: 'Male', weight: '', vaccinationStatus: 'Unknown', rabiesVaccinationStatus: 'Not sure', dewormingStatus: 'Unknown', tickFleaPreventionStatus: 'Unknown', lastVetVisit: '', livingEnvironment: 'Mixed', contactWithOtherAnimals: 'Sometimes', existingHealthCondition: ''
};

export default function DogsPage() {
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [form, setForm] = useState(emptyDog);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) return;
    getDogs(user.id).then(setDogs).catch((err) => setError(err instanceof Error ? err.message : 'Could not load dogs.'));
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) return;
    setSaving(true);
    setError('');
    try {
      const newDog = await addDog({ ...form, userId: user.id });
      setDogs([newDog, ...dogs]);
      setForm(emptyDog);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save dog profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell title="My Dogs" subtitle="Create dog profiles once, then reuse them for periodic screening.">
      {error ? <div className="mb-5 rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm font-semibold text-danger">{error}</div> : null}
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="card p-6">
          <h2 className="text-xl font-bold text-ink">Add dog profile</h2>
          <p className="mt-2 text-sm text-subtext">The risk engine uses profile details alongside symptoms and exposure answers.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div><label className="label">Dog name</label><input className="input mt-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div><label className="label">Breed</label><input className="input mt-2" value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} required /></div>
            <div><label className="label">Age</label><input className="input mt-2" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="e.g. 2 years" required /></div>
            <div><label className="label">Sex</label><select className="input mt-2" value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })}><option>Male</option><option>Female</option></select></div>
            <div><label className="label">Weight</label><input className="input mt-2" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="e.g. 18 kg" /></div>
            <div><label className="label">Living environment</label><select className="input mt-2" value={form.livingEnvironment} onChange={(e) => setForm({ ...form, livingEnvironment: e.target.value })}><option>Indoor</option><option>Outdoor</option><option>Mixed</option></select></div>
            <div><label className="label">Vaccination status</label><select className="input mt-2" value={form.vaccinationStatus} onChange={(e) => setForm({ ...form, vaccinationStatus: e.target.value })}><option>Up to date</option><option>Incomplete</option><option>Unknown</option></select></div>
            <div><label className="label">Rabies vaccination</label><select className="input mt-2" value={form.rabiesVaccinationStatus} onChange={(e) => setForm({ ...form, rabiesVaccinationStatus: e.target.value })}><option>Vaccinated</option><option>Not vaccinated</option><option>Not sure</option></select></div>
            <div><label className="label">Deworming status</label><select className="input mt-2" value={form.dewormingStatus} onChange={(e) => setForm({ ...form, dewormingStatus: e.target.value })}><option>Current</option><option>Due soon</option><option>Overdue</option><option>Unknown</option></select></div>
            <div><label className="label">Tick/flea prevention</label><select className="input mt-2" value={form.tickFleaPreventionStatus} onChange={(e) => setForm({ ...form, tickFleaPreventionStatus: e.target.value })}><option>Active</option><option>Not active</option><option>Unknown</option></select></div>
            <div><label className="label">Last vet visit</label><input className="input mt-2" type="date" value={form.lastVetVisit} onChange={(e) => setForm({ ...form, lastVetVisit: e.target.value })} /></div>
            <div><label className="label">Other animal contact</label><select className="input mt-2" value={form.contactWithOtherAnimals} onChange={(e) => setForm({ ...form, contactWithOtherAnimals: e.target.value })}><option>Rarely</option><option>Sometimes</option><option>Frequently</option></select></div>
            <div className="sm:col-span-2"><label className="label">Existing health condition</label><textarea className="input mt-2" value={form.existingHealthCondition} onChange={(e) => setForm({ ...form, existingHealthCondition: e.target.value })} rows={3} placeholder="Optional" /></div>
          </div>
          <button className="btn-primary mt-6 w-full disabled:opacity-70" disabled={saving}>{saving ? 'Saving...' : 'Save Dog Profile'}</button>
        </form>

        <div>
          <h2 className="mb-4 text-xl font-bold text-ink">Saved dogs</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {dogs.map((dog) => <DogCard key={dog.id} dog={dog} />)}
          </div>
          {dogs.length === 0 ? <div className="rounded-2xl bg-muted p-8 text-center text-subtext">No dog profile yet. Add one to begin screening.</div> : null}
        </div>
      </div>
    </AppShell>
  );
}
