import React from 'react';
import { Tabs } from 'expo-router';
import { LayoutDashboard, Users, ClipboardList, User } from 'lucide-react-native';

import { useTheme } from '@/theme';

// Mirrors the member tab bar's visual rules, different icon set for the
// trainer role. Real screens land with Phases 17–19 (Trainer Module).
export default function TrainerLayout() {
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
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

// NOTE: additional Tabs.Screen entries (Clients/Users, Templates/
// ClipboardList, Profile/User) are added as each owning phase lands.
