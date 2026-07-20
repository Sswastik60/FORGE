import axios from 'axios';

import { env } from '@/constants/env';
import { getAccessToken, getRefreshToken, setAccessToken, clearTokens } from '@/lib/secure-store';
import { useAuthStore } from '@/stores/authStore';

// The ONE Axios instance in the app. Every feature's `api/` folder wraps
// this — no feature ever imports axios directly — so auth attachment,
// refresh, and error normalization only exist in one place.
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the current access token to every outgoing request, if present.
apiClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalizes every error into a consistent shape so screens never need to
// branch on "is this an Axios error, a network error, or a server error" —
// they just read `error.message` and `error.status`.
function normalizeError(error) {
  if (error.response) {
    return {
      status: error.response.status,
      message: error.response.data?.message ?? 'Something went wrong. Please try again.',
      code: error.response.data?.code ?? null,
    };
  }
  if (error.request) {
    return {
      status: null,
      message: 'Unable to reach the server. Check your connection and try again.',
      code: 'NETWORK_ERROR',
    };
  }
  return { status: null, message: error.message, code: null };
}

let isRefreshing = false;
let refreshWaiters = [];

// Refresh-token exchange: on a 401, try once to silently refresh the access
// token before giving up. Concurrent 401s while a refresh is already in
// flight queue behind the same refresh attempt rather than firing N refresh
// calls at once.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshWaiters.push({ resolve, reject, originalRequest });
        });
      }

      isRefreshing = true;
      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available');

        // NOTE: implemented for real in Phase 6 (Authentication). This call
        // will fail harmlessly until the /auth/refresh endpoint exists.
        const { data } = await axios.post(`${env.apiBaseUrl}/auth/refresh`, { refreshToken });
        await setAccessToken(data.accessToken);

        refreshWaiters.forEach(({ resolve, originalRequest: waitingRequest }) => {
          resolve(apiClient(waitingRequest));
        });
        refreshWaiters = [];

        return apiClient(originalRequest);
      } catch (refreshError) {
        refreshWaiters.forEach(({ reject }) => reject(refreshError));
        refreshWaiters = [];
        await clearTokens();
        useAuthStore.getState().logout();
        return Promise.reject(normalizeError(error));
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(normalizeError(error));
  }
);
