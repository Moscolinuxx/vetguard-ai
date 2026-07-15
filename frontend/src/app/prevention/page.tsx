import { AppShell } from '@/components/AppShell';

const tips = [
  ['Wash hands after dog contact', 'Especially after touching waste, saliva, bowls, toys, bedding, or a sick dog.'],
  ['Dispose dog waste safely', 'Use gloves or bags, clean the area regularly, and avoid leaving feces where children play.'],
  ['Prevent bites and scratches', 'Avoid rough handling, watch behavior changes, and do not disturb sick, eating, or sleeping dogs.'],
  ['Keep rabies vaccination updated', 'Vaccination status is one of the most important risk signals in the screening flow.'],
  ['Maintain deworming and parasite control', 'Routine deworming, tick and flea prevention reduce household exposure risk.'],
  ['Clean dog items regularly', 'Wash bowls, bedding, toys, and sleeping areas to reduce pathogen buildup.'],
  ['Act after bite or scratch', 'Wash the wound and seek professional medical advice quickly when exposure occurs.'],
  ['Protect vulnerable household members', 'Children, elderly people, pregnant women, and immune-weakened people need extra caution.'],
  ['Isolate sick dogs safely', 'Limit close contact until a veterinary officer gives guidance.'],
  ['Know when to contact a vet', 'High fever, serious weakness, seizures, breathing difficulty, bite exposure, and aggression need urgent attention.']
];

export default function PreventionPage() {
  return (
    <AppShell title="Prevention Tips" subtitle="Simple actions dog owners can take to reduce pet-human disease transmission.">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tips.map(([title, text]) => <div key={title} className="soft-card p-6"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primarySoft text-primary">🛡</div><h2 className="font-bold text-ink">{title}</h2><p className="mt-2 text-sm leading-6 text-subtext">{text}</p></div>)}
      </div>
    </AppShell>
  );
}
