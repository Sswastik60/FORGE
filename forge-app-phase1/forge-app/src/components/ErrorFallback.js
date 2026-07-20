import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { TriangleAlert } from 'lucide-react-native';

import { useTheme } from '@/theme';

/**
 * Design Bible §11.5 — Error State template: centered icon (error tint),
 * short human-language headline, supporting text, retry action.
 * Used both as the root ErrorBoundary's fallback and, later, by individual
 * screens for query-level errors.
 */
export function ErrorFallback({
  title = 'Something went wrong',
  message = "We couldn't load this. Please try again.",
  onRetry,
}) {
  const { colors, typography, spacing } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background.primary, padding: spacing.lg }]}>
      <TriangleAlert size={48} color={colors.feedback.error} style={{ marginBottom: spacing.md }} />
      <Text style={[typography.h3, { color: colors.text.primary, marginBottom: spacing.xs }]}>
        {title}
      </Text>
      <Text
        style={[
          typography.bodyMd,
          { color: colors.text.secondary, textAlign: 'center', marginBottom: spacing.lg },
        ]}
      >
        {message}
      </Text>
      {onRetry && (
        <Pressable
          onPress={onRetry}
          style={[
            styles.button,
            { backgroundColor: colors.action.primary, borderRadius: 12, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
          ]}
        >
          <Text style={[typography.bodyMd, { color: colors.text.onEmber, fontWeight: '600' }]}>
            Try Again
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  button: { alignItems: 'center', justifyContent: 'center' },
});
