import { AppShell } from '@/components/AppShell';

const layers = [
  ['User-interface layer', 'Next.js screens collect dog characteristics, vaccination status, symptoms, vital signs, parasite indicators, exposure answers, and observation notes.'],
  ['Preprocessing layer', 'The backend validates inputs and arranges them into the same feature structure used during model training.'],
  ['Prediction layer', 'FastAPI loads the saved Joblib model artifact and predicts one of five disease classes: rabies, leptospirosis, ringworm, scabies, or helminthosis.'],
  ['Output layer', 'The application displays predicted disease, confidence, probability ranking, human exposure risk, recommendation, and printable report.']
];

const flow = ['Register/Login', 'Add dog profile', 'Enter dog-health features', 'Submit symptoms, vital signs, and exposure details', 'Preprocess input', 'Run multiclass model prediction', 'Display disease result and veterinary recommendation'];

export default function Architecture() {
  return (
    <AppShell title="System Architecture" subtitle="Implementation view aligned with Chapter Three.">
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Architecture layers</h2>
          <p className="mt-2 text-sm leading-6 text-subtext">
            The application follows the same four-layer structure described in the methodology: interface, preprocessing, prediction, and output.
          </p>
          <div className="mt-5 space-y-4">
            {layers.map(([title, text], index) => (
              <div key={title} className="rounded-2xl border border-border p-4">
                <div className="flex gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
                  <div>
                    <p className="font-bold text-ink">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-subtext">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">System flow</h2>
          <p className="mt-2 text-sm leading-6 text-subtext">
            user input → input validation → preprocessing → model prediction → disease result → veterinary recommendation
          </p>
          <div className="mt-5 space-y-3">
            {flow.map((step, index) => (
              <div key={step} className="rounded-2xl bg-muted p-4 text-sm font-semibold text-ink">{index + 1}. {step}</div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
