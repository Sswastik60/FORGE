import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { ScreenWrapper, Header } from '../../components/common';
import { Button, Input } from '../../components/ui';
import { EXERCISES, searchExercises } from '../../constants';
import { useWorkoutStore } from '../../stores';

export default function WorkoutBuilderScreen() {
  const router = useRouter();
  const [workoutName, setWorkoutName] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const startWorkout = useWorkoutStore((state) => state.startWorkout);

  const filteredExercises = searchQuery.trim()
    ? searchExercises(searchQuery)
    : EXERCISES;

  const toggleExercise = (exercise) => {
    setSelectedExercises((prev) => {
      const exists = prev.find((ex) => ex.id === exercise.id);
      if (exists) {
        return prev.filter((ex) => ex.id !== exercise.id);
      }
      return [...prev, exercise];
    });
  };

  const handleStartWorkout = () => {
    if (selectedExercises.length === 0) return;
    startWorkout({
      name: workoutName || 'Custom Workout',
      exercises: selectedExercises,
    });
    router.push('/workout/tracker');
  };

  const renderExercise = ({ item }) => {
    const isSelected = selectedExercises.some((ex) => ex.id === item.id);
    return (
      <TouchableOpacity
        onPress={() => toggleExercise(item)}
        style={[
          styles.exerciseRow,
          isSelected && styles.exerciseRowSelected,
        ]}
      >
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.exerciseMeta}>
            {item.primaryMuscles.join(', ')} • {item.equipment}
          </Text>
        </View>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWrapper scrollable={false}>
      <Header
        title="Build Workout"
        showBack
        rightActions={[
          {
            icon: <Text style={styles.headerAction}>✓</Text>,
            onPress: handleStartWorkout,
          },
        ]}
      />

      <Input
        placeholder="Workout name (optional)"
        value={workoutName}
        onChangeText={setWorkoutName}
        style={styles.nameInput}
      />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search exercises..."
          placeholderTextColor={colors.text.tertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <Text style={styles.selectedCount}>
        {selectedExercises.length} exercise{selectedExercises.length !== 1 ? 's' : ''} selected
      </Text>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={renderExercise}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      {selectedExercises.length > 0 && (
        <View style={styles.floatingButton}>
          <Button
            title={`Start ${selectedExercises.length} Exercise Workout`}
            onPress={handleStartWorkout}
            fullWidth
            size="lg"
          />
        </View>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  headerAction: {
    ...typography.heading.md,
    color: colors.brand.primary,
  },
  nameInput: {
    marginBottom: spacing.md,
  },
  searchContainer: {
    marginBottom: spacing.md,
  },
  searchInput: {
    backgroundColor: colors.background.tertiary,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.text.primary,
    fontSize: typography.body.md.fontSize,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  selectedCount: {
    ...typography.label.md,
    color: colors.text.tertiary,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingBottom: 100,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  exerciseRowSelected: {
    borderColor: colors.brand.primary,
    backgroundColor: colors.brand.muted,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
  exerciseMeta: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.brand.primary,
    borderColor: colors.brand.primary,
  },
  checkmark: {
    color: colors.text.inverse,
    fontSize: 14,
    fontWeight: '700',
  },
  floatingButton: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
});
