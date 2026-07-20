import React from 'react';
import { Stack } from 'expo-router';

// Auth flow is a plain stack — no tab bar. Real screens (Login, Register,
// Forgot Password) replace `placeholder` in Phase 6.
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="placeholder" />
    </Stack>
  );
}
