import React from 'react';
import { Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { useTheme } from '@/theme';

// Throwaway — proves the (auth) route group, its layout, and theming render
// correctly end-to-end. Deleted once Phase 6 adds the real Login screen.
export default function AuthPlaceholder() {
  const { colors, typography } = useTheme();
  return (
    <Screen>
      <Text style={[typography.h2, { color: colors.text.primary, marginTop: 40 }]}>
        Auth area — placeholder
      </Text>
      <Text style={[typography.bodyMd, { color: colors.text.secondary, marginTop: 8 }]}>
        Real login/register screens land in Phase 6.
      </Text>
    </Screen>
  );
}
