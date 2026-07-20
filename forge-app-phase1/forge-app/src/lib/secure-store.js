import * as SecureStore from 'expo-secure-store';

// Auth tokens ONLY live here — never in MMKV, never in Zustand's persisted
// state. Secure Store is slower than MMKV by design (it's backed by Keychain
// / Keystore), which is the correct tradeoff for a small number of sensitive
// values that don't need to be read on every render.

const ACCESS_TOKEN_KEY = 'forge_access_token';
const REFRESH_TOKEN_KEY = 'forge_refresh_token';

export async function getAccessToken() {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export async function setAccessToken(token) {
  return SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
}

export async function getRefreshToken() {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export async function setRefreshToken(token) {
  return SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
}

export async function clearTokens() {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
}
