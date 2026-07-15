export function SectionTitle({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mb-6">
      {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
      {text ? <p className="mt-3 max-w-2xl text-subtext">{text}</p> : null}
    </div>
  );
}
