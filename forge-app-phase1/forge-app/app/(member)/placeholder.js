import React from 'react';
import { Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { useTheme } from '@/theme';

// Throwaway — confirms the (member) tab navigator, its layout, and theming
// render correctly. Replaced by the real Dashboard in Phase 12.
export default function MemberPlaceholder() {
  const { colors, typography } = useTheme();
  return (
    <Screen>
      <Text style={[typography.h2, { color: colors.text.primary, marginTop: 24 }]}>
        Member area — placeholder
      </Text>
      <Text style={[typography.bodyMd, { color: colors.text.secondary, marginTop: 8 }]}>
        Real dashboard and feature screens land in their owning phases.
      </Text>
    </Screen>
  );
}
