/**
 * Forge PR Badge
 * 
 * Celebrates a new personal record with visual flair.
 * Shows in the workout tracker when a set beats previous PR.
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Vibration } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

const PRBadge = ({ type, value, visible }) => {
  const scaleAnim = new Animated.Value(0);
  const opacityAnim = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      Vibration.vibrate([0, 300, 100, 300]);
      Animated.sequence([
        Animated.parallel([
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 4,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(2000),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  const typeLabels = {
    weight: 'New Weight PR!',
    reps: 'New Reps PR!',
    volume: 'New Volume PR!',
    orm: 'New 1RM PR!',
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        },
      ]}
    >
      <Text style={styles.icon}>🏆</Text>
      <Text style={styles.label}>{typeLabels[type] || 'New PR!'}</Text>
      <Text style={styles.value}>{value}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '30%',
    left: '10%',
    right: '10%',
    backgroundColor: colors.status.successMuted,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.status.success,
    zIndex: 2000,
  },
  icon: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.heading.sm,
    color: colors.status.success,
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.numeric.md,
    color: colors.text.primary,
  },
});

export default PRBadge;
