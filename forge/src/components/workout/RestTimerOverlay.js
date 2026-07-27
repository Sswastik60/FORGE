/**
 * Forge Rest Timer Overlay
 * 
 * Floating rest timer with circular progress indicator.
 * Shows over the workout tracker when a set is completed.
 * 
 * Features:
 * - Circular progress ring
 * - Configurable duration
 * - Skip/Add time buttons
 * - Haptic feedback on completion
 * - Auto-dismiss when timer hits zero
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

const RestTimerOverlay = ({
  duration,
  remaining,
  isRunning,
  onSkip,
  onAddTime,
  onStop,
}) => {
  const progress = duration > 0 ? (duration - remaining) / duration : 0;
  const percentage = Math.round(progress * 100);
  const radius = 50;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress * circumference);

  // Haptic feedback when timer completes
  const hasVibrated = useRef(false);
  useEffect(() => {
    if (remaining === 0 && isRunning && !hasVibrated.current) {
      Vibration.vibrate([0, 500, 200, 500]);
      hasVibrated.current = true;
    }
    if (remaining > 0) {
      hasVibrated.current = false;
    }
  }, [remaining, isRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isRunning && remaining === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <View style={styles.timerContainer}>
          {/* Circular Progress */}
          <View style={styles.circleContainer}>
            <svg width={radius * 2 + strokeWidth * 2} height={radius * 2 + strokeWidth * 2} viewBox={`0 0 ${radius * 2 + strokeWidth * 2} ${radius * 2 + strokeWidth * 2}`}>
              {/* Background circle */}
              <circle
                cx={radius + strokeWidth}
                cy={radius + strokeWidth}
                r={radius}
                fill="none"
                stroke={colors.background.tertiary}
                strokeWidth={strokeWidth}
              />
              {/* Progress circle */}
              <circle
                cx={radius + strokeWidth}
                cy={radius + strokeWidth}
                r={radius}
                fill="none"
                stroke={colors.brand.primary}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform={`rotate(-90 ${radius + strokeWidth} ${radius + strokeWidth})`}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{formatTime(remaining)}</Text>
              <Text style={styles.timeLabel}>rest</Text>
            </View>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            <TouchableOpacity onPress={onSkip} style={styles.controlButton}>
              <Text style={styles.controlText}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onAddTime(30)} style={styles.controlButton}>
              <Text style={styles.controlText}>+30s</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onAddTime(60)} style={styles.controlButton}>
              <Text style={styles.controlText}>+1m</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onStop} style={[styles.controlButton, styles.stopButton]}>
              <Text style={[styles.controlText, styles.stopText]}>Stop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(10, 10, 15, 0.92)',
    borderRadius: 24,
    padding: spacing.xl,
    alignItems: 'center',
    minWidth: 280,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  timerContainer: {
    alignItems: 'center',
  },
  circleContainer: {
    position: 'relative',
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  timeContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    ...typography.numeric.md,
    color: colors.brand.primary,
  },
  timeLabel: {
    ...typography.label.sm,
    color: colors.text.tertiary,
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  controlButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.md,
    minWidth: 56,
    alignItems: 'center',
  },
  controlText: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  stopButton: {
    backgroundColor: colors.status.errorMuted,
  },
  stopText: {
    color: colors.status.error,
  },
});

export default RestTimerOverlay;
