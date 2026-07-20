import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { mmkvStorageAdapter } from '@/lib/mmkv';

// Phase 1 establishes the SHAPE of auth state only, so navigation's redirect
// logic (app/index.js) and the Axios interceptor (lib/api-client.js) have
// something real to read from day one. Actual login/logout/refresh logic is
// implemented in Phase 6 — Authentication.
//
// Note: the JWT itself is never persisted here — only `user` and
// `isAuthenticated` are cached (non-sensitive, safe in MMKV) so the UI can
// hydrate instantly; the actual access token always lives in Secure Store
// (see lib/secure-store.js) and is re-attached to the store in memory only,
// via a rehydration step that Phase 6 will add.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isHydrated: false,

      // Placeholder actions — real implementations land in Phase 6.
      setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'forge-auth-store',
      storage: createJSONStorage(() => mmkvStorageAdapter),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated?.();
      },
    }
  )
);

// isHydrated is set outside the persisted slice so it always starts false on
// boot, flipping true once MMKV rehydration completes — screens should wait
// for this before making auth-based routing decisions.
useAuthStore.setState({
  setHydrated: () => useAuthStore.setState({ isHydrated: true }),
});
