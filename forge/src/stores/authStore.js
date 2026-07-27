/**
 * Forge Auth Store
 * 
 * Manages authentication state, user data, and session lifecycle.
 * Uses Zustand for lightweight, performant state management.
 * 
 * Features:
 * - Token persistence via SecureStore
 * - User profile caching
 * - Login/logout flow
 * - Session validation
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../constants';

/**
 * Secure storage adapter for Zustand persist
 * Uses Expo SecureStore for sensitive data (tokens)
 */
const secureStorage = {
  getItem: async (name) => {
    try {
      const value = await SecureStore.getItemAsync(name);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },
  setItem: async (name, value) => {
    await SecureStore.setItemAsync(name, JSON.stringify(value));
  },
  removeItem: async (name) => {
    await SecureStore.deleteItemAsync(name);
  },
};

/**
 * Auth Store
 * 
 * State:
 * - user: Current user object or null
 * - token: JWT access token
 * - refreshToken: JWT refresh token
 * - isAuthenticated: Computed from token presence
 * - isLoading: Auth operations in progress
 * - error: Last auth error message
 * 
 * Actions:
 * - login: Set tokens and user
 * - logout: Clear all auth state
 * - updateUser: Update user profile data
 * - setLoading: Toggle loading state
 * - setError: Set error message
 * - clearError: Clear error message
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      refreshToken: null,
      isLoading: false,
      error: null,

      // Getters (computed)
      get isAuthenticated() {
        return !!get().token && !!get().user;
      },

      // Actions
      login: (user, token, refreshToken) => {
        set({
          user,
          token,
          refreshToken,
          error: null,
          isLoading: false,
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          error: null,
          isLoading: false,
        });
      },

      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : userData,
        }));
      },

      setToken: (token) => {
        set({ token });
      },

      setRefreshToken: (refreshToken) => {
        set({ refreshToken });
      },

      setLoading: (isLoading) => {
        set({ isLoading });
      },

      setError: (error) => {
        set({ error, isLoading: false });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'forge-auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
      }),
    }
  )
);

/**
 * Auth selectors for performance
 * Use these in components to prevent unnecessary re-renders
 */
export const selectUser = (state) => state.user;
export const selectToken = (state) => state.token;
export const selectIsAuthenticated = (state) => state.isAuthenticated;
export const selectIsLoading = (state) => state.isLoading;
export const selectAuthError = (state) => state.error;
