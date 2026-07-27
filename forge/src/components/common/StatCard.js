/**
 * Forge Stat Card
 * 
 * Displays a single metric with label, value, and trend indicator.
 * Used on dashboard and progress screens.
 * 
 * Features:
 * - Trend indicator (up/down/neutral)
 * - Unit display
 * - Compact or expanded layout
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';
import { Card } from '../../components/ui';

export const StatCard = ({
  label,
  value,
  unit = '',
  trend = null, // 'up' | 'down' | null
  trendValue = null,
  icon: Icon,
  style = {},
}) => {
  const trendColor = trend === 'up' ? colors.status.success : trend === 'down' ? colors.status.error : colors.text.tertiary;
  const trendSymbol = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '—';

  return (
    <Card variant="default" padding="md" style={[styles.card, style]}>
      <View style={styles.header}>
        {Icon && <Icon size={20} color={colors.brand.primary} style={styles.icon} />}
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.value}>
          {value}
          {unit && <Text style={styles.unit}> {unit}</Text>}
        </Text>
      </View>
      {trend && trendValue && (
        <View style={styles.trendRow}>
          <Text style={[styles.trendText, { color: trendColor }]}>
            {trendSymbol} {trendValue}
          </Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    minWidth: 140,
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    ...typography.label.md,
    color: colors.text.tertiary,
  },
  valueRow: {
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.numeric.md,
    color: colors.text.primary,
  },
  unit: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    fontWeight: '400',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    ...typography.label.sm,
    fontWeight: '500',
  },
});
