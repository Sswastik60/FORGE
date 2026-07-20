// Dynamic Expo config. Values that differ per environment (dev/staging/production)
// come from process.env, populated by the matching .env file (see .env.development,
// .env.production) or by EAS build profile environment variables in CI.
//
// Anything exposed to the app at runtime must be placed under `extra` — Expo strips
// everything else out of the client bundle. Read these values via
// `src/constants/env.js`, never via `process.env` directly inside app code.

export default ({ config }) => ({
  ...config,
  name: 'Forge',
  slug: 'forge-app',
  scheme: 'forge',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  icon: './assets/icon.png',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#0B0C0E',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.forge.app',
  },
  android: {
    package: 'com.forge.app',
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#0B0C0E',
    },
  },
  plugins: ['expo-router', 'expo-secure-store', 'expo-font','expo-asset'],
  experiments: {
    typedRoutes: false, // JavaScript project — no TypeScript route typing
  },
  extra: {
    apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:4000/api/v1',
    environment: process.env.APP_ENV ?? 'development',
    eas: {
      // projectId populated once the project is linked via `eas init`
    },
  },
});
