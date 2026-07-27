/**
 * Forge Progress Bar
 * 
 * Visual progress indicator with label and percentage.
 * Used for goals, workout completion, nutrition tracking.
 * 
 * Features:
 * - Animated fill
 * - Color variants based on progress
 * - Label and percentage display
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';

export const ProgressBar = ({
  progress, // 0-1
  label,
  showPercentage = true,
  height = 8,
  color,
  style = {},
}) => {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const fillColor = color || (clampedProgress >= 1 ? colors.status.success : colors.brand.primary);
  const percentage = Math.round(clampedProgress * 100);

  return (
    <View style={[styles.container, style]}>
      {(label || showPercentage) && (
        <View style={styles.header}>
          {label && <Text style={styles.label}>{label}</Text>}
          {showPercentage && (
            <Text style={styles.percentage}>{percentage}%</Text>
          )}
        </View>
      )}
      <View style={[styles.track, { height }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${clampedProgress * 100}%`,
              backgroundColor: fillColor,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  percentage: {
    ...typography.label.md,
    color: colors.text.tertiary,
  },
  track: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.full,
  },
});
