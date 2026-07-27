/**
 * Forge PR Store
 * 
 * Manages personal records with celebration tracking.
 * Separate from workoutStore for clean separation of concerns.
 * 
 * PR Types:
 * - weight: Heaviest single lift
 * - reps: Most reps at a given weight
 * - volume: Highest total volume in a session
 * - first: First time performing exercise
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const usePRStore = create(
  persist(
    (set, get) => ({
      // State: { exerciseId: { weight: {...}, reps: {...}, volume: {...} } }
      records: {},

      // Recent PRs for celebration feed
      recentPRs: [],

      // Actions
      addPR: (exerciseId, type, value, previousValue, date) => {
        const pr = {
          id: `pr_${Date.now()}`,
          exerciseId,
          type,
          value,
          previousValue,
          date: date || new Date().toISOString(),
        };

        set((state) => ({
          records: {
            ...state.records,
            [exerciseId]: {
              ...state.records[exerciseId],
              [type]: pr,
            },
          },
          recentPRs: [pr, ...state.recentPRs].slice(0, 50),
        }));

        return pr;
      },

      getPR: (exerciseId, type) => {
        return get().records[exerciseId]?.[type] || null;
      },

      getAllPRsForExercise: (exerciseId) => {
        return get().records[exerciseId] || {};
      },

      getRecentPRs: (limit = 10) => {
        return get().recentPRs.slice(0, limit);
      },

      clearRecentPRs: () => {
        set({ recentPRs: [] });
      },

      // Check if a value would be a PR
      wouldBePR: (exerciseId, type, value) => {
        const currentPR = get().records[exerciseId]?.[type];
        if (!currentPR) return true;
        return value > currentPR.value;
      },
    }),
    {
      name: 'forge-pr-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
