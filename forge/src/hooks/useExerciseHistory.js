import { useMemo } from 'react';
import { useWorkoutStore } from '../stores';

/**
 * useExerciseHistory Hook
 * 
 * Provides formatted exercise history for display.
 * Returns last N sessions with key metrics.
 */
export const useExerciseHistory = (exerciseId, limit = 10) => {
  const history = useWorkoutStore((state) => state.history);

  const sessions = useMemo(() => {
    const result = [];

    history.forEach((workout) => {
      workout.exercises.forEach((ex) => {
        if (ex.id === exerciseId) {
          const completedSets = ex.sets.filter((s) => s.isCompleted);
          if (completedSets.length > 0) {
            const volume = completedSets.reduce(
              (sum, s) => sum + ((s.weight || 0) * (s.reps || 0)),
              0
            );
            const bestSet = completedSets.reduce((best, set) => {
              const sv = (set.weight || 0) * (set.reps || 0);
              const bv = (best.weight || 0) * (best.reps || 0);
              return sv > bv ? set : best;
            });

            result.push({
              id: workout.id,
              date: workout.endedAt || workout.startedAt,
              workoutName: workout.name,
              totalSets: completedSets.length,
              volume,
              bestWeight: bestSet.weight,
              bestReps: bestSet.reps,
              bestVolume: (bestSet.weight || 0) * (bestSet.reps || 0),
            });
          }
        }
      });
    });

    return result
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  }, [history, exerciseId, limit]);

  const stats = useMemo(() => {
    if (sessions.length === 0) return null;

    const maxWeight = Math.max(...sessions.map((s) => s.bestWeight || 0));
    const maxReps = Math.max(...sessions.map((s) => s.bestReps || 0));
    const maxVolume = Math.max(...sessions.map((s) => s.volume));
    const totalSessions = sessions.length;
    const totalVolume = sessions.reduce((sum, s) => sum + s.volume, 0);

    return {
      maxWeight,
      maxReps,
      maxVolume,
      totalSessions,
      totalVolume,
      averageVolume: Math.round(totalVolume / totalSessions),
    };
  }, [sessions]);

  return { sessions, stats };
};
