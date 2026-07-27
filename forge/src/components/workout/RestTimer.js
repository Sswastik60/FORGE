/**
 * Forge Rest Timer Component
 * 
 * Visual rest timer with:
 * - Animated countdown ring
 * - Preset buttons (30s, 60s, 90s, 150s, 3min, 5min)
 * - Haptic feedback on completion
 * - Quick add/minus 15s
 * - Auto-start next set option
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Vibration } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

const PRESETS = [
  { label: '30s', value: 30 },
  { label: '60s', value: 60 },
  { label: '90s', value: 90 },
  { label: '2:30', value: 150 },
  { label: '3:00', value: 180 },
  { label: '5:00', value: 300 },
];

export const RestTimer = ({
  duration,
  remaining,
  isRunning,
  onStart,
  onStop,
  onAddTime,
  style = {},
}) => {
  const progress = duration > 0 ? (duration - remaining) / duration : 0;
  const percentage = Math.round(progress * 100);
  const isComplete = remaining === 0 && isRunning === false && duration > 0;

  useEffect(() => {
    if (isComplete) {
      Vibration.vibrate([0, 500, 200, 500]);
    }
  }, [isComplete]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getRingColor = () => {
    if (remaining <= 10) return colors.status.error;
    if (remaining <= 30) return colors.status.warning;
    return colors.brand.primary;
  };

  return (
    <View style={[styles.container, style]}>
      {/* Timer Display */}
      <View style={styles.timerDisplay}>
        <View style={[styles.ring, { borderColor: getRingColor() }]}>
          <Text style={[styles.timeText, { color: getRingColor() }]}>
            {formatTime(remaining)}
          </Text>
          {isRunning && (
            <Text style={styles.percentageText}>{percentage}%</Text>
          )}
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isRunning && remaining === 0 ? (
          <>
            <Text style={styles.presetLabel}>Start rest timer</Text>
            <View style={styles.presetsRow}>
              {PRESETS.map((preset) => (
                <TouchableOpacity
                  key={preset.value}
                  onPress={() => onStart(preset.value)}
                  style={styles.presetButton}
                >
                  <Text style={styles.presetText}>{preset.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          <>
            <View style={styles.activeControls}>
              <TouchableOpacity onPress={() => onAddTime(-15)} style={styles.adjustButton}>
                <Text style={styles.adjustText}>-15s</Text>
              </TouchableOpacity>
              {isRunning ? (
                <TouchableOpacity onPress={onStop} style={styles.stopButton}>
                  <Text style={styles.stopText}>Stop</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => onStart(duration)} style={styles.resumeButton}>
                  <Text style={styles.resumeText}>Resume</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={() => onAddTime(15)} style={styles.adjustButton}>
                <Text style={styles.adjustText}>+15s</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  timerDisplay: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  ring: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    ...typography.numeric.md,
    fontSize: 32,
  },
  percentageText: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  controls: {
    alignItems: 'center',
  },
  presetLabel: {
    ...typography.label.md,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  presetsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  presetButton: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 56,
    alignItems: 'center',
  },
  presetText: {
    ...typography.label.md,
    color: colors.text.primary,
  },
  activeControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  adjustButton: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  adjustText: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  stopButton: {
    backgroundColor: colors.status.errorMuted,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  stopText: {
    ...typography.label.md,
    color: colors.status.error,
    fontWeight: '600',
  },
  resumeButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  resumeText: {
    ...typography.label.md,
    color: colors.text.inverse,
    fontWeight: '600',
  },
});
