import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

/**
 * RestTimerBanner
 * 
 * Animated rest timer banner displayed during workout tracking.
 * Shows countdown, progress indicator, and quick-add buttons.
 * 
 * Props:
 * - remaining: seconds remaining
 * - duration: total timer duration
 * - isRunning: boolean
 * - formatted: "M:SS" string
 * - progress: 0-1 float
 * - onAddTime: callback(seconds) to add time
 * - onSkip: callback to skip rest
 * - onStop: callback to stop timer
 */
export const RestTimerBanner = ({
  remaining,
  duration,
  isRunning,
  formatted,
  progress,
  onAddTime,
  onSkip,
  onStop,
}) => {
  if (!isRunning && remaining === 0) return null;

  const progressWidth = `${(1 - progress) * 100}%`;
  const isUrgent = remaining <= 10;

  return (
    <View style={styles.container}>
      <View style={[styles.banner, isUrgent && styles.bannerUrgent]}>
        <View style={styles.row}>
          <View style={styles.timerSection}>
            <Text style={[styles.label, isUrgent && styles.labelUrgent]}>
              {isRunning ? 'Resting' : 'Rest Complete'}
            </Text>
            <Text style={[styles.time, isUrgent && styles.timeUrgent]}>
              {formatted}
            </Text>
          </View>

          <View style={styles.actions}>
            {isRunning && (
              <>
                <TouchableOpacity
                  onPress={() => onAddTime?.(30)}
                  style={styles.actionButton}
                >
                  <Text style={styles.actionText}>+30s</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => onAddTime?.(60)}
                  style={styles.actionButton}
                >
                  <Text style={styles.actionText}>+1m</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onSkip}
                  style={[styles.actionButton, styles.skipButton]}
                >
                  <Text style={[styles.actionText, styles.skipText]}>Skip</Text>
                </TouchableOpacity>
              </>
            )}
            {!isRunning && remaining === 0 && (
              <TouchableOpacity onPress={onStop} style={styles.doneButton}>
                <Text style={styles.doneText}>Done</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: progressWidth }, isUrgent && styles.progressFillUrgent]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  banner: {
    backgroundColor: colors.brand.muted,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.brand.primary,
    padding: spacing.md,
    overflow: 'hidden',
  },
  bannerUrgent: {
    borderColor: colors.status.error,
    backgroundColor: colors.status.errorMuted,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timerSection: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  label: {
    ...typography.label.md,
    color: colors.brand.primary,
  },
  labelUrgent: {
    color: colors.status.error,
  },
  time: {
    ...typography.numeric.md,
    color: colors.brand.primary,
  },
  timeUrgent: {
    color: colors.status.error,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    backgroundColor: colors.background.elevated,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  actionText: {
    ...typography.label.sm,
    color: colors.text.secondary,
  },
  skipButton: {
    backgroundColor: colors.status.errorMuted,
  },
  skipText: {
    color: colors.status.error,
  },
  doneButton: {
    backgroundColor: colors.status.successMuted,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  doneText: {
    ...typography.label.md,
    color: colors.status.success,
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.full,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.brand.primary,
    borderRadius: radius.full,
  },
  progressFillUrgent: {
    backgroundColor: colors.status.error,
  },
});
