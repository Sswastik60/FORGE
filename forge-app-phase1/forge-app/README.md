# Forge — Mobile App (Phase 1: Project Foundation)

This is the scaffolding phase: routing, theming, networking client, local
persistence, and error handling are all wired up and working — but there
are **no real features yet**. Placeholder screens exist purely to prove
each route group renders correctly end-to-end.

## What's real in this phase

- ✅ Expo Router file-based routing with three route groups: `(auth)`, `(member)`, `(trainer)`
- ✅ Full theme system implementing the Forge Design Bible (dark-first, light mode fully supported, token-based — no hardcoded colors anywhere)
- ✅ Zustand stores for theme mode and auth state *(shape only — see below)*
- ✅ Axios client with request/response interceptors (token attach, 401 refresh flow, normalized errors) — has nothing to call yet, since there's no backend until Phase 5
- ✅ TanStack Query client with MMKV-backed cache persistence (offline-first foundation)
- ✅ Root ErrorBoundary + Error State UI matching the Design Bible
- ✅ Manrope font loading, dark/light status bar matching the active theme

## What's intentionally NOT in this phase

- ❌ Real login/registration (Phase 6 — Authentication)
- ❌ Design-system components — Button, Input, Card, etc. (Phase 2 — Design System Components)
- ❌ A live backend to call (Phase 5 — Backend Foundation)
- ❌ Any real feature screen (Dashboard, Workouts, Nutrition, Trainer tools...)

The Axios refresh-token flow and the auth store's role-based redirect are
written now so the *shape* is right, but they're inert until Phase 6 gives
them a real backend and real login logic to drive.

## Setup

```bash
npm install
# Align native module versions with your installed Expo SDK:
npx expo install --check

npx expo start
```

Replace the placeholder assets in `/assets` (`icon.png`, `splash.png`,
`adaptive-icon.png`) with real artwork before any production/EAS build —
they're 1×1-colored placeholders right now, just enough for the app to boot.

## Environment variables

`.env.development` and `.env.production` hold `API_BASE_URL` per
environment. `app.config.js` reads these into `extra`, which
`src/constants/env.js` exposes to app code — never read `process.env`
directly inside a screen or component.

## Folder structure

See the Phase 1 architecture plan for the full rationale. Quick map:

```
app/                # Expo Router routes (thin — just screens + layouts)
src/theme/           # Design Bible tokens as code
src/stores/          # Zustand — theme + auth (shape only this phase)
src/lib/              # api-client, query-client, mmkv, secure-store
src/components/       # Screen, ErrorBoundary, ErrorFallback (layout primitives only — real design-system components are Phase 2)
src/constants/        # env.js
```

## Next phase

**Phase 2 — Design System Components**: Button, Input, Card, Chip, Badge,
BottomSheet, Modal, Skeleton, Toast, ProgressRing, RestTimer — built against
the `theme/` tokens established here.
