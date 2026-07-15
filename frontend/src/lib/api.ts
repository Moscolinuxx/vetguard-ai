import { diseases } from './mock-data';
import { Dog, ExposureAnswer, Screening, SymptomAnswer, User } from './types';

const defaultApiHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
export const API_URL = configuredApiUrl
  ? configuredApiUrl.replace(/\/$/, '')
  : defaultApiHost === '0.0.0.0' || defaultApiHost === '::' || defaultApiHost === '::1' || defaultApiHost === 'localhost'
    ? 'http://localhost:8000'
    : `http://${defaultApiHost}:8000`;

type LoginResponse = { accessToken: string; user: User };

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      },
      cache: 'no-store'
    });
  } catch {
    throw new Error('Could not reach the VetGuard AI backend. Confirm the API is running and the Vercel NEXT_PUBLIC_API_URL is correct.');
  }

  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message = body?.detail || body?.message || 'Request failed. Please try again.';
    throw new Error(typeof message === 'string' ? message : 'Request failed. Please try again.');
  }

  return body as T;
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function register(payload: { fullName: string; email: string; password: string; role: string }): Promise<User> {
  return request<User>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function getDogs(userId: string): Promise<Dog[]> {
  return request<Dog[]>(`/dogs?user_id=${encodeURIComponent(userId)}`);
}

export async function addDog(dog: Partial<Dog>): Promise<Dog> {
  return request<Dog>('/dogs', {
    method: 'POST',
    body: JSON.stringify(dog)
  });
}

export async function getScreenings(userId: string): Promise<Screening[]> {
  return request<Screening[]>(`/screenings?user_id=${encodeURIComponent(userId)}`);
}

export async function createScreening(payload: {
  dogId: string;
  dogName: string;
  symptoms: SymptomAnswer[];
  exposure: ExposureAnswer[];
  observation: string;
}): Promise<Screening> {
  return request<Screening>('/screenings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function getDiseases() {
  try {
    return await request<typeof diseases>('/diseases');
  } catch {
    return diseases;
  }
}

export async function getAdminAnalytics() {
  return request<{
    totalUsers: number;
    totalDogs: number;
    totalScreenings: number;
    highRiskCases: number;
    modelVersion: string;
    modelAccuracy: string;
  }>('/analytics/admin');
}

export async function getModelInfo() {
  return request<{
    name: string;
    version: string;
    status: string;
    inputType: string;
    validation: string;
    message: string;
  }>('/model/info');
}
