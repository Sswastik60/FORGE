/**
 * Forge Overload Suggestion
 * 
 * Shows a recommendation for progressive overload
 * based on the user's last performance.
 * 
 * Features:
 * - Suggests weight increase when target reps hit
 * - Suggests rep increase when weight is too heavy
 * - Color-coded by recommendation type
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

const OverloadSuggestion = ({ suggestion }) => {
  if (!suggestion) return null;

  const typeColors = {
    increase_weight: colors.status.success,
    increase_reps: colors.status.info,
    maintain: colors.status.warning,
  };

  const typeLabels = {
    increase_weight: 'Go Heavier',
    increase_reps: 'More Reps',
    maintain: 'Stay Here',
  };

  const color = typeColors[suggestion.type] || colors.text.tertiary;
  const label = typeLabels[suggestion.type] || 'Suggestion';

  return (
    <View style={[styles.container, { borderColor: color }]}>
      <View style={styles.header}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={[styles.label, { color }]}>{label}</Text>
      </View>
      <Text style={styles.reason}>{suggestion.reason}</Text>
      <View style={styles.values}>
        <View style={styles.valueBox}>
          <Text style={styles.valueLabel}>Last</Text>
          <Text style={styles.valueText}>
            {suggestion.type === 'increase_reps'
              ? `${suggestion.current} reps`
              : `${suggestion.current} lbs`}
          </Text>
        </View>
        <Text style={styles.arrow}>→</Text>
        <View style={styles.valueBox}>
          <Text style={styles.valueLabel}>Target</Text>
          <Text style={[styles.valueText, { color }]}>
            {suggestion.type === 'increase_reps'
              ? `${suggestion.suggested} reps`
              : `${suggestion.suggested} lbs`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border.default,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  label: {
    ...typography.label.md,
    fontWeight: '600',
  },
  reason: {
    ...typography.body.sm,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  values: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    alignItems: 'center',
    minWidth: 80,
  },
  valueLabel: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginBottom: spacing.xs,
  },
  valueText: {
    ...typography.numeric.sm,
    color: colors.text.primary,
  },
  arrow: {
    ...typography.heading.md,
    color: colors.text.tertiary,
    marginHorizontal: spacing.lg,
  },
});

export default OverloadSuggestion;
