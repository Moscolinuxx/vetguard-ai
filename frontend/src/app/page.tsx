import Link from 'next/link';
import { DisclaimerCard } from '@/components/DisclaimerCard';
import { SectionTitle } from '@/components/SectionTitle';

const features = [
  ['Symptom-Based AI Screening', 'Owners answer simple questions and the system estimates zoonotic risk.'],
  ['Human Exposure Risk Check', 'Flags bites, scratches, saliva contact, children, elderly, and immune-risk households.'],
  ['Periodic Dog Health Monitoring', 'Encourages weekly or monthly checks instead of waiting for severe illness.'],
  ['Disease Education', 'Plain-language library for major dog-to-human disease categories.'],
  ['Screening History', 'Keeps results for trend monitoring and vet discussions.'],
  ['Vet Referral Report', 'Generates a clean summary owners can share with a veterinary officer.']
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background grid-bg">
      <header className="border-b border-border/70 bg-white/80 backdrop-blur">
        <div className="page-container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div>
            <div>
              <p className="font-extrabold text-ink">VetGuard AI</p>
              <p className="text-xs text-subtext">Pet-human disease risk screening</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-subtext md:flex">
            <a href="#features">Features</a>
            <a href="#workflow">How it works</a>
            <Link href="/architecture">Architecture</Link>
          </nav>
          <Link href="/login" className="btn-primary">Open App</Link>
        </div>
      </header>

      <section className="page-container py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-primarySoft px-4 py-2 text-sm font-bold text-primary">AI-assisted screening for safer homes</p>
            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">Early dog health screening for pet-human communicable disease risk.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-subtext">VetGuard AI helps dog owners check symptoms, exposure history, vaccination gaps, and household safety signals before risks are ignored. It supports early action, periodic checks, and clearer communication with veterinary officers.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary">Start Screening</Link>
              <Link href="/disease-library" className="btn-secondary">Learn More</Link>
            </div>
          </div>
          <div className="card p-6">
            <div className="rounded-[2rem] bg-muted p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-subtext">Live risk summary</p>
                  <p className="text-2xl font-bold text-ink">Bruno’s Check</p>
                </div>
                <span className="badge bg-successSoft text-success">Low Risk</span>
              </div>
              <div className="space-y-3">
                {['Rabies vaccination checked', 'No bite exposure reported', 'Routine hygiene reminder created'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primarySoft text-primary">✓</span>
                    <p className="text-sm font-semibold text-ink">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-amber/20 bg-amberSoft p-4 text-sm text-amber">High-risk signs trigger urgent vet and human exposure guidance.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="page-container py-12">
        <SectionTitle eyebrow="Product scope" title="Built around what dog owners actually need" text="The system keeps the owner journey simple while still supporting the decision-support logic described in the project proposal." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text]) => (
            <div key={title} className="soft-card p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primarySoft text-primary">✚</div>
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-subtext">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="page-container py-12">
        <div className="card p-8">
          <SectionTitle eyebrow="Workflow" title="Simple flow from owner input to AI guidance" />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['1', 'Add dog profile', 'Capture breed, age, vaccination, deworming, environment, and contact history.'],
              ['2', 'Answer screening questions', 'Submit symptoms, serious warning signs, exposure risk, and written observation.'],
              ['3', 'Receive risk report', 'See low, moderate, high, or emergency risk with next actions and a report.']
            ].map(([step, title, text]) => (
              <div key={step} className="rounded-2xl border border-border bg-muted p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">{step}</span>
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-subtext">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6"><DisclaimerCard /></div>
        </div>
      </section>

      <footer className="mt-16 border-t border-border bg-white">
        <div className="page-container flex flex-col justify-between gap-3 py-8 text-sm text-subtext sm:flex-row">
          <p>VetGuard AI • Final year Computer Engineering project prototype</p>
          <p>Built for dog-owner screening, prevention, and decision support.</p>
        </div>
      </footer>
    </main>
  );
}
