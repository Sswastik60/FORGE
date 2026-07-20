import React from 'react';
import { Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { useTheme } from '@/theme';

// Throwaway — confirms the (trainer) tab navigator, its layout, and theming
// render correctly. Replaced by the real Trainer Dashboard in Phase 17.
export default function TrainerPlaceholder() {
  const { colors, typography } = useTheme();
  return (
    <Screen>
      <Text style={[typography.h2, { color: colors.text.primary, marginTop: 24 }]}>
        Trainer area — placeholder
      </Text>
      <Text style={[typography.bodyMd, { color: colors.text.secondary, marginTop: 8 }]}>
        Real trainer screens land in Phases 17–19.
      </Text>
    </Screen>
  );
}
