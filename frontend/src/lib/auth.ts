import type { User } from './types';

const USER_STORAGE_KEY = 'vetguard_user';
const TOKEN_STORAGE_KEY = 'vetguard_token';

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const saved = window.localStorage.getItem(USER_STORAGE_KEY);
  if (!saved) return null;
  try {
    return JSON.parse(saved) as User;
  } catch {
    window.localStorage.removeItem(USER_STORAGE_KEY);
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    return null;
  }
}

export function saveSession(user: User, accessToken?: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  if (accessToken) window.localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(USER_STORAGE_KEY);
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.localStorage.removeItem('vetguard_latest_screening');
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}
