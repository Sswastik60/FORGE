import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { ScreenWrapper, Header } from '../../components/common';
import { Card, Badge } from '../../components/ui';
import { VolumeChart, ProgressiveOverloadCard, PRBadge } from '../../components/workout';
import { getExerciseById } from '../../constants';
import { useWorkoutStore } from '../../stores';

export default function ExerciseHistoryScreen() {
  const { id } = useLocalSearchParams();
  const exercise = getExerciseById(id);

  const getExerciseHistory = useWorkoutStore((state) => state.getExerciseHistory);
  const getPersonalRecord = useWorkoutStore((state) => state.getPersonalRecord);
  const getProgressiveOverloadSuggestion = useWorkoutStore((state) => state.getProgressiveOverloadSuggestion);
  const getVolumeTrend = useWorkoutStore((state) => state.getVolumeTrend);

  if (!exercise) {
    return (
      <ScreenWrapper>
        <Text style={styles.errorText}>Exercise not found</Text>
      </ScreenWrapper>
    );
  }

  const history = getExerciseHistory(exercise.id);
  const pr = getPersonalRecord(exercise.id);
  const suggestion = getProgressiveOverloadSuggestion(exercise.id);
  const volumeTrend = getVolumeTrend(exercise.id, 4);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const renderHistoryItem = ({ item, index }) => {
    const bestSet = item.bestSet;
    const isPR = pr && new Date(item.date).getTime() === new Date(pr.date).getTime();

    return (
      <Card variant="default" padding="md" style={[styles.historyCard, isPR && styles.prCard]}>
        <View style={styles.historyHeader}>
          <Text style={styles.historyDate}>{formatDate(item.date)}</Text>
          {isPR && <Badge variant="brand">PR</Badge>}
        </View>

        <View style={styles.setsSummary}>
          <Text style={styles.setsCount}>{item.sets.length} sets</Text>
          <Text style={styles.volumeText}>{item.volume.toLocaleString()} kg volume</Text>
        </View>

        {bestSet && (
          <View style={styles.bestSet}>
            <Text style={styles.bestSetLabel}>Best set</Text>
            <Text style={styles.bestSetValue}>
              {bestSet.weight}kg × {bestSet.reps} reps
              {item.oneRM > 0 && (
                <Text style={styles.oneRMText}> (est. 1RM: {item.oneRM}kg)</Text>
              )}
            </Text>
          </View>
        )}

        <View style={styles.allSets}>
          {item.sets.map((set, setIndex) => (
            <View key={setIndex} style={styles.setChip}>
              <Text style={styles.setChipText}>
                {set.weight}kg × {set.reps}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    );
  };

  return (
    <ScreenWrapper>
      <Header title={exercise.name} showBack subtitle="Performance History" />

      {/* Personal Records */}
      {pr && (
        <View style={styles.prSection}>
          <Text style={styles.sectionTitle}>Personal Records</Text>
          <View style={styles.prGrid}>
            <Card variant="default" padding="sm" style={styles.prItem}>
              <Text style={styles.prLabel}>Max Weight</Text>
              <Text style={styles.prValue}>{pr.maxWeight}kg</Text>
            </Card>
            <Card variant="default" padding="sm" style={styles.prItem}>
              <Text style={styles.prLabel}>Max Reps</Text>
              <Text style={styles.prValue}>{pr.maxReps}</Text>
            </Card>
            <Card variant="default" padding="sm" style={styles.prItem}>
              <Text style={styles.prLabel}>Best Volume</Text>
              <Text style={styles.prValue}>{pr.maxVolume.toLocaleString()}</Text>
            </Card>
            <Card variant="default" padding="sm" style={styles.prItem}>
              <Text style={styles.prLabel}>Est. 1RM</Text>
              <Text style={styles.prValue}>{pr.bestOneRM}kg</Text>
            </Card>
          </View>
        </View>
      )}

      {/* Progressive Overload Suggestion */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Next Workout</Text>
        <ProgressiveOverloadCard suggestion={suggestion} />
      </View>

      {/* Volume Chart */}
      {volumeTrend.some((d) => d.volume > 0) && (
        <View style={styles.section}>
          <VolumeChart data={volumeTrend} />
        </View>
      )}

      {/* Session History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Session History ({history.length} workouts)</Text>
        {history.length === 0 ? (
          <Text style={styles.emptyText}>No history yet. Complete a workout with this exercise to see data.</Text>
        ) : (
          <FlatList
            data={[...history].reverse()}
            keyExtractor={(item, index) => `${item.date}-${index}`}
            renderItem={renderHistoryItem}
            scrollEnabled={false}
          />
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  errorText: {
    ...typography.heading.lg,
    color: colors.status.error,
    textAlign: 'center',
    marginTop: spacing['3xl'],
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading.sm,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  prSection: {
    marginBottom: spacing.lg,
  },
  prGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  prItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
  },
  prLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginBottom: spacing.xs,
  },
  prValue: {
    ...typography.numeric.sm,
    color: colors.text.primary,
  },
  historyCard: {
    marginBottom: spacing.sm,
  },
  prCard: {
    borderColor: colors.brand.primary,
    borderWidth: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  historyDate: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
  setsSummary: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  setsCount: {
    ...typography.body.sm,
    color: colors.text.secondary,
    marginRight: spacing.lg,
  },
  volumeText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  bestSet: {
    backgroundColor: colors.background.tertiary,
    borderRadius: 8,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  bestSetLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginBottom: 2,
  },
  bestSetValue: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
  oneRMText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    fontWeight: '400',
  },
  allSets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  setChip: {
    backgroundColor: colors.background.tertiary,
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
  },
  setChipText: {
    ...typography.label.sm,
    color: colors.text.secondary,
  },
  emptyText: {
    ...typography.body.md,
    color: colors.text.tertiary,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
});
