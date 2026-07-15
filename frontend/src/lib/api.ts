import { defaultUser, diseases, mockDogs, mockScreenings } from './mock-data';
import { Dog, ExposureAnswer, Screening, SymptomAnswer, User } from './types';
import { localPredict } from './risk';

const defaultApiHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const API_URL = configuredApiUrl
  ? configuredApiUrl.replace(/\/$/, '')
  : defaultApiHost === '0.0.0.0' || defaultApiHost === '::' || defaultApiHost === '::1' || defaultApiHost === 'localhost'
    ? 'http://localhost:8000'
    : `http://${defaultApiHost}:8000`;

async function safeFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      },
      cache: 'no-store'
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function login(email: string, password: string): Promise<User> {
  const data = await safeFetch<{ user: User }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  return data?.user || { ...defaultUser, email };
}

export async function register(payload: { fullName: string; email: string; password: string; role: string }): Promise<User> {
  const data = await safeFetch<User>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return data || { id: crypto.randomUUID(), fullName: payload.fullName, email: payload.email, role: payload.role as User['role'] };
}

export async function getDogs(userId = defaultUser.id): Promise<Dog[]> {
  return (await safeFetch<Dog[]>(`/dogs?user_id=${userId}`)) || mockDogs;
}

export async function addDog(dog: Partial<Dog>): Promise<Dog> {
  const data = await safeFetch<Dog>('/dogs', {
    method: 'POST',
    body: JSON.stringify(dog)
  });
  return data || ({ ...dog, id: crypto.randomUUID(), currentRiskStatus: 'Low Risk', lastScreeningDate: 'Not screened yet' } as Dog);
}

export async function getScreenings(userId = defaultUser.id): Promise<Screening[]> {
  return (await safeFetch<Screening[]>(`/screenings?user_id=${userId}`)) || mockScreenings;
}

export async function createScreening(payload: {
  dogId: string;
  dogName: string;
  symptoms: SymptomAnswer[];
  exposure: ExposureAnswer[];
  observation: string;
}): Promise<Screening> {
  const data = await safeFetch<Screening>('/screenings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  if (data) return data;
  const result = localPredict(payload.symptoms, payload.exposure, payload.observation);
  return {
    id: crypto.randomUUID(),
    dogId: payload.dogId,
    dogName: payload.dogName,
    date: new Date().toISOString().slice(0, 10),
    symptoms: payload.symptoms,
    exposure: payload.exposure,
    observation: payload.observation,
    result,
    status: result.riskLevel === 'High Risk' || result.riskLevel === 'Emergency Warning' ? 'Pending' : 'Closed'
  };
}

export async function getDiseases() {
  return (await safeFetch<typeof diseases>('/diseases')) || diseases;
}

export async function getAdminAnalytics() {
  return (
    (await safeFetch('/analytics/admin')) || {
      totalUsers: 24,
      totalDogs: 39,
      totalScreenings: 87,
      highRiskCases: 11,
      modelVersion: 'v0.1-risk-engine',
      modelAccuracy: 'Prototype'
    }
  );
}
