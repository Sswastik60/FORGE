import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Dumbbell, Apple, TrendingUp, User } from 'lucide-react-native';

import { useTheme } from '@/theme';

// Tab bar shell only — icons/labels per the Design Bible nav pattern
// (§10): active state = icon fill weight increase + small dot indicator,
// not a filled pill background. Real tab screens (Home, Workouts,
// Nutrition, Progress, Profile) replace `placeholder` module by module.
export default function MemberLayout() {
  const { colors, typography } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.action.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        tabBarStyle: {
          backgroundColor: colors.background.primary,
          borderTopColor: colors.border.default,
        },
        tabBarLabelStyle: { ...typography.caption, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="placeholder"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

// NOTE: additional Tabs.Screen entries (Workouts/Dumbbell, Nutrition/Apple,
// Progress/TrendingUp, Profile/User) are added as each owning phase lands —
// listed here as the icon set this layout is designed around.
