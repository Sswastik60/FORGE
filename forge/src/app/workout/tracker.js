import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Vibration } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { ScreenWrapper, Header } from '../../components/common';
import { Button, Card, Badge } from '../../components/ui';
import { RestTimerOverlay, SetHistoryRow, OverloadSuggestion, PRBadge } from '../../components/workout';
import { useWorkoutStore } from '../../stores';
import { useProgressStore } from '../../stores';

export default function WorkoutTrackerScreen() {
  const router = useRouter();

  // Workout store
  const activeWorkout = useWorkoutStore((state) => state.activeWorkout);
  const addSet = useWorkoutStore((state) => state.addSet);
  const updateSet = useWorkoutStore((state) => state.updateSet);
  const removeSet = useWorkoutStore((state) => state.removeSet);
  const endWorkout = useWorkoutStore((state) => state.endWorkout);
  const cancelWorkout = useWorkoutStore((state) => state.cancelWorkout);
  const startRestTimer = useWorkoutStore((state) => state.startRestTimer);
  const stopRestTimer = useWorkoutStore((state) => state.stopRestTimer);
  const restTimer = useWorkoutStore((state) => state.restTimer);
  const tickRestTimer = useWorkoutStore((state) => state.tickRestTimer);

  // Progress store
  const recordWorkout = useProgressStore((state) => state.recordWorkout);
  const getLastPerformance = useProgressStore((state) => state.getLastPerformance);
  const getOverloadSuggestion = useProgressStore((state) => state.getOverloadSuggestion);
  const getExercisePRs = useProgressStore((state) => state.getExercisePRs);
  const exerciseHistory = useProgressStore((state) => state.exerciseHistory);

  // Local state
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [prCelebration, setPRCelebration] = useState(null);
  const [completedSets, setCompletedSets] = useState(new Set());

  const timerRef = useRef(null);

  // Timer effect
  useEffect(() => {
    if (restTimer.isRunning) {
      timerRef.current = setInterval(() => {
        tickRestTimer();
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [restTimer.isRunning]);

  // Auto-hide rest timer when done
  useEffect(() => {
    if (restTimer.remaining === 0 && restTimer.isRunning) {
      setTimeout(() => {
        setShowRestTimer(false);
        stopRestTimer();
      }, 2000);
    }
  }, [restTimer.remaining, restTimer.isRunning]);

  if (!activeWorkout) {
    return (
      <ScreenWrapper>
        <Text style={styles.noWorkout}>No active workout</Text>
        <Button title="Start New Workout" onPress={() => router.push('/workout/builder')} />
      </ScreenWrapper>
    );
  }

  const handleCompleteSet = (instanceId, setId, exerciseId) => {
    // Check for PR before marking complete
    const set = activeWorkout.exercises
      .find((ex) => ex.instanceId === instanceId)
      ?.sets.find((s) => s.id === setId);

    if (set && set.weight && set.reps) {
      const prs = getExercisePRs(exerciseId);
      let newPR = null;

      if (!prs || !prs.weight || set.weight > prs.weight.value) {
        newPR = { type: 'weight', value: `${set.weight} lbs` };
      }

      if (newPR) {
        setPRCelebration(newPR);
        setTimeout(() => setPRCelebration(null), 3000);
      }
    }

    updateSet(instanceId, setId, { isCompleted: true });
    setCompletedSets((prev) => new Set(prev).add(setId));

    // Start rest timer
    startRestTimer(90, exerciseId);
    setShowRestTimer(true);
    Vibration.vibrate(50);
  };

  const handleFinishWorkout = () => {
    const completed = endWorkout();
    if (completed) {
      recordWorkout(completed);
    }
    router.replace('/(tabs)/workouts');
  };

  const handleCancel = () => {
    cancelWorkout();
    router.back();
  };

  const handleSkipRest = () => {
    setShowRestTimer(false);
    stopRestTimer();
  };

  const handleAddRestTime = (seconds) => {
    const current = restTimer;
    startRestTimer(current.remaining + seconds, current.exerciseId);
  };

  const formatDuration = () => {
    const start = new Date(activeWorkout.startedAt);
    const now = new Date();
    const diff = Math.floor((now - start) / 1000);
    const mins = Math.floor(diff / 60);
    const secs = diff % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ScreenWrapper scrollable={false}>
      <Header
        title={activeWorkout.name}
        subtitle={formatDuration()}
        showBack
        onBack={handleCancel}
        rightActions={[
          {
            icon: <Text style={styles.finishText}>Finish</Text>,
            onPress: handleFinishWorkout,
          },
        ]}
      />

      {/* PR Celebration Overlay */}
      {prCelebration && (
        <PRBadge
          type={prCelebration.type}
          value={prCelebration.value}
          visible={!!prCelebration}
        />
      )}

      {/* Rest Timer Overlay */}
      {showRestTimer && (
        <RestTimerOverlay
          duration={restTimer.duration}
          remaining={restTimer.remaining}
          isRunning={restTimer.isRunning}
          onSkip={handleSkipRest}
          onAddTime={handleAddRestTime}
          onStop={handleSkipRest}
        />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeWorkout.exercises.map((exercise) => {
          const history = exerciseHistory[exercise.id] || [];
          const suggestion = getOverloadSuggestion(exercise.id);
          const lastPerf = getLastPerformance(exercise.id);

          return (
            <Card key={exercise.instanceId} variant="default" padding="md" style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Badge variant="default">{exercise.sets.length} sets</Badge>
              </View>

              {/* Overload Suggestion */}
              <OverloadSuggestion suggestion={suggestion} />

              {/* Previous Session Reference */}
              <SetHistoryRow exerciseId={exercise.id} history={history} />

              {/* Set Headers */}
              <View style={styles.setHeaders}>
                <Text style={styles.setHeaderText}>Set</Text>
                <Text style={styles.setHeaderText}>Lbs</Text>
                <Text style={styles.setHeaderText}>Reps</Text>
                <Text style={styles.setHeaderText}>RPE</Text>
                <Text style={styles.setHeaderText}></Text>
              </View>

              {/* Sets */}
              {exercise.sets.map((set, index) => (
                <View
                  key={set.id}
                  style={[
                    styles.setRow,
                    set.isCompleted && styles.setRowCompleted,
                  ]}
                >
                  <Text style={styles.setNumber}>{index + 1}</Text>
                  <TextInput
                    style={styles.setInput}
                    value={set.weight?.toString() || ''}
                    onChangeText={(text) => updateSet(exercise.instanceId, set.id, { weight: text ? parseFloat(text) : null })}
                    placeholder="0"
                    placeholderTextColor={colors.text.quaternary}
                    keyboardType="numeric"
                    editable={!set.isCompleted}
                  />
                  <TextInput
                    style={styles.setInput}
                    value={set.reps?.toString() || ''}
                    onChangeText={(text) => updateSet(exercise.instanceId, set.id, { reps: text ? parseInt(text) : null })}
                    placeholder="0"
                    placeholderTextColor={colors.text.quaternary}
                    keyboardType="numeric"
                    editable={!set.isCompleted}
                  />
                  <TextInput
                    style={styles.setInput}
                    value={set.rpe?.toString() || ''}
                    onChangeText={(text) => updateSet(exercise.instanceId, set.id, { rpe: text ? parseInt(text) : null })}
                    placeholder="-"
                    placeholderTextColor={colors.text.quaternary}
                    keyboardType="numeric"
                    editable={!set.isCompleted}
                  />
                  <TouchableOpacity
                    onPress={() => handleCompleteSet(exercise.instanceId, set.id, exercise.id)}
                    style={[
                      styles.completeButton,
                      set.isCompleted && styles.completeButtonDone,
                    ]}
                  >
                    <Text style={styles.completeText}>
                      {set.isCompleted ? '✓' : '○'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}

              <TouchableOpacity
                onPress={() => addSet(exercise.instanceId)}
                style={styles.addSetButton}
              >
                <Text style={styles.addSetText}>+ Add Set</Text>
              </TouchableOpacity>
            </Card>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.bottomActions}>
        <Button
          title="Finish Workout"
          onPress={handleFinishWorkout}
          fullWidth
          size="lg"
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  finishText: {
    ...typography.label.md,
    color: colors.brand.primary,
    fontWeight: '600',
  },
  noWorkout: {
    ...typography.heading.lg,
    color: colors.text.primary,
    textAlign: 'center',
    marginTop: spacing['3xl'],
    marginBottom: spacing.lg,
  },
  scrollContent: {
    paddingBottom: spacing['3xl'],
  },
  exerciseCard: {
    marginBottom: spacing.md,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  exerciseName: {
    ...typography.heading.sm,
    color: colors.text.primary,
  },
  setHeaders: {
    flexDirection: 'row',
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  setHeaderText: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    flex: 1,
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  setRowCompleted: {
    opacity: 0.6,
  },
  setNumber: {
    ...typography.body.md,
    color: colors.text.tertiary,
    flex: 1,
    textAlign: 'center',
  },
  setInput: {
    ...typography.body.md,
    color: colors.text.primary,
    flex: 1,
    textAlign: 'center',
    backgroundColor: colors.background.tertiary,
    borderRadius: 8,
    paddingVertical: spacing.xs,
    marginHorizontal: spacing.xs,
  },
  completeButton: {
    flex: 1,
    alignItems: 'center',
  },
  completeButtonDone: {
    opacity: 0.5,
  },
  completeText: {
    fontSize: 20,
    color: colors.brand.primary,
  },
  addSetButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  addSetText: {
    ...typography.label.md,
    color: colors.brand.primary,
  },
  bottomSpacer: {
    height: 100,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
});
