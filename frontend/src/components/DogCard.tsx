import Link from 'next/link';
import { Dog } from '@/lib/types';
import { RiskBadge } from './RiskBadge';

export function DogCard({ dog }: { dog: Dog }) {
  return (
    <div className="soft-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-lg font-bold text-ink">{dog.name}</p>
          <p className="mt-1 text-sm text-subtext">{dog.breed} • {dog.age} • {dog.sex}</p>
        </div>
        <RiskBadge level={dog.currentRiskStatus} />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-muted p-3"><p className="text-subtext">Rabies</p><p className="font-semibold">{dog.rabiesVaccinationStatus}</p></div>
        <div className="rounded-xl bg-muted p-3"><p className="text-subtext">Last check</p><p className="font-semibold">{dog.lastScreeningDate}</p></div>
      </div>
      <div className="mt-5 flex gap-3">
        <Link href="/screening" className="btn-primary flex-1">Start Screening</Link>
        <button className="btn-secondary flex-1">View Profile</button>
      </div>
    </div>
  );
}
