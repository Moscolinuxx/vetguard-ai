import Link from 'next/link';
import { DisclaimerCard } from '@/components/DisclaimerCard';
import { SectionTitle } from '@/components/SectionTitle';

const features = [
  ['Owner-first screening', 'A guided check for symptoms, exposure, and vaccination gaps.'],
  ['Human exposure review', 'Highlights bite, scratch, saliva, waste, and household risk factors.'],
  ['Periodic monitoring', 'Keeps screening history so owners can notice patterns early.'],
  ['Decision support', 'Returns risk levels and practical next steps, not final diagnosis.'],
  ['Disease education', 'Explains major dog-associated zoonotic disease categories in plain language.'],
  ['Vet-ready report', 'Creates a concise summary owners can discuss with a veterinary officer.']
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background grid-bg">
      <header className="border-b border-border/70 bg-white/90 backdrop-blur">
        <div className="page-container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div>
            <div>
              <p className="font-extrabold text-ink">VetGuard AI</p>
              <p className="text-xs text-subtext">Dog-owner risk screening</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-subtext md:flex">
            <a href="#features">Features</a>
            <a href="#workflow">How it works</a>
            <a href="#safety">Safety</a>
          </nav>
          <Link href="/login" className="btn-primary">Open App</Link>
        </div>
      </header>

      <section className="page-container py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-primarySoft px-4 py-2 text-sm font-bold text-primary">AI-assisted screening for safer homes</p>
            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">Early dog health checks for pet-human disease risk.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-subtext">VetGuard AI helps dog owners record symptoms, review human exposure, check vaccination gaps, and receive a clear preliminary risk category before issues are ignored.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary">Create Account</Link>
              <Link href="/disease-library" className="btn-secondary">Learn More</Link>
            </div>
          </div>
          <div className="card p-6">
            <div className="rounded-[2rem] bg-muted p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-subtext">Sample screening summary</p>
                  <p className="text-2xl font-bold text-ink">Owner Check</p>
                </div>
                <span className="badge bg-successSoft text-success">Low Risk</span>
              </div>
              <div className="space-y-3">
                {['Rabies status reviewed', 'No bite exposure reported', 'Routine hygiene reminder created'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primarySoft text-primary">✓</span>
                    <p className="text-sm font-semibold text-ink">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-amber/20 bg-amberSoft p-4 text-sm text-amber">High-risk signs trigger urgent veterinary and human exposure guidance.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="page-container py-12">
        <SectionTitle eyebrow="Product scope" title="Simple enough for dog owners, structured enough for decision support" text="The app keeps the owner journey short while still collecting the key risk signals needed for your project proposal." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text]) => (
            <div key={title} className="soft-card p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primarySoft text-sm font-bold text-primary">VG</div>
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-subtext">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="page-container py-12">
        <div className="card p-8">
          <SectionTitle eyebrow="Workflow" title="From owner input to practical guidance" />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['1', 'Create dog profile', 'Capture breed, age, vaccination, deworming, environment, and contact history.'],
              ['2', 'Answer focused questions', 'Submit a shorter set of symptom, warning sign, and exposure answers.'],
              ['3', 'Receive risk report', 'View low, moderate, high, or emergency risk with next actions and a report.']
            ].map(([step, title, text]) => (
              <div key={step} className="rounded-2xl border border-border bg-muted p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">{step}</span>
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-subtext">{text}</p>
              </div>
            ))}
          </div>
          <div id="safety" className="mt-6"><DisclaimerCard /></div>
        </div>
      </section>

      <footer className="mt-16 border-t border-border bg-white">
        <div className="page-container flex flex-col justify-between gap-3 py-8 text-sm text-subtext sm:flex-row">
          <p>VetGuard AI • Final year Computer Engineering project prototype</p>
          <p>Dog-owner screening, prevention, and decision support.</p>
        </div>
      </footer>
    </main>
  );
}
