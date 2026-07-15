'use client';

import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { DisclaimerCard } from '@/components/DisclaimerCard';
import { RiskBadge } from '@/components/RiskBadge';
import { createScreening, getDogs, getModelInfo } from '@/lib/api';
import { getCurrentUser } from '@/lib/auth';
import { exposureQuestions, generalSymptomQuestions, warningQuestions } from '@/lib/mock-data';
import { Dog, ExposureAnswer, Screening, SymptomAnswer } from '@/lib/types';

const answerOptions = ['Yes', 'No', 'Not Sure'] as const;
const severityOptions = ['Mild', 'Moderate', 'Severe'] as const;
const durationOptions = ['Today', '2-3 days', '1 week', 'More than 1 week'] as const;

export default function ScreeningPage() {
  const [step, setStep] = useState(1);
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [dogId, setDogId] = useState('');
  const [symptoms, setSymptoms] = useState<SymptomAnswer[]>([]);
  const [warnings, setWarnings] = useState<SymptomAnswer[]>([]);
  const [exposure, setExposure] = useState<ExposureAnswer[]>([]);
  const [observation, setObservation] = useState('');
  const [result, setResult] = useState<Screening | null>(null);
  const [modelInfo, setModelInfo] = useState('Transparent decision-support engine');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) return;
    setSymptoms(generalSymptomQuestions.map((question) => ({ question, answer: 'No' })));
    setWarnings(warningQuestions.map((question) => ({ question, answer: 'No' })));
    setExposure(exposureQuestions.map((question) => ({ question, answer: 'No' })));
    getDogs(user.id).then((items) => {
      setDogs(items);
      setDogId(items[0]?.id || '');
    }).catch((err) => setError(err instanceof Error ? err.message : 'Could not load dog profiles.'));
    getModelInfo().then((info) => setModelInfo(info.message)).catch(() => null);
  }, []);

  const selectedDog = useMemo(() => dogs.find((dog) => dog.id === dogId), [dogs, dogId]);
  const allSymptoms = [...symptoms, ...warnings];

  function updateSymptom(index: number, changes: Partial<SymptomAnswer>, type: 'general' | 'warning') {
    const setter = type === 'general' ? setSymptoms : setWarnings;
    const current = type === 'general' ? symptoms : warnings;
    setter(current.map((item, i) => (i === index ? { ...item, ...changes } : item)));
  }

  function updateExposure(index: number, changes: Partial<ExposureAnswer>) {
    setExposure(exposure.map((item, i) => (i === index ? { ...item, ...changes } : item)));
  }

  async function analyze() {
    if (!selectedDog) {
      setError('Add or select a dog profile before screening.');
      return;
    }
    setLoading(true);
    setError('');
    setStep(6);
    const startedAt = Date.now();
    try {
      const screening = await createScreening({ dogId: selectedDog.id, dogName: selectedDog.name, symptoms: allSymptoms, exposure, observation });
      localStorage.setItem('vetguard_latest_screening', JSON.stringify(screening));
      const elapsed = Date.now() - startedAt;
      const minimumDelay = Math.max(0, 2200 - elapsed);
      setTimeout(() => {
        setResult(screening);
        setLoading(false);
        setStep(7);
      }, minimumDelay);
    } catch (err) {
      setLoading(false);
      setStep(5);
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    }
  }

  return (
    <AppShell title="New Screening" subtitle="Focused dog symptom and human exposure risk check.">
      {error ? <div className="mb-5 rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm font-semibold text-danger">{error}</div> : null}

      <div className="mb-5 rounded-2xl border border-border bg-white p-4 text-sm leading-6 text-subtext shadow-soft">
        <span className="font-bold text-ink">How this model works:</span> {modelInfo}
      </div>

      <div className="mb-6 grid gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {['Dog', 'Symptoms', 'Warning', 'Exposure', 'Observation', 'Analysis', 'Result'].map((label, index) => (
          <div key={label} className={`rounded-xl px-3 py-2 text-center text-xs font-bold ${step >= index + 1 ? 'bg-primary text-white' : 'bg-white text-subtext border border-border'}`}>{index + 1}. {label}</div>
        ))}
      </div>

      {step === 1 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Select dog</h2>
          <p className="mt-2 text-sm text-subtext">Choose the dog profile this screening belongs to.</p>
          {dogs.length === 0 ? <div className="mt-6 rounded-2xl bg-muted p-6 text-sm text-subtext">No dog profile found. Go to My Dogs and add a dog before starting screening.</div> : null}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div><label className="label">Dog profile</label><select className="input mt-2" value={dogId} onChange={(e) => setDogId(e.target.value)}>{dogs.map((dog) => <option key={dog.id} value={dog.id}>{dog.name} • {dog.breed}</option>)}</select></div>
            {selectedDog ? <div className="rounded-2xl bg-muted p-4 text-sm"><p className="font-bold">{selectedDog.name}</p><p className="mt-1 text-subtext">{selectedDog.age} • {selectedDog.sex} • Rabies: {selectedDog.rabiesVaccinationStatus}</p></div> : null}
          </div>
          <button className="btn-primary mt-6 disabled:cursor-not-allowed disabled:opacity-60" disabled={!selectedDog} onClick={() => setStep(2)}>Continue</button>
        </div>
      )}

      {step === 2 && (
        <QuestionStep title="General symptoms" subtitle="A shorter first-pass screening. More details appear only when Yes is selected." items={symptoms} onChange={(i, changes) => updateSymptom(i, changes, 'general')} onBack={() => setStep(1)} onNext={() => setStep(3)} />
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-danger/20 bg-dangerSoft p-4 text-sm text-danger"><strong>Warning:</strong> serious signs require immediate veterinary attention.</div>
          <QuestionStep title="Serious warning signs" subtitle="These signs increase urgency and human safety concern." items={warnings} onChange={(i, changes) => updateSymptom(i, changes, 'warning')} onBack={() => setStep(2)} onNext={() => setStep(4)} />
        </div>
      )}

      {step === 4 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Human exposure risk</h2>
          <p className="mt-2 text-sm text-subtext">This section makes the system focused on pet-human communicable disease prevention.</p>
          <div className="mt-6 grid gap-4">
            {exposure.map((item, index) => (
              <div key={item.question} className="rounded-2xl border border-border bg-muted p-4">
                <p className="font-semibold text-ink">{item.question}</p>
                <div className="mt-3 flex flex-wrap gap-2">{answerOptions.map((answer) => <button type="button" key={answer} onClick={() => updateExposure(index, { answer })} className={`rounded-full border px-4 py-2 text-sm font-semibold ${item.answer === answer ? 'border-primary bg-primary text-white' : 'border-border bg-white text-subtext'}`}>{answer}</button>)}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-3"><button className="btn-secondary" onClick={() => setStep(3)}>Back</button><button className="btn-primary" onClick={() => setStep(5)}>Continue</button></div>
        </div>
      )}

      {step === 5 && (
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink">Written observation</h2>
          <p className="mt-2 text-sm text-subtext">Describe anything that was not captured by the questions.</p>
          <textarea className="input mt-6 min-h-48" value={observation} onChange={(e) => setObservation(e.target.value)} placeholder="Describe what you noticed, when it started, whether it is getting worse, and whether any human had close contact with the dog." />
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {['When did the symptoms begin?', 'Has the dog visited a vet?', 'Has rabies vaccination been confirmed?', 'Was there a bite, scratch, or saliva contact?'].map((item) => <div key={item} className="rounded-xl bg-muted p-3 text-sm text-subtext">{item}</div>)}
          </div>
          <div className="mt-6 flex gap-3"><button className="btn-secondary" onClick={() => setStep(4)}>Back</button><button className="btn-primary" disabled={loading} onClick={analyze}>{loading ? 'Analyzing...' : 'Analyze Screening'}</button></div>
        </div>
      )}

      {step === 6 && (
        <div className="card p-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-primarySoft text-xl font-black text-primary">AI</div>
          <h2 className="text-2xl font-bold text-ink">Analyzing symptom and exposure information</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-subtext">The backend is scoring symptom pattern, duration, severity, exposure answers, and written observation. This is intentionally shown as preliminary decision support.</p>
          <div className="mx-auto mt-6 max-w-lg space-y-3 text-left">
            {['Reviewing dog profile', 'Checking symptom pattern', 'Checking human exposure risk', 'Comparing zoonotic disease categories', 'Generating recommendation'].map((item) => <div key={item} className="rounded-2xl bg-muted p-4 text-sm font-semibold">✓ {item}</div>)}
          </div>
        </div>
      )}

      {step === 7 && result && (
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-ink">Result preview</h2>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-muted p-5"><div><p className="text-sm text-subtext">Risk score</p><p className="text-4xl font-extrabold text-ink">{result.result.riskScore}%</p></div><RiskBadge level={result.result.riskLevel} /></div>
            <div className="mt-5 grid gap-3 text-sm">
              <div className="rounded-xl border border-border p-4"><p className="text-subtext">Possible category</p><p className="font-bold">{result.result.possibleDiseaseCategory}</p></div>
              <div className="rounded-xl border border-border p-4"><p className="text-subtext">Human exposure risk</p><div className="mt-2"><RiskBadge level={result.result.humanExposureRisk} /></div></div>
              <div className="rounded-xl border border-border p-4"><p className="text-subtext">Confidence</p><p className="font-bold">{result.result.confidence}%</p></div>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card p-6"><h3 className="font-bold text-ink">Recommended action</h3><p className="mt-2 text-sm leading-6 text-subtext">{result.result.recommendation}</p></div>
            <div className="card p-6"><h3 className="font-bold text-ink">Key symptoms identified</h3><div className="mt-3 flex flex-wrap gap-2">{result.result.keySymptoms.map((item) => <span key={item} className="badge bg-primarySoft text-primary">{item}</span>)}</div></div>
            <DisclaimerCard />
            <div className="flex flex-wrap gap-3"><button onClick={() => window.print()} className="btn-primary">Download Report</button><button className="btn-secondary" onClick={() => { setResult(null); setStep(1); }}>Start Another Screening</button></div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function QuestionStep({ title, subtitle, items, onChange, onBack, onNext }: { title: string; subtitle: string; items: SymptomAnswer[]; onChange: (index: number, changes: Partial<SymptomAnswer>) => void; onBack: () => void; onNext: () => void }) {
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-sm text-subtext">{subtitle}</p>
      <div className="mt-6 grid gap-4">
        {items.map((item, index) => (
          <div key={item.question} className="rounded-2xl border border-border bg-muted p-4">
            <p className="font-semibold text-ink">{item.question}</p>
            <div className="mt-3 flex flex-wrap gap-2">{answerOptions.map((answer) => <button type="button" key={answer} onClick={() => onChange(index, { answer })} className={`rounded-full border px-4 py-2 text-sm font-semibold ${item.answer === answer ? 'border-primary bg-primary text-white' : 'border-border bg-white text-subtext'}`}>{answer}</button>)}</div>
            {item.answer === 'Yes' && <div className="mt-4 grid gap-3 sm:grid-cols-2"><div><label className="label">Severity</label><select className="input mt-2" value={item.severity || 'Mild'} onChange={(e) => onChange(index, { severity: e.target.value as SymptomAnswer['severity'] })}>{severityOptions.map((x) => <option key={x}>{x}</option>)}</select></div><div><label className="label">Duration</label><select className="input mt-2" value={item.duration || 'Today'} onChange={(e) => onChange(index, { duration: e.target.value as SymptomAnswer['duration'] })}>{durationOptions.map((x) => <option key={x}>{x}</option>)}</select></div></div>}
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-3"><button className="btn-secondary" onClick={onBack}>Back</button><button className="btn-primary" onClick={onNext}>Continue</button></div>
    </div>
  );
}
