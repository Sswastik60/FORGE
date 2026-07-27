import { useCallback } from 'react';
import { useWorkoutStore } from '../stores';

/**
 * useProgressiveOverload Hook
 * 
 * Calculates volume, detects PRs, and suggests weights.
 * 
 * Volume = sets x reps x weight (per exercise)
 * PR Types: maxWeight, maxReps, maxVolume
 * 
 * Usage:
 * const { calculateVolume, detectPR, suggestWeight, getExerciseHistory, getVolumeTrend } = useProgressiveOverload();
 */
export const useProgressiveOverload = () => {
  const history = useWorkoutStore((state) => state.history);

  const calculateVolume = useCallback((sets) => {
    return sets.reduce((total, set) => {
      if (set.weight && set.reps && set.isCompleted) {
        return total + (set.weight * set.reps);
      }
      return total;
    }, 0);
  }, []);

  const getExerciseHistory = useCallback((exerciseId) => {
    const sessions = [];

    history.forEach((workout) => {
      workout.exercises.forEach((ex) => {
        if (ex.id === exerciseId) {
          const completedSets = ex.sets.filter((s) => s.isCompleted);
          if (completedSets.length > 0) {
            const volume = calculateVolume(completedSets);
            const bestSet = completedSets.reduce((best, set) => {
              const setVolume = (set.weight || 0) * (set.reps || 0);
              const bestVolume = (best.weight || 0) * (best.reps || 0);
              return setVolume > bestVolume ? set : best;
            }, completedSets[0]);

            sessions.push({
              date: workout.endedAt || workout.startedAt,
              workoutName: workout.name,
              sets: completedSets.length,
              volume,
              bestWeight: bestSet.weight,
              bestReps: bestSet.reps,
              allSets: completedSets,
            });
          }
        }
      });
    });

    return sessions.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [history, calculateVolume]);

  const detectPR = useCallback((exerciseId, currentSet, allSetsInExercise) => {
    const exerciseHistory = getExerciseHistory(exerciseId);

    if (exerciseHistory.length === 0) {
      return { isPR: true, type: 'first', previous: 0 };
    }

    const currentWeight = currentSet.weight || 0;
    const currentReps = currentSet.reps || 0;

    let maxWeight = 0;
    let maxReps = 0;
    let maxVolume = 0;

    exerciseHistory.forEach((session) => {
      session.allSets.forEach((set) => {
        const w = set.weight || 0;
        const r = set.reps || 0;
        const v = w * r;
        if (w > maxWeight) maxWeight = w;
        if (r > maxReps) maxReps = r;
        if (v > maxVolume) maxVolume = v;
      });
    });

    if (currentWeight > maxWeight) {
      return { isPR: true, type: 'weight', previous: maxWeight };
    }
    if (currentReps > maxReps && currentWeight >= maxWeight * 0.9) {
      return { isPR: true, type: 'reps', previous: maxReps };
    }

    const currentTotalVolume = calculateVolume(allSetsInExercise);
    const lastSessionVolume = exerciseHistory[0]?.volume || 0;
    if (currentTotalVolume > lastSessionVolume && allSetsInExercise.every(s => s.isCompleted)) {
      return { isPR: true, type: 'volume', previous: lastSessionVolume };
    }

    return { isPR: false, type: null, previous: null };
  }, [getExerciseHistory, calculateVolume]);

  const suggestWeight = useCallback((exerciseId) => {
    const exerciseHistory = getExerciseHistory(exerciseId);

    if (exerciseHistory.length === 0) {
      return null;
    }

    const lastSession = exerciseHistory[0];
    const targetReps = 8;
    const allSetsHitTarget = lastSession.allSets.every(
      (s) => (s.reps || 0) >= targetReps
    );

    if (allSetsHitTarget && lastSession.bestWeight) {
      const increment = lastSession.bestWeight >= 100 ? 5 : 2.5;
      return {
        weight: lastSession.bestWeight + increment,
        reps: targetReps,
        reason: 'All sets hit target reps - time to increase weight',
      };
    }

    return {
      weight: lastSession.bestWeight,
      reps: (lastSession.bestReps || 0) + 1,
      reason: 'Focus on increasing reps before adding weight',
    };
  }, [getExerciseHistory]);

  const getVolumeTrend = useCallback((exerciseId) => {
    const exerciseHistory = getExerciseHistory(exerciseId);

    if (exerciseHistory.length < 2) {
      return { direction: 'neutral', percentage: 0, change: 0 };
    }

    const current = exerciseHistory[0].volume;
    const previous = exerciseHistory[1].volume;
    const change = current - previous;
    const percentage = previous > 0 ? Math.round((change / previous) * 100) : 0;

    return {
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      percentage: Math.abs(percentage),
      change,
    };
  }, [getExerciseHistory]);

  return {
    calculateVolume,
    getExerciseHistory,
    detectPR,
    suggestWeight,
    getVolumeTrend,
  };
};
