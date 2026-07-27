import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\theme';
import { ScreenWrapper, SectionHeader, StatCard, ProgressBar } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\common';
import { Button, Card, Badge } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\ui';
import { VolumeChart } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\dashboard';
import { useAuthStore, useWorkoutStore, useProgressStore } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\stores';

export default function DashboardScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const history = useWorkoutStore((state) => state.history);
  const hasActiveWorkout = useWorkoutStore((state) => !!state.activeWorkout);

  const streakData = useProgressStore((state) => state.streakData);
  const getWeeklyVolume = useProgressStore((state) => state.getWeeklyVolume);
  const volumeData = getWeeklyVolume(4);

  const recentWorkouts = history.slice(0, 3);
  const totalWorkouts = history.length;
  const thisWeekWorkouts = history.filter((w) => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(w.endedAt) > weekAgo;
  }).length;

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good {getTimeOfDay()},</Text>
          <Text style={styles.name}>{user?.name?.split(' ')[0] || 'Athlete'}</Text>
        </View>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </TouchableOpacity>
      </View>

      {hasActiveWorkout && (
        <Card variant="elevated" style={styles.activeWorkoutCard}>
          <Text style={styles.activeTitle}>Workout in Progress</Text>
          <Text style={styles.activeSubtitle}>Tap to continue your session</Text>
          <Button
            title="Resume Workout"
            onPress={() => router.push('/workout/tracker')}
            style={styles.resumeButton}
          />
        </Card>
      )}

      {/* Streak Card */}
      <Card variant="default" padding="md" style={styles.streakCard}>
        <View style={styles.streakRow}>
          <View style={styles.streakItem}>
            <Text style={styles.streakValue}>{streakData.currentStreak}</Text>
            <Text style={styles.streakLabel}>Current Streak</Text>
          </View>
          <View style={styles.streakDivider} />
          <View style={styles.streakItem}>
            <Text style={styles.streakValue}>{streakData.longestStreak}</Text>
            <Text style={styles.streakLabel}>Best Streak</Text>
          </View>
          <View style={styles.streakDivider} />
          <View style={styles.streakItem}>
            <Text style={styles.streakValue}>{totalWorkouts}</Text>
            <Text style={styles.streakLabel}>Total Workouts</Text>
          </View>
        </View>
      </Card>

      <SectionHeader
        title="This Week"
        actionLabel="View All"
        onAction={() => router.push('/workouts')}
      />
      <View style={styles.statsRow}>
        <StatCard label="Workouts" value={thisWeekWorkouts} unit="sessions" trend="up" trendValue="+2" />
        <View style={styles.statSpacer} />
        <StatCard label="Total" value={totalWorkouts} unit="all time" />
      </View>

      <SectionHeader title="Weekly Goal" />
      <Card variant="default" padding="md" style={styles.goalCard}>
        <ProgressBar progress={thisWeekWorkouts / 4} label="Workouts this week" />
        <Text style={styles.goalText}>
          {thisWeekWorkouts} of 4 workouts completed
        </Text>
      </Card>

      {/* Volume Chart */}
      <SectionHeader title="Training Volume" />
      <Card variant="default" padding="md" style={styles.chartCard}>
        <VolumeChart data={volumeData} />
      </Card>

      <SectionHeader
        title="Quick Start"
        actionLabel="Browse"
        onAction={() => router.push('/exercises')}
      />
      <View style={styles.quickStartRow}>
        <QuickStartCard
          title="Push Day"
          subtitle="Chest, Shoulders, Triceps"
          onPress={() => router.push('/workout/builder')}
        />
        <View style={styles.quickSpacer} />
        <QuickStartCard
          title="Pull Day"
          subtitle="Back, Biceps, Rear Delts"
          onPress={() => router.push('/workout/builder')}
        />
      </View>

      {recentWorkouts.length > 0 && (
        <>
          <SectionHeader
            title="Recent Workouts"
            actionLabel="History"
            onAction={() => router.push('/workouts')}
          />
          {recentWorkouts.map((workout) => (
            <Card
              key={workout.id}
              variant="default"
              padding="md"
              onPress={() => {}}
              style={styles.historyCard}
            >
              <View style={styles.historyRow}>
                <View>
                  <Text style={styles.historyName}>{workout.name}</Text>
                  <Text style={styles.historyDate}>
                    {new Date(workout.endedAt).toLocaleDateString()}
                  </Text>
                </View>
                <Badge variant="success">
                  {workout.exercises.length} exercises
                </Badge>
              </View>
            </Card>
          ))}
        </>
      )}

      <View style={styles.startButtonContainer}>
        <Button
          title="Start New Workout"
          onPress={() => router.push('/workout/builder')}
          size="lg"
          fullWidth
        />
      </View>
    </ScreenWrapper>
  );
}

function QuickStartCard({ title, subtitle, onPress }) {
  return (
    <Card
      variant="default"
      padding="md"
      onPress={onPress}
      style={styles.quickCard}
    >
      <Text style={styles.quickTitle}>{title}</Text>
      <Text style={styles.quickSubtitle}>{subtitle}</Text>
    </Card>
  );
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  greeting: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
  name: {
    ...typography.heading.xl,
    color: colors.text.primary,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
  },
  activeWorkoutCard: {
    marginBottom: spacing.lg,
    backgroundColor: colors.brand.muted,
    borderColor: colors.brand.primary,
    borderWidth: 1,
  },
  activeTitle: {
    ...typography.heading.sm,
    color: colors.brand.primary,
    marginBottom: spacing.xs,
  },
  activeSubtitle: {
    ...typography.body.sm,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  resumeButton: {
    backgroundColor: colors.brand.primary,
  },
  streakCard: {
    marginBottom: spacing.lg,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakItem: {
    flex: 1,
    alignItems: 'center',
  },
  streakDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.default,
  },
  streakValue: {
    ...typography.numeric.sm,
    color: colors.brand.primary,
  },
  streakLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  statSpacer: {
    width: spacing.md,
  },
  goalCard: {
    marginBottom: spacing.md,
  },
  goalText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginTop: spacing.sm,
  },
  chartCard: {
    marginBottom: spacing.md,
  },
  quickStartRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  quickSpacer: {
    width: spacing.md,
  },
  quickCard: {
    flex: 1,
  },
  quickTitle: {
    ...typography.heading.xs,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  quickSubtitle: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  historyCard: {
    marginBottom: spacing.sm,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyName: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
  historyDate: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  startButtonContainer: {
    marginTop: spacing.xl,
    marginBottom: spacing['2xl'],
  },
});
