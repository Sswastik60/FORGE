import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\theme';
import { ScreenWrapper } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\common';
import { Button, Card } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\ui';
import { useAuthStore, useWorkoutStore, useProgressStore } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\stores';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const history = useWorkoutStore((state) => state.history);
  const templates = useWorkoutStore((state) => state.templates);

  const streakData = useProgressStore((state) => state.streakData);
  const personalRecords = useProgressStore((state) => state.personalRecords);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset All Progress',
      'This will delete all personal records, history, and streaks. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            resetProgress();
            Alert.alert('Progress Reset', 'All progress data has been cleared.');
          }
        },
      ]
    );
  };

  const totalPRs = Object.keys(personalRecords).length;
  const totalSets = history.reduce((sum, w) => {
    return sum + w.exercises.reduce((exSum, ex) => exSum + ex.sets.length, 0);
  }, 0);

  const menuItems = [
    { label: 'Personal Records', icon: '🏆', value: `${totalPRs} exercises`, onPress: () => router.push('/exercises') },
    { label: 'Workout Templates', icon: '📋', value: `${templates.length} saved`, onPress: () => router.push('/workouts') },
    { label: 'Progress Photos', icon: '📸', value: 'Coming soon', onPress: () => {} },
    { label: 'Body Measurements', icon: '📏', value: 'Coming soon', onPress: () => {} },
    { label: 'Workout Settings', icon: '⚙️', value: '', onPress: () => {} },
    { label: 'Notifications', icon: '🔔', value: '', onPress: () => {} },
    { label: 'Help & Support', icon: '❓', value: '', onPress: () => {} },
  ];

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Athlete'}</Text>
        <Text style={styles.email}>{user?.email || 'athlete@forge.app'}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{history.length}</Text>
          <Text style={styles.statLabel}>Workouts</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{streakData.currentStreak}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalSets}</Text>
          <Text style={styles.statLabel}>Total Sets</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={item.onPress}
            style={[
              styles.menuItem,
              index === menuItems.length - 1 && styles.menuItemLast,
            ]}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <View style={styles.menuContent}>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.value ? <Text style={styles.menuValue}>{item.value}</Text> : null}
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button
        title="Reset Progress Data"
        onPress={handleResetProgress}
        variant="danger"
        style={styles.resetButton}
      />

      <Button
        title="Sign Out"
        onPress={handleLogout}
        variant="ghost"
        style={styles.logoutButton}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.background.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 36,
  },
  name: {
    ...typography.heading.lg,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  email: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.background.secondary,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border.default,
  },
  statValue: {
    ...typography.numeric.sm,
    color: colors.text.primary,
  },
  statLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: spacing.xs,
  },
  menuSection: {
    backgroundColor: colors.background.secondary,
    borderRadius: 16,
    marginBottom: spacing.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: spacing.md,
    width: 28,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    ...typography.body.md,
    color: colors.text.primary,
  },
  menuValue: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  menuArrow: {
    ...typography.heading.sm,
    color: colors.text.tertiary,
  },
  resetButton: {
    marginBottom: spacing.md,
  },
  logoutButton: {
    marginBottom: spacing['2xl'],
  },
});
