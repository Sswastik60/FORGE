import React from 'react';
import { ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';

import { Screen } from '@/components/Screen';
import { useTheme } from '@/theme';
import { useAuthStore } from '@/stores/authStore';

/**
 * Splash / auth-check redirect. Waits for the authStore to finish
 * rehydrating from MMKV before deciding where to send the user — deciding
 * too early would flash the login screen for an already-authenticated user.
 *
 * The redirect targets below are placeholder routes. Phase 6 replaces
 * `(auth)/placeholder` with the real login flow, and the member/trainer
 * targets become real tab roots once those phases land.
 */
export default function Index() {
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const { colors } = useTheme();

  if (!isHydrated) {
    return (
      <Screen>
        <ActivityIndicator
          style={{ flex: 1 }}
          size="large"
          color={colors.action.primary}
        />
      </Screen>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/placeholder" />;
  }

  // Role-based landing — real role check lands with the Trainer Module phase.
  return (
    <Redirect href={user?.role === 'TRAINER' ? '/(trainer)/placeholder' : '/(member)/placeholder'} />
  );
}
