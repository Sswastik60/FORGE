import Constants from 'expo-constants';

// Single read point for build-time config (see app.config.js `extra`).
// App code should import from here — never read process.env directly,
// since Expo only exposes values placed under `extra` to the client bundle.
const extra = Constants.expoConfig?.extra ?? {};

export const env = {
  apiBaseUrl: extra.apiBaseUrl,
  environment: extra.environment ?? 'development',
  isProduction: extra.environment === 'production',
};
