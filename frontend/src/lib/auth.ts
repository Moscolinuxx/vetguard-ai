import { localStore } from './localStore';
export const getCurrentUser = () => localStore.currentUser();
export const saveSession = localStore.saveSession.bind(localStore);
export const clearSession = localStore.logout.bind(localStore);
