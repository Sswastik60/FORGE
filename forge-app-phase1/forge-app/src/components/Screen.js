import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

/**
 * Every screen in the app renders inside this — it's what makes theme
 * switching apply consistently everywhere without each screen remembering
 * to read background tokens itself. Design Bible §11 (Screen Templates)
 * assumes this wrapper as the outermost layer.
 *
 * @param {boolean} scroll - wraps children in a ScrollView when true
 * @param {boolean} padded - applies spacing.md horizontal padding
 */
export function Screen({ children, scroll = false, padded = true, style }) {
  const { colors, spacing } = useTheme();

  const containerStyle = [
    styles.flex,
    { backgroundColor: colors.background.primary },
    padded && { paddingHorizontal: spacing.md },
    style,
  ];

  if (scroll) {
    return (
      <SafeAreaView style={[styles.flex, { backgroundColor: colors.background.primary }]} edges={['top']}>
        <ScrollView
          contentContainerStyle={containerStyle}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyle} edges={['top']}>
      <View style={styles.flex}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
