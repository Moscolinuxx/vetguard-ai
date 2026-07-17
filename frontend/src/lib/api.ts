import { diseases } from './constants';
import { localStore } from './localStore';
import type { Dog, HumanExposure, ModelInput, Reminder, Screening, User } from './types';

const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
export const API_URL = configured ? configured.replace(/\/$/, '') : '';
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  if (!API_URL) throw new Error('Backend not configured');
  const res = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) }, cache: 'no-store' });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.detail || body?.message || 'Request failed');
  return body as T;
}
async function tryBackend<T>(call: () => Promise<T>, fallback: () => T | Promise<T>) { try { return await call(); } catch { return await fallback(); } }
export function register(payload: { fullName: string; email: string; password: string; role: string }) { return tryBackend(() => request<User>('/auth/register', { method: 'POST', body: JSON.stringify(payload) }), () => localStore.register(payload)); }
export function login(email: string, password: string) { return tryBackend(() => request<{ accessToken: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }), () => localStore.login(email, password)); }
export function getDogs(userId: string) { return tryBackend(() => request<Dog[]>(`/dogs?user_id=${encodeURIComponent(userId)}`), () => localStore.dogs(userId)); }
export function addDog(dog: Omit<Dog, 'id' | 'currentRiskStatus' | 'lastScreeningDate'>) { return tryBackend(() => request<Dog>('/dogs', { method: 'POST', body: JSON.stringify(dog) }), () => localStore.addDog(dog)); }
export function createScreening(payload: Omit<Screening, 'id' | 'date' | 'result' | 'status'>) { return tryBackend(() => request<Screening>('/screenings', { method: 'POST', body: JSON.stringify(payload) }), () => localStore.addScreening(payload)); }
export function getScreenings(userId?: string) { return tryBackend(() => request<Screening[]>(userId ? `/screenings?user_id=${encodeURIComponent(userId)}` : '/screenings'), () => localStore.screenings(userId)); }
export function getDiseases() { return tryBackend(() => request<typeof diseases>('/diseases'), () => diseases); }
export function addReminder(reminder: Omit<Reminder, 'id'>) { return tryBackend(() => request<Reminder>('/reminders', { method: 'POST', body: JSON.stringify(reminder) }), () => localStore.addReminder(reminder)); }
export function getReminders(userId: string) { return tryBackend(() => request<Reminder[]>(`/reminders?user_id=${encodeURIComponent(userId)}`), () => localStore.reminders(userId)); }
export function getModelInfo() { return tryBackend(() => request<any>('/model/info'), () => ({ modelName: 'Tuned Logistic Regression', modelType: 'Frontend fallback until FastAPI backend is connected', accuracy: 0.568, macroPrecision: 0.571, macroRecall: 0.568, macroF1: 0.561, featureCount: 26, classes: ['Helminthosis','Leptospirosis','Rabies','Ringworm','Scabies'], status: API_URL ? 'Backend not reachable, using frontend fallback mode' : 'Frontend fallback mode. Add NEXT_PUBLIC_API_URL after backend deployment to use the saved Joblib model.', disclaimer: 'Preliminary screening only. Not a veterinary diagnosis.' })); }
