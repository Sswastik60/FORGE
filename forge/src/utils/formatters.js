/**
 * Forge Formatters
 * 
 * Utility functions for formatting workout data, dates, and numbers.
 */

export const formatWeight = (weight, unit = 'kg') => {
  if (weight === null || weight === undefined) return '-';
  return `${weight} ${unit}`;
};

export const formatReps = (reps) => {
  if (reps === null || reps === undefined) return '-';
  return `${reps}`;
};

export const formatDuration = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};
