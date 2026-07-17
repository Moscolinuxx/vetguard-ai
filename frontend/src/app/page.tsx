import Link from 'next/link';
import { DisclaimerCard } from '@/components/DisclaimerCard';

const features = [
  'Five-class zoonotic disease screening',
  'Structured dog-health and exposure inputs',
  'Model probability ranking and risk level',
  'Reports for veterinary discussion and project defense'
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background grid-bg">
      <header className="border-b border-border bg-white/85 backdrop-blur">
        <div className="page-container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white">VG</div>
            <div>
              <p className="font-extrabold text-ink">VetGuard AI</p>
              <p className="text-xs text-subtext">Dog zoonotic disease screening</p>
            </div>
          </Link>
          <Link href="/login" className="btn-primary">Open App</Link>
        </div>
      </header>

      <section className="page-container py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-primarySoft px-4 py-2 text-sm font-bold text-primary">
              Machine-learning preliminary screening
            </p>
            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
              Detect selected dog-associated zoonotic disease risk earlier.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-subtext">
              VetGuard AI supports preliminary screening for rabies, leptospirosis, ringworm, scabies, and helminthosis using dog characteristics, preventive-health history, symptoms, vital signs, parasite indicators, and human-exposure information.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary">Create Account</Link>
              <Link href="/login" className="btn-secondary">Login</Link>
            </div>
          </div>

          <div className="card p-6">
            <p className="text-sm font-semibold text-subtext">Project-aligned output</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">Disease prediction and veterinary referral</h2>
            <div className="mt-5 grid gap-3">
              {['Predicted disease class', 'Confidence score', 'Human exposure risk', 'Veterinary recommendation'].map((item) => (
                <div key={item} className="rounded-2xl bg-muted p-4 text-sm font-semibold text-ink">{item}</div>
              ))}
            </div>
            <div className="mt-5"><DisclaimerCard /></div>
          </div>
        </div>
      </section>

      <section className="page-container pb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div className="soft-card p-6" key={feature}>
              <h3 className="font-bold text-ink">{feature}</h3>
              <p className="mt-2 text-sm leading-6 text-subtext">
                Built to match the methodology, scope, and system flow described in Chapters 1 to 3.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-white">
        <div className="page-container py-8 text-sm text-subtext">
          VetGuard AI • Preliminary screening and veterinary referral support.
        </div>
      </footer>
    </main>
  );
}
