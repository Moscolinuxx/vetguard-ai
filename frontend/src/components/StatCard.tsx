export function StatCard({ title, value, helper, icon }: { title: string; value: string | number; helper?: string; icon?: string }) {
  return (
    <div className="soft-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-subtext">{title}</p>
          <p className="mt-2 text-3xl font-bold text-ink">{value}</p>
          {helper ? <p className="mt-2 text-xs text-subtext">{helper}</p> : null}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primarySoft text-xl">{icon || '•'}</div>
      </div>
    </div>
  );
}
