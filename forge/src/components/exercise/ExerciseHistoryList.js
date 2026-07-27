/**
 * Forge Exercise History List
 * 
 * Shows all past workout sessions for a specific exercise.
 * Used in exercise detail screen.
 * 
 * Features:
 * - Chronological list of sessions
 * - Volume per session
 * - Best set per session
 * - Date grouping
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';
import { Card, Badge } from '../ui';

const ExerciseHistoryList = ({ history }) => {
  if (!history || history.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No history for this exercise yet</Text>
        <Text style={styles.emptySubtext}>Complete a workout to see your progress</Text>
      </View>
    );
  }

  const renderItem = ({ item, index }) => {
    const date = new Date(item.date);
    const dateStr = date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const bestSet = item.sets.reduce((best, set) => {
      if (!set.weight || !set.reps) return best;
      const volume = set.weight * set.reps;
      const bestVolume = best.weight && best.reps ? best.weight * best.reps : 0;
      return volume > bestVolume ? set : best;
    }, {});

    const totalVolume = item.sets.reduce((sum, set) => {
      if (set.weight && set.reps) return sum + (set.weight * set.reps);
      return sum;
    }, 0);

    return (
      <Card variant="default" padding="md" style={styles.sessionCard}>
        <View style={styles.sessionHeader}>
          <View>
            <Text style={styles.dateText}>{dateStr}</Text>
            <Text style={styles.workoutName}>{item.name}</Text>
          </View>
          <Badge variant="default">{item.sets.length} sets</Badge>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {bestSet.weight || '-'} x {bestSet.reps || '-'}
            </Text>
            <Text style={styles.statLabel}>Best Set</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {totalVolume > 0 ? totalVolume.toLocaleString() : '-'}
            </Text>
            <Text style={styles.statLabel}>Volume</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {bestSet.rpe || '-'}
            </Text>
            <Text style={styles.statLabel}>RPE</Text>
          </View>
        </View>

        <View style={styles.setsPreview}>
          {item.sets.slice(0, 4).map((set, i) => (
            <View key={i} style={styles.setChip}>
              <Text style={styles.setChipText}>
                {set.weight || '-'}x{set.reps || '-'}
              </Text>
            </View>
          ))}
          {item.sets.length > 4 && (
            <Text style={styles.moreSets}>+{item.sets.length - 4} more</Text>
          )}
        </View>
      </Card>
    );
  };

  return (
    <FlatList
      data={history}
      keyExtractor={(item, index) => `${item.workoutId}_${index}`}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: spacing['3xl'],
  },
  sessionCard: {
    marginBottom: spacing.sm,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  dateText: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  workoutName: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border.default,
  },
  statValue: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
  },
  statLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  setsPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  setChip: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  setChipText: {
    ...typography.label.sm,
    color: colors.text.secondary,
  },
  moreSets: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    alignSelf: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
  },
  emptyText: {
    ...typography.heading.sm,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
});

export default ExerciseHistoryList;
