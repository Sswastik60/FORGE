/**
 * Forge Progressive Overload Card
 * 
 * Displays AI-style suggestion for the next workout
 * based on previous performance.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';
import { Card } from '../../components/ui';

export const ProgressiveOverloadCard = ({ suggestion, style = {} }) => {
  if (!suggestion) {
    return (
      <Card variant="default" padding="md" style={[styles.container, style]}>
        <Text style={styles.noDataText}>Complete this exercise to get progressive overload suggestions.</Text>
      </Card>
    );
  }

  const strategyLabels = {
    increase_weight: 'Increase Weight',
    increase_reps: 'Increase Reps',
    push_reps: 'Push for More',
  };

  return (
    <Card variant="default" padding="md" style={[styles.container, style]}>
      <View style={styles.header}>
        <Text style={styles.badge}>{strategyLabels[suggestion.strategy]}</Text>
      </View>
      <Text style={styles.message}>{suggestion.message}</Text>
      <View style={styles.comparison}>
        <View style={styles.comparisonItem}>
          <Text style={styles.comparisonLabel}>Last</Text>
          <Text style={styles.comparisonValue}>
            {suggestion.previousWeight}kg × {suggestion.previousReps}
          </Text>
        </View>
        <Text style={styles.arrow}>→</Text>
        <View style={styles.comparisonItem}>
          <Text style={styles.comparisonLabel}>Target</Text>
          <Text style={[styles.comparisonValue, styles.targetValue]}>
            {suggestion.targetWeight}kg × {suggestion.targetReps}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 3,
    borderLeftColor: colors.brand.primary,
  },
  header: {
    marginBottom: spacing.sm,
  },
  badge: {
    ...typography.label.md,
    color: colors.brand.primary,
    backgroundColor: colors.brand.muted,
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  message: {
    ...typography.body.md,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  noDataText: {
    ...typography.body.md,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  comparison: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  comparisonItem: {
    alignItems: 'center',
    flex: 1,
  },
  comparisonLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginBottom: spacing.xs,
  },
  comparisonValue: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
  },
  targetValue: {
    color: colors.brand.primary,
  },
  arrow: {
    ...typography.heading.sm,
    color: colors.text.tertiary,
    marginHorizontal: spacing.lg,
  },
});
