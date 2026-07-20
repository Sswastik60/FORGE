import { MMKV } from 'react-native-mmkv';

// Single shared MMKV instance for everything that isn't a sensitive auth
// token (those go through secure-store.js instead). Used for: Zustand
// persistence (themeStore, authStore's non-sensitive fields), and the
// TanStack Query cache persister for offline-first reads.
export const storage = new MMKV({ id: 'forge-storage' });

// Adapter matching the (getItem/setItem/removeItem) shape Zustand's
// `persist` middleware and TanStack Query's storage persister both expect —
// MMKV is synchronous, so these are plain functions, not promises.
export const mmkvStorageAdapter = {
  getItem: (key) => {
    const value = storage.getString(key);
    return value ?? null;
  },
  setItem: (key, value) => {
    storage.set(key, value);
  },
  removeItem: (key) => {
    storage.delete(key);
  },
};
