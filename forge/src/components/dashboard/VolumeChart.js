/**
 * Forge Volume Chart
 * 
 * Simple bar chart showing weekly training volume.
 * Built with React Native View components (no external chart lib).
 * 
 * Features:
 * - 4-week volume comparison
 * - Workout count per week
 * - Color-coded bars
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

const VolumeChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No volume data yet</Text>
      </View>
    );
  }

  const maxVolume = Math.max(...data.map((d) => d.volume), 1);
  const barMaxHeight = 120;

  return (
    <View style={styles.container}>
      <View style={styles.chartArea}>
        {data.map((item, index) => {
          const height = item.volume > 0 
            ? (item.volume / maxVolume) * barMaxHeight 
            : 4;
          const isCurrentWeek = index === data.length - 1;

          return (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      height,
                      backgroundColor: isCurrentWeek 
                        ? colors.brand.primary 
                        : colors.background.elevated,
                    },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{item.week}</Text>
              <Text style={styles.barValue}>
                {item.volume > 0 ? `${(item.volume / 1000).toFixed(1)}k` : '-'}
              </Text>
              <Text style={styles.workoutCount}>
                {item.workouts} workout{item.workouts !== 1 ? 's' : ''}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
  },
  chartArea: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    paddingBottom: spacing.md,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    height: 120,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: 40,
  },
  bar: {
    width: 32,
    borderRadius: radius.sm,
    minHeight: 4,
  },
  barLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: spacing.sm,
  },
  barValue: {
    ...typography.label.md,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  workoutCount: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginTop: 2,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyText: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
});

export default VolumeChart;
