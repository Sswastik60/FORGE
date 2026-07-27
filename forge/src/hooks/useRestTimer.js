import { useEffect, useRef, useCallback } from 'react';
import { useWorkoutStore } from '../stores';
import { useAppState } from './useAppState';

/**
 * useRestTimer Hook
 * 
 * Manages rest timer with background app support.
 * Uses timestamp-based calculation so timer stays accurate
 * even when app is in background.
 * 
 * Usage:
 * const { remaining, isRunning, start, stop, formatted, progress, isComplete } = useRestTimer();
 */
export const useRestTimer = () => {
  const { isActive } = useAppState();
  const restTimer = useWorkoutStore((state) => state.restTimer);
  const tickRestTimer = useWorkoutStore((state) => state.tickRestTimer);
  const stopRestTimer = useWorkoutStore((state) => state.stopRestTimer);
  const startRestTimer = useWorkoutStore((state) => state.startRestTimer);

  const intervalRef = useRef(null);
  const lastTickRef = useRef(Date.now());

  // Background-aware timer tick
  useEffect(() => {
    if (restTimer.isRunning) {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - lastTickRef.current) / 1000);

        // If app was in background, elapsed will be large
        // We tick multiple times to catch up
        for (let i = 0; i < Math.min(elapsed, 5); i++) {
          tickRestTimer();
        }
        lastTickRef.current = now;
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [restTimer.isRunning, tickRestTimer]);

  // Update lastTickRef when app comes to foreground
  useEffect(() => {
    if (isActive && restTimer.isRunning) {
      lastTickRef.current = Date.now();
      tickRestTimer();
    }
  }, [isActive, restTimer.isRunning, tickRestTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatted = formatTime(restTimer.remaining);
  const progress = restTimer.duration > 0 
    ? restTimer.remaining / restTimer.duration 
    : 0;

  const isComplete = restTimer.remaining === 0 && !restTimer.isRunning && restTimer.startTime !== null;

  return {
    remaining: restTimer.remaining,
    duration: restTimer.duration,
    isRunning: restTimer.isRunning,
    formatted,
    progress,
    start: startRestTimer,
    stop: stopRestTimer,
    isComplete,
  };
};
