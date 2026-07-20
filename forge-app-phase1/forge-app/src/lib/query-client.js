import { QueryClient } from '@tanstack/react-query';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';

import { mmkvStorageAdapter } from '@/lib/mmkv';

// Shared defaults so individual feature queries don't each reinvent retry/
// staleTime behavior. Feature hooks can still override per-query as needed.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
      refetchOnReconnect: true,
    },
  },
});

// Persists the query cache to MMKV so previously-fetched data (e.g. the
// exercise library, a user's last-viewed history) survives an app restart
// and is available immediately even before the network responds — the
// foundation the PRD's offline-support requirement builds on. Wired up in
// app/_layout.js via <PersistQueryClientProvider>.
export const queryPersister = createSyncStoragePersister({
  storage: mmkvStorageAdapter,
  key: 'forge-query-cache',
});
