import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';
import { Card } from '../ui';

/**
 * WorkoutCompleteModal
 * 
 * Post-workout summary showing stats, PRs, and volume.
 * 
 * Props:
 * - visible: boolean
 * - workout: completed workout object
 * - prs: array of PRs hit during workout
 * - onClose: callback
 * - onShare: callback (optional)
 */
export const WorkoutCompleteModal = ({ visible, workout, prs, onClose, onShare }) => {
  if (!workout) return null;

  const duration = workout.duration || 0;
  const mins = Math.floor(duration / 60000);
  const secs = Math.floor((duration % 60000) / 1000);
  const durationText = `${mins}m ${secs}s`;

  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = workout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.isCompleted).length,
    0
  );
  const totalVolume = workout.exercises.reduce((sum, ex) => {
    return sum + ex.sets.reduce((setSum, s) => {
      if (s.isCompleted && s.weight && s.reps) {
        return setSum + s.weight * s.reps;
      }
      return setSum;
    }, 0);
  }, 0);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.emoji}>🔥</Text>
            <Text style={styles.title}>Workout Complete!</Text>
            <Text style={styles.subtitle}>{workout.name}</Text>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              <StatBox label="Duration" value={durationText} />
              <StatBox label="Exercises" value={workout.exercises.length.toString()} />
              <StatBox label="Sets" value={`${completedSets}/${totalSets}`} />
              <StatBox label="Volume" value={totalVolume.toLocaleString()} />
            </View>

            {/* PRs */}
            {prs && prs.length > 0 && (
              <View style={styles.prSection}>
                <Text style={styles.prTitle}>🏆 New Personal Records</Text>
                {prs.map((pr, index) => (
                  <Card key={index} variant="default" padding="sm" style={styles.prCard}>
                    <Text style={styles.prExercise}>{pr.exerciseName}</Text>
                    <Text style={styles.prDetail}>
                      {pr.type === 'weight' && `New max: ${pr.value} lbs`}
                      {pr.type === 'reps' && `New reps: ${pr.value}`}
                      {pr.type === 'volume' && `Session volume: ${pr.value.toLocaleString()}`}
                      {pr.type === 'first' && 'First time performing this exercise!'}
                    </Text>
                  </Card>
                ))}
              </View>
            )}

            {/* Exercises Summary */}
            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Exercise Summary</Text>
              {workout.exercises.map((ex, index) => {
                const exVolume = ex.sets.reduce((sum, s) => {
                  if (s.isCompleted && s.weight && s.reps) {
                    return sum + s.weight * s.reps;
                  }
                  return sum;
                }, 0);
                const exSets = ex.sets.filter((s) => s.isCompleted).length;

                return (
                  <View key={index} style={styles.summaryRow}>
                    <Text style={styles.summaryName}>{ex.name}</Text>
                    <Text style={styles.summaryMeta}>
                      {exSets} sets · {exVolume.toLocaleString()} vol
                    </Text>
                  </View>
                );
              })}
            </View>
          </ScrollView>

          <View style={styles.actions}>
            {onShare && (
              <TouchableOpacity onPress={onShare} style={styles.shareButton}>
                <Text style={styles.shareText}>Share</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={onClose} style={styles.doneButton}>
              <Text style={styles.doneText}>Awesome, Done!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const StatBox = ({ label, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: radius['2xl'],
    borderTopRightRadius: radius['2xl'],
    maxHeight: '85%',
    paddingTop: spacing['2xl'],
    paddingHorizontal: spacing.lg,
  },
  emoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.heading.lg,
    color: colors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body.md,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
  statBox: {
    width: '50%',
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    ...typography.numeric.sm,
    color: colors.brand.primary,
  },
  statLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: spacing.xs,
  },
  prSection: {
    marginBottom: spacing.lg,
  },
  prTitle: {
    ...typography.heading.sm,
    color: colors.status.success,
    marginBottom: spacing.md,
  },
  prCard: {
    marginBottom: spacing.sm,
    borderColor: colors.status.success,
    borderWidth: 1,
  },
  prExercise: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
  },
  prDetail: {
    ...typography.body.sm,
    color: colors.text.secondary,
    marginTop: 2,
  },
  summarySection: {
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    ...typography.heading.sm,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  summaryName: {
    ...typography.body.md,
    color: colors.text.primary,
  },
  summaryMeta: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  shareButton: {
    flex: 1,
    backgroundColor: colors.background.tertiary,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
  },
  shareText: {
    ...typography.body.md,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  doneButton: {
    flex: 2,
    backgroundColor: colors.brand.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
  },
  doneText: {
    ...typography.body.md,
    color: colors.text.inverse,
    fontWeight: '600',
  },
});
