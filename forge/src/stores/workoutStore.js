/**
 * Forge Workout Store V2
 * 
 * Manages workout state with progress tracking integration.
 * Supports offline-first workout tracking with local persistence.
 * 
 * Features:
 * - Active workout session management
 * - Workout template creation and editing
 * - Workout history with search/filter
 * - Set/rep/weight tracking
 * - Rest timer state
 * - Progressive overload tracking
 * - Integration with progressStore for PRs
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Workout Store
 */
export const useWorkoutStore = create(
  persist(
    (set, get) => ({
      // State
      activeWorkout: null,
      templates: [],
      history: [],
      restTimer: {
        isRunning: false,
        startTime: null,
        duration: 90,
        remaining: 0,
        exerciseId: null,
      },
      isLoading: false,

      // Actions
      startWorkout: (workoutData) => {
        const workout = {
          id: `workout_${Date.now()}`,
          name: workoutData.name || 'Quick Workout',
          description: workoutData.description || '',
          startedAt: new Date().toISOString(),
          endedAt: null,
          duration: 0,
          exercises: workoutData.exercises || [],
          notes: '',
          isCompleted: false,
        };
        set({ activeWorkout: workout });
      },

      endWorkout: (notes = '') => {
        const { activeWorkout, history } = get();
        if (!activeWorkout) return null;

        const completedWorkout = {
          ...activeWorkout,
          endedAt: new Date().toISOString(),
          duration: Date.now() - new Date(activeWorkout.startedAt).getTime(),
          notes,
          isCompleted: true,
        };

        set({
          activeWorkout: null,
          history: [completedWorkout, ...history],
          restTimer: { isRunning: false, startTime: null, duration: 90, remaining: 0, exerciseId: null },
        });

        return completedWorkout;
      },

      cancelWorkout: () => {
        set({
          activeWorkout: null,
          restTimer: { isRunning: false, startTime: null, duration: 90, remaining: 0, exerciseId: null },
        });
      },

      addExercise: (exercise) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: [
                ...state.activeWorkout.exercises,
                {
                  ...exercise,
                  instanceId: `ex_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                  sets: [
                    {
                      id: `set_${Date.now()}`,
                      reps: null,
                      weight: null,
                      rpe: null,
                      isCompleted: false,
                      isWarmup: false,
                    },
                  ],
                  notes: '',
                },
              ],
            },
          };
        });
      },

      removeExercise: (instanceId) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: state.activeWorkout.exercises.filter(
                (ex) => ex.instanceId !== instanceId
              ),
            },
          };
        });
      },

      addSet: (instanceId, setData = {}) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: state.activeWorkout.exercises.map((ex) => {
                if (ex.instanceId !== instanceId) return ex;
                const lastSet = ex.sets[ex.sets.length - 1];
                return {
                  ...ex,
                  sets: [
                    ...ex.sets,
                    {
                      id: `set_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                      reps: setData.reps ?? lastSet?.reps ?? null,
                      weight: setData.weight ?? lastSet?.weight ?? null,
                      rpe: setData.rpe ?? lastSet?.rpe ?? null,
                      isCompleted: false,
                      isWarmup: setData.isWarmup ?? false,
                    },
                  ],
                };
              }),
            },
          };
        });
      },

      updateSet: (instanceId, setId, updates) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: state.activeWorkout.exercises.map((ex) => {
                if (ex.instanceId !== instanceId) return ex;
                return {
                  ...ex,
                  sets: ex.sets.map((set) =>
                    set.id === setId ? { ...set, ...updates } : set
                  ),
                };
              }),
            },
          };
        });
      },

      removeSet: (instanceId, setId) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: state.activeWorkout.exercises.map((ex) => {
                if (ex.instanceId !== instanceId) return ex;
                return {
                  ...ex,
                  sets: ex.sets.filter((set) => set.id !== setId),
                };
              }),
            },
          };
        });
      },

      updateExerciseNotes: (instanceId, notes) => {
        set((state) => {
          if (!state.activeWorkout) return state;
          return {
            activeWorkout: {
              ...state.activeWorkout,
              exercises: state.activeWorkout.exercises.map((ex) =>
                ex.instanceId === instanceId ? { ...ex, notes } : ex
              ),
            },
          };
        });
      },

      startRestTimer: (duration = 90, exerciseId = null) => {
        set({
          restTimer: {
            isRunning: true,
            startTime: Date.now(),
            duration,
            remaining: duration,
            exerciseId,
          },
        });
      },

      stopRestTimer: () => {
        set((state) => ({
          restTimer: {
            ...state.restTimer,
            isRunning: false,
            startTime: null,
            remaining: 0,
            exerciseId: null,
          },
        }));
      },

      tickRestTimer: () => {
        set((state) => {
          if (!state.restTimer.isRunning || !state.restTimer.startTime) return state;
          const elapsed = Math.floor((Date.now() - state.restTimer.startTime) / 1000);
          const remaining = Math.max(0, state.restTimer.duration - elapsed);
          return {
            restTimer: {
              ...state.restTimer,
              remaining,
              isRunning: remaining > 0,
            },
          };
        });
      },

      saveTemplate: (templateData) => {
        set((state) => ({
          templates: [
            {
              id: `template_${Date.now()}`,
              ...templateData,
              createdAt: new Date().toISOString(),
            },
            ...state.templates,
          ],
        }));
      },

      deleteTemplate: (templateId) => {
        set((state) => ({
          templates: state.templates.filter((t) => t.id !== templateId),
        }));
      },

      duplicateTemplate: (templateId) => {
        set((state) => {
          const template = state.templates.find((t) => t.id === templateId);
          if (!template) return state;
          return {
            templates: [
              {
                ...template,
                id: `template_${Date.now()}`,
                name: `${template.name} (Copy)`,
                createdAt: new Date().toISOString(),
              },
              ...state.templates,
            ],
          };
        });
      },

      setLoading: (isLoading) => {
        set({ isLoading });
      },
    }),
    {
      name: 'forge-workout-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        templates: state.templates,
        history: state.history,
        activeWorkout: state.activeWorkout,
      }),
    }
  )
);

/**
 * Workout selectors
 */
export const selectActiveWorkout = (state) => state.activeWorkout;
export const selectTemplates = (state) => state.templates;
export const selectHistory = (state) => state.history;
export const selectRestTimer = (state) => state.restTimer;
export const selectHasActiveWorkout = (state) => !!state.activeWorkout;
