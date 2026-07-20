import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { mmkvStorageAdapter } from '@/lib/mmkv';

// Shape only — 'system' defers to the OS color scheme (see src/theme/index.js).
export const useThemeStore = create(
  persist(
    (set) => ({
      mode: 'dark', // 'dark' | 'light' | 'system' — dark is Forge's default
      setMode: (mode) => set({ mode }),
    }),
    {
      name: 'forge-theme-store',
      storage: createJSONStorage(() => mmkvStorageAdapter),
    }
  )
);
