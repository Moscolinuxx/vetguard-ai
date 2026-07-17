import { diseases } from './constants';
import type { DiseaseClass, Dog, HumanExposure, ModelInput, PredictionResult, Reminder, Screening, User } from './types';

const USERS = 'vg_users';
const SESSION = 'vg_session';
const DOGS = 'vg_dogs';
const SCREENINGS = 'vg_screenings';
const REMINDERS = 'vg_reminders';

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try { return JSON.parse(localStorage.getItem(key) || '') as T; } catch { return fallback; }
}
function write<T>(key: string, value: T) { if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(value)); }
function id(prefix: string) { return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`; }

export const localStore = {
  currentUser(): User | null { return read<User | null>(SESSION, null); },
  saveSession(user: User) { write(SESSION, user); },
  logout() { if (typeof window !== 'undefined') localStorage.removeItem(SESSION); },
  register(payload: { fullName: string; email: string; password: string; role: string }) {
    const users = read<(User & { password: string })[]>(USERS, []);
    if (users.some(u => u.email.toLowerCase() === payload.email.toLowerCase())) throw new Error('Account already exists. Login instead.');
    const user = { id: id('user'), fullName: payload.fullName, email: payload.email.toLowerCase(), role: payload.role as User['role'], password: payload.password };
    users.push(user); write(USERS, users); const { password, ...safe } = user; this.saveSession(safe); return safe;
  },
  login(email: string, password: string) {
    const users = read<(User & { password: string })[]>(USERS, []);
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error('Invalid login. Create an account first or check your details.');
    const { password: _p, ...safe } = found; this.saveSession(safe); return { accessToken: `demo-${safe.id}`, user: safe };
  },
  dogs(userId: string) { return read<Dog[]>(DOGS, []).filter(d => d.userId === userId); },
  addDog(dog: Omit<Dog, 'id' | 'currentRiskStatus' | 'lastScreeningDate'>) {
    const dogs = read<Dog[]>(DOGS, []);
    const newDog: Dog = { ...dog, id: id('dog'), currentRiskStatus: 'Low Risk', lastScreeningDate: 'Not screened yet' };
    dogs.unshift(newDog); write(DOGS, dogs); return newDog;
  },
  screenings(userId?: string) { const all = read<Screening[]>(SCREENINGS, []); return userId ? all.filter(s => s.userId === userId) : all; },
  addScreening(screening: Omit<Screening, 'id' | 'date' | 'result' | 'status'>) {
    const all = read<Screening[]>(SCREENINGS, []);
    const result = predictDemo(screening.modelInput, screening.humanExposure, screening.observation);
    const newScreening: Screening = { ...screening, id: id('screening'), date: new Date().toISOString().slice(0,10), result, status: result.riskLevel === 'Low Risk' ? 'Closed' : 'Pending Review' };
    all.unshift(newScreening); write(SCREENINGS, all);
    const dogs = read<Dog[]>(DOGS, []).map(d => d.id === screening.dogId ? { ...d, currentRiskStatus: result.riskLevel, lastScreeningDate: newScreening.date } : d); write(DOGS, dogs);
    return newScreening;
  },
  reminders(userId: string) { return read<Reminder[]>(REMINDERS, []).filter(r => r.userId === userId); },
  addReminder(reminder: Omit<Reminder, 'id'>) { const all = read<Reminder[]>(REMINDERS, []); const r = { ...reminder, id: id('reminder') }; all.unshift(r); write(REMINDERS, all); return r; }
};

function yes(v: 'Yes' | 'No') { return v === 'Yes'; }
export function predictDemo(input: ModelInput, exposure: HumanExposure, observation: string): PredictionResult {
  const scores: Record<DiseaseClass, number> = { Rabies: 10, Leptospirosis: 10, Ringworm: 10, Scabies: 10, Helminthosis: 10 };
  if (yes(input.Excessive_Salivation)) scores.Rabies += 22;
  if (input.Aggression_Level === 'High') scores.Rabies += 18;
  if (input.General_Appearance === 'Aggressive') scores.Rabies += 10;
  if (yes(input.Fever)) { scores.Leptospirosis += 12; scores.Rabies += 6; }
  if (yes(input.Vomiting)) { scores.Leptospirosis += 14; scores.Helminthosis += 9; }
  if (yes(input.Diarrhea)) { scores.Helminthosis += 15; scores.Leptospirosis += 7; }
  if (yes(input.Bloody_Stool)) scores.Helminthosis += 17;
  if (yes(input.Skin_Lesions)) { scores.Ringworm += 15; scores.Scabies += 11; }
  if (yes(input.Hair_Loss)) { scores.Ringworm += 13; scores.Scabies += 15; }
  if (yes(input.Parasite_Presence)) scores.Helminthosis += 20;
  if (yes(input.Tick_Infestation) || yes(input.Flea_Infestation)) scores.Scabies += 12;
  if (input.Vaccination_Status === 'Not Vaccinated') scores.Rabies += 8;
  if (input.Deworming_Status !== 'Regular') scores.Helminthosis += 8;
  const obs = observation.toLowerCase();
  if (obs.includes('itch')) scores.Scabies += 10;
  if (obs.includes('bite') || obs.includes('scratch')) scores.Rabies += 10;
  const ranking = (Object.entries(scores) as [DiseaseClass, number][]).sort((a,b) => b[1]-a[1]);
  const max = ranking[0][1]; const sum = ranking.reduce((a, [,s]) => a + s, 0);
  const predictedDisease = ranking[0][0];
  const exposureScore = [exposure.biteOrScratch, exposure.salivaContact, exposure.closeContact, exposure.vulnerablePeople, exposure.unsafeWasteHandling].filter(Boolean).length;
  const riskLevel = max >= 55 || exposure.biteOrScratch ? 'Emergency Warning' : max >= 42 ? 'High Risk' : max >= 28 ? 'Moderate Risk' : 'Low Risk';
  const humanExposureRisk = exposureScore >= 4 || exposure.biteOrScratch ? 'High Risk' : exposureScore >= 2 ? 'Moderate Risk' : 'Low Risk';
  const disease = diseases.find(d => d.name === predictedDisease);
  return {
    predictedDisease,
    confidence: Math.max(52, Math.min(86, Math.round((max / sum) * 100 + 36))),
    probabilityRanking: ranking.map(([label, score]) => ({ label, probability: Math.round((score / sum) * 100) })),
    riskLevel,
    humanExposureRisk,
    recommendation: riskLevel === 'Emergency Warning' ? 'Treat this as urgent. Keep the dog safely separated and contact a veterinarian immediately. If a person was bitten, scratched, or exposed to saliva, seek medical advice.' : disease?.action || 'Consult a veterinarian for proper examination.',
    explanation: 'This frontend fallback result is used only when the FastAPI backend is not connected. The deployed backend uses the saved Joblib model artifact for preliminary multiclass disease screening.',
    mode: 'Frontend Demo Engine'
  };
}
