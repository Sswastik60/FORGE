/**
 * Forge Storage Keys
 * 
 * All local storage keys centralized for consistency.
 * Prevents key collisions and makes refactoring easy.
 */

export const STORAGE_KEYS = {
  // Auth
  AUTH_TOKEN: 'forge_auth_token',
  REFRESH_TOKEN: 'forge_refresh_token',
  USER_DATA: 'forge_user_data',

  // App State
  ONBOARDING_COMPLETE: 'forge_onboarding_complete',
  THEME_MODE: 'forge_theme_mode',
  LAST_SYNC: 'forge_last_sync',

  // Workout Data
  ACTIVE_WORKOUT: 'forge_active_workout',
  WORKOUT_HISTORY: 'forge_workout_history',
  WORKOUT_TEMPLATES: 'forge_workout_templates',
  FAVORITE_EXERCISES: 'forge_favorite_exercises',

  // Nutrition
  NUTRITION_LOGS: 'forge_nutrition_logs',
  DAILY_GOALS: 'forge_daily_goals',

  // Progress
  BODY_WEIGHT_LOGS: 'forge_body_weight_logs',
  PERSONAL_RECORDS: 'forge_personal_records',

  // Settings
  NOTIFICATION_SETTINGS: 'forge_notification_settings',
  UNIT_SYSTEM: 'forge_unit_system',
  REST_TIMER_DEFAULT: 'forge_rest_timer_default',
};

export const MMKV_KEYS = {
  ...STORAGE_KEYS,
};
