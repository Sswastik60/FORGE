/**
 * Forge App Store
 * 
 * Global app state: theme, notifications, settings, UI state.
 * Non-persistent state that resets on app restart.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * App Store
 * 
 * State:
 * - theme: 'dark' | 'light' | 'system'
 * - unitSystem: 'metric' | 'imperial'
 * - restTimerDefault: Default rest duration in seconds
 * - notifications: Push notification settings
 * - isOnline: Network connectivity status
 * - isOnboardingComplete: Whether user completed onboarding
 * 
 * Actions:
 * - setTheme
 * - setUnitSystem
 * - setRestTimerDefault
 * - toggleNotification
 * - setOnlineStatus
 * - completeOnboarding
 */
export const useAppStore = create(
  persist(
    (set, get) => ({
      // State
      theme: 'dark',
      unitSystem: 'metric',
      restTimerDefault: 90,
      notifications: {
        workoutReminders: true,
        restTimer: true,
        weeklySummary: true,
        trainerMessages: true,
      },
      isOnline: true,
      isOnboardingComplete: false,
      lastSyncAt: null,

      // Actions
      setTheme: (theme) => {
        set({ theme });
      },

      setUnitSystem: (unitSystem) => {
        set({ unitSystem });
      },

      setRestTimerDefault: (seconds) => {
        set({ restTimerDefault: Math.max(10, Math.min(600, seconds)) });
      },

      toggleNotification: (key) => {
        set((state) => ({
          notifications: {
            ...state.notifications,
            [key]: !state.notifications[key],
          },
        }));
      },

      setOnlineStatus: (isOnline) => {
        set({ isOnline });
      },

      completeOnboarding: () => {
        set({ isOnboardingComplete: true });
      },

      setLastSyncAt: (timestamp) => {
        set({ lastSyncAt: timestamp });
      },
    }),
    {
      name: 'forge-app-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        theme: state.theme,
        unitSystem: state.unitSystem,
        restTimerDefault: state.restTimerDefault,
        notifications: state.notifications,
        isOnboardingComplete: state.isOnboardingComplete,
        lastSyncAt: state.lastSyncAt,
      }),
    }
  )
);

/**
 * App selectors
 */
export const selectTheme = (state) => state.theme;
export const selectUnitSystem = (state) => state.unitSystem;
export const selectRestTimerDefault = (state) => state.restTimerDefault;
export const selectNotifications = (state) => state.notifications;
export const selectIsOnline = (state) => state.isOnline;
export const selectIsOnboardingComplete = (state) => state.isOnboardingComplete;
