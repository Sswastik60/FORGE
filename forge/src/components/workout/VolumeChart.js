/**
 * Forge Volume Chart Component
 * 
 * Simple bar chart showing volume trends over weeks.
 * Used on exercise detail and progress screens.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

export const VolumeChart = ({ data = [], style = {} }) => {
  if (data.length === 0) return null;

  const maxVolume = Math.max(...data.map((d) => d.volume), 1);
  const barWidth = Math.max(24, 280 / data.length - 8);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Volume Trend (4 Weeks)</Text>
      <View style={styles.chart}>
        {data.map((item, index) => {
          const height = (item.volume / maxVolume) * 120;
          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max(height, 4),
                      width: barWidth,
                      backgroundColor:
                        index === data.length - 1
                          ? colors.brand.primary
                          : colors.background.elevated,
                    },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{item.week}</Text>
              <Text style={styles.barValue}>{item.volume > 0 ? `${(item.volume / 1000).toFixed(1)}k` : '-'}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    borderRadius: radius.xl,
    padding: spacing.lg,
  },
  title: {
    ...typography.heading.xs,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 160,
  },
  barContainer: {
    alignItems: 'center',
  },
  barWrapper: {
    height: 120,
    justifyContent: 'flex-end',
  },
  bar: {
    borderRadius: radius.sm,
    minHeight: 4,
  },
  barLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: spacing.sm,
  },
  barValue: {
    ...typography.label.sm,
    color: colors.text.secondary,
    marginTop: 2,
  },
});
