/**
 * Forge Navigation Constants
 * 
 * Centralized route definitions for type safety and consistency.
 * All navigation paths are defined here to prevent magic strings.
 */

export const ROUTES = {
  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',

  // Main Tabs
  DASHBOARD: '/dashboard',
  WORKOUTS: '/workouts',
  EXERCISES: '/exercises',
  NUTRITION: '/nutrition',
  PROFILE: '/profile',

  // Workout Flow
  WORKOUT_BUILDER: '/workout/builder',
  WORKOUT_TRACKER: '/workout/tracker',
  WORKOUT_HISTORY: '/workout/history',
  WORKOUT_DETAIL: '/workout/detail',

  // Exercise Flow
  EXERCISE_DETAIL: '/exercise/detail',
  EXERCISE_LIBRARY: '/exercise/library',

  // Nutrition
  NUTRITION_LOG: '/nutrition/log',
  NUTRITION_DASHBOARD: '/nutrition/dashboard',

  // Profile
  SETTINGS: '/profile/settings',
  PROGRESS: '/profile/progress',
  ACCOUNT: '/profile/account',
};

export const TAB_ROUTES = [
  { name: 'dashboard', label: 'Home', icon: 'Home' },
  { name: 'workouts', label: 'Workouts', icon: 'Dumbbell' },
  { name: 'exercises', label: 'Exercises', icon: 'BookOpen' },
  { name: 'nutrition', label: 'Nutrition', icon: 'Apple' },
  { name: 'profile', label: 'Profile', icon: 'User' },
];
