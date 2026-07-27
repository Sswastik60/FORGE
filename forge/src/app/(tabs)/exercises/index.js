import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../../theme';
import { ScreenWrapper } from '../../../components/common';
import { Card, Chip, Badge } from '../../../components/ui';
import { EXERCISE_CATEGORIES, EXERCISES, searchExercises } from '../../../constants';

export default function ExercisesScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredExercises = useMemo(() => {
    let result = EXERCISES;
    if (selectedCategory !== 'all') {
      result = result.filter((ex) => ex.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      result = searchExercises(searchQuery).filter((ex) =>
        selectedCategory === 'all' ? true : ex.category === selectedCategory
      );
    }
    return result;
  }, [searchQuery, selectedCategory]);

  const renderExercise = ({ item }) => (
    <Card
      variant="default"
      padding="md"
      onPress={() => router.push(`/exercise/detail?id=${item.id}`)}
      style={styles.exerciseCard}
    >
      <View style={styles.exerciseHeader}>
        <View>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.exerciseMuscles}>
            {item.primaryMuscles.join(', ')}
          </Text>
        </View>
        <Badge variant="default">{item.equipment}</Badge>
      </View>
      <View style={styles.exerciseMeta}>
        <Text style={styles.metaText}>{item.difficulty}</Text>
        <Text style={styles.metaDot}>•</Text>
        <Text style={styles.metaText}>{item.isCompound ? 'Compound' : 'Isolation'}</Text>
      </View>
    </Card>
  );

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Exercise Library</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search exercises..."
          placeholderTextColor={colors.text.tertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.categoriesContainer}>
        <Chip
          label="All"
          selected={selectedCategory === 'all'}
          onPress={() => setSelectedCategory('all')}
          size="sm"
        />
        {EXERCISE_CATEGORIES.map((cat) => (
          <View key={cat.id} style={styles.chipSpacer}>
            <Chip
              label={cat.name}
              selected={selectedCategory === cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              size="sm"
            />
          </View>
        ))}
      </View>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={renderExercise}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No exercises found</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.heading.xl,
    color: colors.text.primary,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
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
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  chipSpacer: {
    marginLeft: spacing.sm,
    marginBottom: spacing.sm,
  },
  listContent: {
    paddingBottom: spacing['3xl'],
  },
  exerciseCard: {
    marginBottom: spacing.sm,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  exerciseName: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  exerciseMuscles: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    textTransform: 'capitalize',
  },
  metaDot: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginHorizontal: spacing.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
  },
  emptyText: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
});
