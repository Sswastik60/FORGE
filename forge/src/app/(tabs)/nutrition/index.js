import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing } from '../../../theme';
import { ScreenWrapper, SectionHeader, StatCard, ProgressBar } from '../../../components/common';
import { Card, Button } from '../../../components/ui';

export default function NutritionScreen() {
  const [calories, setCalories] = useState(2150);
  const [protein, setProtein] = useState(142);
  const [carbs, setCarbs] = useState(220);
  const [fat, setFat] = useState(65);

  const goals = { calories: 2500, protein: 180, carbs: 280, fat: 75 };
  const meals = [
    { name: 'Breakfast', calories: 520, protein: 32, time: '7:30 AM' },
    { name: 'Lunch', calories: 680, protein: 45, time: '12:30 PM' },
    { name: 'Snack', calories: 250, protein: 15, time: '3:00 PM' },
    { name: 'Dinner', calories: 700, protein: 50, time: '7:00 PM' },
  ];

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Nutrition</Text>

      <View style={styles.statsRow}>
        <StatCard label="Calories" value={calories} unit={`/ ${goals.calories}`} />
        <View style={styles.statSpacer} />
        <StatCard label="Protein" value={protein} unit="g" />
      </View>

      <SectionHeader title="Daily Progress" />
      <Card variant="default" padding="md" style={styles.progressCard}>
        <ProgressBar progress={calories / goals.calories} label="Calories" />
        <View style={styles.progressSpacer} />
        <ProgressBar progress={protein / goals.protein} label="Protein" color={colors.status.success} />
        <View style={styles.progressSpacer} />
        <ProgressBar progress={carbs / goals.carbs} label="Carbs" color={colors.status.info} />
        <View style={styles.progressSpacer} />
        <ProgressBar progress={fat / goals.fat} label="Fat" color={colors.status.warning} />
      </Card>

      <SectionHeader title="Today's Meals" actionLabel="+ Add" onAction={() => {}} />
      {meals.map((meal, index) => (
        <Card key={index} variant="default" padding="md" style={styles.mealCard}>
          <View style={styles.mealRow}>
            <View>
              <Text style={styles.mealName}>{meal.name}</Text>
              <Text style={styles.mealTime}>{meal.time}</Text>
            </View>
            <View style={styles.mealMacros}>
              <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
              <Text style={styles.mealProtein}>{meal.protein}g protein</Text>
            </View>
          </View>
        </Card>
      ))}

      <Button
        title="Log Meal"
        onPress={() => {}}
        variant="secondary"
        fullWidth
        style={styles.logButton}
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
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  statSpacer: {
    width: spacing.md,
  },
  progressCard: {
    marginBottom: spacing.md,
  },
  progressSpacer: {
    height: spacing.md,
  },
  mealCard: {
    marginBottom: spacing.sm,
  },
  mealRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealName: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
  mealTime: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  mealMacros: {
    alignItems: 'flex-end',
  },
  mealCalories: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
  },
  mealProtein: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  logButton: {
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
});
