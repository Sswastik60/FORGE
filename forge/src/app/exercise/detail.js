import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { ScreenWrapper, Header } from '../../components/common';
import { Badge, Card } from '../../components/ui';
import { ExerciseHistoryList } from '../../components/exercise';
import { getExerciseById } from '../../constants';
import { useProgressStore } from '../../stores';

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams();
  const exercise = getExerciseById(id);

  const prs = useProgressStore((state) => state.personalRecords[id]);
  const history = useProgressStore((state) => state.exerciseHistory[id] || []);
  const getOverloadSuggestion = useProgressStore((state) => state.getOverloadSuggestion);
  const suggestion = getOverloadSuggestion(id);

  if (!exercise) {
    return (
      <ScreenWrapper>
        <Text style={styles.errorText}>Exercise not found</Text>
      </ScreenWrapper>
    );
  }

  const difficultyVariant = exercise.difficulty === 'beginner' ? 'success' : exercise.difficulty === 'advanced' ? 'error' : 'warning';

  return (
    <ScreenWrapper>
      <Header title={exercise.name} showBack />

      {/* Meta Tags */}
      <View style={styles.metaRow}>
        <Badge variant="brand">{exercise.category}</Badge>
        <View style={styles.badgeSpacer} />
        <Badge variant="default">{exercise.equipment}</Badge>
        <View style={styles.badgeSpacer} />
        <Badge variant={difficultyVariant}>
          {exercise.difficulty}
        </Badge>
      </View>

      {/* Personal Records Card */}
      {prs && (
        <Card variant="elevated" padding="md" style={styles.prCard}>
          <Text style={styles.prTitle}>Personal Records</Text>
          <View style={styles.prGrid}>
            {prs.weight && (
              <View style={styles.prItem}>
                <Text style={styles.prValue}>{prs.weight.value} lbs</Text>
                <Text style={styles.prLabel}>Max Weight</Text>
                <Text style={styles.prSub}>{prs.weight.reps} reps</Text>
              </View>
            )}
            {prs.reps && (
              <View style={styles.prItem}>
                <Text style={styles.prValue}>{prs.reps.value} reps</Text>
                <Text style={styles.prLabel}>Max Reps</Text>
                <Text style={styles.prSub}>@ {prs.reps.weight} lbs</Text>
              </View>
            )}
            {prs.orm && (
              <View style={styles.prItem}>
                <Text style={styles.prValue}>{prs.orm.value} lbs</Text>
                <Text style={styles.prLabel}>Est. 1RM</Text>
                <Text style={styles.prSub}>Epley formula</Text>
              </View>
            )}
            {prs.volume && (
              <View style={styles.prItem}>
                <Text style={styles.prValue}>{prs.volume.value.toLocaleString()}</Text>
                <Text style={styles.prLabel}>Max Volume</Text>
                <Text style={styles.prSub}>per session</Text>
              </View>
            )}
          </View>
        </Card>
      )}

      {/* Overload Suggestion */}
      {suggestion && (
        <Card variant="default" padding="md" style={styles.suggestionCard}>
          <Text style={styles.suggestionTitle}>Next Session Target</Text>
          <View style={styles.suggestionRow}>
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionLabel}>Current</Text>
              <Text style={styles.suggestionValue}>
                {suggestion.type === 'increase_reps' 
                  ? `${suggestion.current} reps` 
                  : `${suggestion.current} lbs`}
              </Text>
            </View>
            <Text style={styles.suggestionArrow}>→</Text>
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionLabel}>Target</Text>
              <Text style={[styles.suggestionValue, { color: colors.brand.primary }]}>
                {suggestion.type === 'increase_reps' 
                  ? `${suggestion.suggested} reps` 
                  : `${suggestion.suggested} lbs`}
              </Text>
            </View>
          </View>
          <Text style={styles.suggestionReason}>{suggestion.reason}</Text>
        </Card>
      )}

      {/* Muscle Groups */}
      <Section title="Primary Muscles">
        <View style={styles.muscleList}>
          {exercise.primaryMuscles.map((muscle) => (
            <Badge key={muscle} variant="default" style={styles.muscleBadge}>
              {muscle}
            </Badge>
          ))}
        </View>
      </Section>

      {exercise.secondaryMuscles.length > 0 && (
        <Section title="Secondary Muscles">
          <View style={styles.muscleList}>
            {exercise.secondaryMuscles.map((muscle) => (
              <Badge key={muscle} variant="default" style={styles.muscleBadge}>
                {muscle}
              </Badge>
            ))}
          </View>
        </Section>
      )}

      {/* Instructions */}
      <Section title="Instructions">
        {exercise.instructions.map((step, index) => (
          <View key={index} style={styles.instructionRow}>
            <Text style={styles.stepNumber}>{index + 1}</Text>
            <Text style={styles.instructionText}>{step}</Text>
          </View>
        ))}
      </Section>

      {/* Pro Tips */}
      <Section title="Pro Tips">
        {exercise.tips.map((tip, index) => (
          <View key={index} style={styles.tipRow}>
            <Text style={styles.tipBullet}>💡</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </Section>

      {/* Common Mistakes */}
      <Section title="Common Mistakes">
        {exercise.commonMistakes.map((mistake, index) => (
          <View key={index} style={styles.tipRow}>
            <Text style={styles.tipBullet}>⚠️</Text>
            <Text style={styles.tipText}>{mistake}</Text>
          </View>
        ))}
      </Section>

      {/* Exercise History */}
      <Section title={`History (${history.length} sessions)`} />
      <ExerciseHistoryList history={history} />
    </ScreenWrapper>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  metaRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    flexWrap: 'wrap',
  },
  badgeSpacer: {
    width: spacing.sm,
  },
  prCard: {
    marginBottom: spacing.md,
    backgroundColor: colors.brand.muted,
    borderColor: colors.brand.primary,
    borderWidth: 1,
  },
  prTitle: {
    ...typography.heading.xs,
    color: colors.brand.primary,
    marginBottom: spacing.md,
  },
  prGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  prItem: {
    flex: 1,
    minWidth: 80,
    alignItems: 'center',
  },
  prValue: {
    ...typography.numeric.sm,
    color: colors.text.primary,
  },
  prLabel: {
    ...typography.label.sm,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  prSub: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginTop: 2,
  },
  suggestionCard: {
    marginBottom: spacing.md,
  },
  suggestionTitle: {
    ...typography.heading.xs,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  suggestionBox: {
    alignItems: 'center',
    minWidth: 80,
  },
  suggestionLabel: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginBottom: spacing.xs,
  },
  suggestionValue: {
    ...typography.numeric.sm,
    color: colors.text.primary,
  },
  suggestionArrow: {
    ...typography.heading.md,
    color: colors.text.tertiary,
    marginHorizontal: spacing.lg,
  },
  suggestionReason: {
    ...typography.body.sm,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading.sm,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  muscleList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  muscleBadge: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  instructionRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  stepNumber: {
    ...typography.body.md,
    color: colors.brand.primary,
    fontWeight: '700',
    width: 28,
  },
  instructionText: {
    ...typography.body.md,
    color: colors.text.secondary,
    flex: 1,
    lineHeight: 22,
  },
  tipRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  tipBullet: {
    marginRight: spacing.sm,
    fontSize: 14,
  },
  tipText: {
    ...typography.body.md,
    color: colors.text.secondary,
    flex: 1,
    lineHeight: 22,
  },
  errorText: {
    ...typography.heading.lg,
    color: colors.status.error,
    textAlign: 'center',
    marginTop: spacing['3xl'],
  },
});
