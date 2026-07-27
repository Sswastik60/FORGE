/**
 * Forge API Constants
 * 
 * API configuration, endpoints, and response codes.
 */

export const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'http://localhost:3000/api/v1'
    : 'https://api.forge.app/api/v1',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH_TOKEN: '/auth/refresh',
  LOGOUT: '/auth/logout',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',

  // User
  USER_PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  UPDATE_PASSWORD: '/users/password',

  // Workouts
  WORKOUTS: '/workouts',
  WORKOUT_DETAIL: (id) => `/workouts/${id}`,
  WORKOUT_LOGS: '/workouts/logs',
  WORKOUT_LOG_DETAIL: (id) => `/workouts/logs/${id}`,
  WORKOUT_TEMPLATES: '/workouts/templates',

  // Exercises
  EXERCISES: '/exercises',
  EXERCISE_DETAIL: (id) => `/exercises/${id}`,
  EXERCISE_PROGRESS: (id) => `/exercises/${id}/progress`,

  // Nutrition
  NUTRITION_LOGS: '/nutrition/logs',
  NUTRITION_DAILY: '/nutrition/daily',
  FOOD_SEARCH: '/nutrition/foods/search',
  FOOD_DETAIL: (id) => `/nutrition/foods/${id}`,

  // Progress
  BODY_WEIGHT: '/progress/body-weight',
  PERSONAL_RECORDS: '/progress/personal-records',
  PROGRESS_CHARTS: '/progress/charts',

  // Trainer
  CLIENTS: '/trainer/clients',
  CLIENT_DETAIL: (id) => `/trainer/clients/${id}`,
  CLIENT_WORKOUTS: (id) => `/trainer/clients/${id}/workouts`,
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  SERVER_ERROR: 500,
};
