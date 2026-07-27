/**
 * Forge Progress Store
 * 
 * Tracks personal records, volume trends, workout streaks,
 * and exercise-specific history for progressive overload.
 * 
 * Features:
 * - Personal records per exercise (weight, reps, volume)
 * - Weekly volume tracking
 * - Current streak calculation
 * - Exercise performance history
 * - Progressive overload suggestions
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Calculate one-rep max using Epley formula
 * @param {number} weight - Weight lifted
 * @param {number} reps - Reps performed
 */
const calculateORM = (weight, reps) => {
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
};

/**
 * Calculate total volume for a set of sets
 */
const calculateVolume = (sets) => {
  return sets.reduce((total, set) => {
    if (set.weight && set.reps && set.isCompleted) {
      return total + (set.weight * set.reps);
    }
    return total;
  }, 0);
};

export const useProgressStore = create(
  persist(
    (set, get) => ({
      // === State ===
      personalRecords: {},
      // { exerciseId: { weight: { value, date, workoutId }, reps: { value, date, workoutId }, volume: { value, date, workoutId }, orm: { value, date, workoutId } } }

      exerciseHistory: {},
      // { exerciseId: [ { workoutId, date, name, sets: [{ weight, reps, rpe, isCompleted }] } ] }

      volumeLogs: [],
      // [ { date, totalVolume, workoutCount, duration } ]

      streakData: {
        currentStreak: 0,
        longestStreak: 0,
        lastWorkoutDate: null,
      },

      // === Actions ===

      /**
       * Record a completed workout's data
       * Updates PRs, exercise history, volume logs, and streaks
       */
      recordWorkout: (workout) => {
        const { personalRecords, exerciseHistory, volumeLogs, streakData } = get();
        const newPRs = { ...personalRecords };
        const newHistory = { ...exerciseHistory };
        let totalVolume = 0;

        workout.exercises.forEach((exercise) => {
          const exVolume = calculateVolume(exercise.sets);
          totalVolume += exVolume;

          // Update exercise history
          if (!newHistory[exercise.id]) {
            newHistory[exercise.id] = [];
          }
          newHistory[exercise.id].unshift({
            workoutId: workout.id,
            date: workout.endedAt,
            name: workout.name,
            sets: exercise.sets.filter((s) => s.isCompleted).map((s) => ({
              weight: s.weight,
              reps: s.reps,
              rpe: s.rpe,
            })),
          });

          // Check for PRs
          if (!newPRs[exercise.id]) {
            newPRs[exercise.id] = {};
          }

          exercise.sets.forEach((set) => {
            if (!set.isCompleted || !set.weight || !set.reps) return;

            // Weight PR
            if (!newPRs[exercise.id].weight || set.weight > newPRs[exercise.id].weight.value) {
              newPRs[exercise.id].weight = {
                value: set.weight,
                date: workout.endedAt,
                workoutId: workout.id,
                reps: set.reps,
              };
            }

            // Reps PR (at same weight)
            const sameWeightSets = exercise.sets.filter(
              (s) => s.weight === set.weight && s.isCompleted
            );
            const maxReps = Math.max(...sameWeightSets.map((s) => s.reps || 0));
            if (!newPRs[exercise.id].reps || maxReps > newPRs[exercise.id].reps.value) {
              newPRs[exercise.id].reps = {
                value: maxReps,
                date: workout.endedAt,
                workoutId: workout.id,
                weight: set.weight,
              };
            }

            // Volume PR for this exercise
            if (!newPRs[exercise.id].volume || exVolume > newPRs[exercise.id].volume.value) {
              newPRs[exercise.id].volume = {
                value: exVolume,
                date: workout.endedAt,
                workoutId: workout.id,
              };
            }

            // 1RM PR
            const orm = calculateORM(set.weight, set.reps);
            if (!newPRs[exercise.id].orm || orm > newPRs[exercise.id].orm.value) {
              newPRs[exercise.id].orm = {
                value: Math.round(orm * 10) / 10,
                date: workout.endedAt,
                workoutId: workout.id,
                weight: set.weight,
                reps: set.reps,
              };
            }
          });
        });

        // Update volume logs
        const workoutDate = new Date(workout.endedAt).toISOString().split('T')[0];
        const existingLogIndex = volumeLogs.findIndex((log) => log.date === workoutDate);
        let newVolumeLogs = [...volumeLogs];

        if (existingLogIndex >= 0) {
          newVolumeLogs[existingLogIndex] = {
            ...newVolumeLogs[existingLogIndex],
            totalVolume: newVolumeLogs[existingLogIndex].totalVolume + totalVolume,
            workoutCount: newVolumeLogs[existingLogIndex].workoutCount + 1,
          };
        } else {
          newVolumeLogs.unshift({
            date: workoutDate,
            totalVolume,
            workoutCount: 1,
            duration: workout.duration,
          });
        }

        // Update streak
        const today = new Date().toISOString().split('T')[0];
        const lastDate = streakData.lastWorkoutDate;
        let newStreak = { ...streakData };

        if (lastDate) {
          const last = new Date(lastDate);
          const todayDate = new Date(today);
          const diffDays = Math.floor((todayDate - last) / (1000 * 60 * 60 * 24));

          if (diffDays === 1) {
            newStreak.currentStreak += 1;
            if (newStreak.currentStreak > newStreak.longestStreak) {
              newStreak.longestStreak = newStreak.currentStreak;
            }
          } else if (diffDays === 0) {
            // Same day, streak unchanged
          } else {
            newStreak.currentStreak = 1;
          }
        } else {
          newStreak.currentStreak = 1;
          newStreak.longestStreak = 1;
        }
        newStreak.lastWorkoutDate = today;

        set({
          personalRecords: newPRs,
          exerciseHistory: newHistory,
          volumeLogs: newVolumeLogs,
          streakData: newStreak,
        });

        return { newPRs, totalVolume };
      },

      /**
       * Get PR for a specific exercise
       */
      getExercisePRs: (exerciseId) => {
        return get().personalRecords[exerciseId] || null;
      },

      /**
       * Get exercise history
       */
      getExerciseHistory: (exerciseId, limit = 10) => {
        const history = get().exerciseHistory[exerciseId] || [];
        return history.slice(0, limit);
      },

      /**
       * Get last performance for an exercise
       */
      getLastPerformance: (exerciseId) => {
        const history = get().exerciseHistory[exerciseId] || [];
        return history[0] || null;
      },

      /**
       * Get progressive overload suggestion
       * Returns suggested weight based on last performance
       */
      getOverloadSuggestion: (exerciseId) => {
        const lastPerf = get().getLastPerformance(exerciseId);
        if (!lastPerf || !lastPerf.sets.length) return null;

        const lastSet = lastPerf.sets[lastPerf.sets.length - 1];
        if (!lastSet.weight || !lastSet.reps) return null;

        // If hit target reps (8-12), suggest weight increase
        if (lastSet.reps >= 10) {
          const increment = lastSet.weight >= 100 ? 5 : 2.5;
          return {
            type: 'increase_weight',
            current: lastSet.weight,
            suggested: lastSet.weight + increment,
            reason: `You hit ${lastSet.reps} reps last time. Time to go heavier!`,
          };
        }

        // If low reps, suggest same weight, more reps
        if (lastSet.reps < 6) {
          return {
            type: 'increase_reps',
            current: lastSet.reps,
            suggested: lastSet.reps + 2,
            reason: `Focus on reps at ${lastSet.weight} lbs before increasing weight.`,
          };
        }

        return {
          type: 'maintain',
          current: lastSet.weight,
          suggested: lastSet.weight,
          reason: `Stay at ${lastSet.weight} lbs and aim for more reps.`,
        };
      },

      /**
       * Get weekly volume data for charts
       */
      getWeeklyVolume: (weeks = 4) => {
        const logs = get().volumeLogs;
        const result = [];
        const now = new Date();

        for (let i = weeks - 1; i >= 0; i--) {
          const weekStart = new Date(now);
          weekStart.setDate(weekStart.getDate() - (i * 7));
          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekEnd.getDate() + 6);

          const weekLogs = logs.filter((log) => {
            const logDate = new Date(log.date);
            return logDate >= weekStart && logDate <= weekEnd;
          });

          const totalVolume = weekLogs.reduce((sum, log) => sum + log.totalVolume, 0);
          const workoutCount = weekLogs.reduce((sum, log) => sum + log.workoutCount, 0);

          result.push({
            week: `Week ${weeks - i}`,
            volume: totalVolume,
            workouts: workoutCount,
          });
        }

        return result;
      },

      /**
       * Get streak info
       */
      getStreakInfo: () => {
        return get().streakData;
      },

      /**
       * Reset all progress data
       */
      resetProgress: () => {
        set({
          personalRecords: {},
          exerciseHistory: {},
          volumeLogs: [],
          streakData: {
            currentStreak: 0,
            longestStreak: 0,
            lastWorkoutDate: null,
          },
        });
      },
    }),
    {
      name: 'forge-progress-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

/**
 * Progress selectors
 */
export const selectPersonalRecords = (state) => state.personalRecords;
export const selectExerciseHistory = (state) => state.exerciseHistory;
export const selectVolumeLogs = (state) => state.volumeLogs;
export const selectStreakData = (state) => state.streakData;
