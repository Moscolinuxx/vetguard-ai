import { AppShell } from '@/components/AppShell';

const layers = [
  ['User Interface Layer', 'Next.js web app for dog owners, veterinary officers, and admin users.'],
  ['Authentication Layer', 'Login, registration, and role-based access for Dog Owner, Vet Officer, and Admin.'],
  ['Backend API Layer', 'FastAPI REST service for users, dogs, screenings, reminders, reports, and analytics.'],
  ['AI Model Layer', 'Symptom-based classification, exposure scoring, and disease risk categorization.'],
  ['Decision Support Layer', 'Low, moderate, high, and emergency interpretation with recommended actions.'],
  ['Database Layer', 'SQLite for development; PostgreSQL-ready structure for production deployment.'],
  ['Report Layer', 'PDF-style report preview for owner-vet communication.'],
  ['Monitoring Layer', 'Admin dashboard for case counts, model version, and activity logs.']
];

const flow = ['Dog owner creates profile', 'Adds dog', 'Starts screening', 'Answers symptoms', 'Answers exposure questions', 'AI predicts risk', 'Result saved', 'Report generated', 'Vet/Admin reviews'];

export default function ArchitecturePage() {
  return (
    <AppShell title="System Architecture" subtitle="Academic architecture page aligned with the project methodology and deployment plan.">
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Architecture layers</h2>
          <div className="mt-5 space-y-4">
            {layers.map(([title, text], index) => <div key={title} className="rounded-2xl border border-border bg-white p-4"><div className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span><div><p className="font-bold text-ink">{title}</p><p className="mt-1 text-sm leading-6 text-subtext">{text}</p></div></div></div>)}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Logic flow</h2>
          <div className="mt-6 space-y-3">
            {flow.map((item, index) => <div key={item} className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-primarySoft text-sm font-bold text-primary">{index + 1}</span><div className="flex-1 rounded-2xl bg-muted p-4 text-sm font-semibold text-ink">{item}</div></div>)}
          </div>
          <div className="mt-6 rounded-2xl border border-primary/20 bg-primarySoft p-5 text-sm leading-6 text-primary">The model does not return a final diagnosis. It returns a decision-support risk category, explanation, and next action so the dog owner knows when to monitor, improve hygiene, isolate safely, visit a vet, or seek human medical advice after exposure.</div>
        </div>
      </div>
    </AppShell>
  );
}
