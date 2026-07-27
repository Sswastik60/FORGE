import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';

/**
 * PRModal
 * 
 * Celebration modal shown when user hits a personal record.
 * Animated scale-in with PR details.
 * 
 * Props:
 * - visible: boolean
 * - pr: { type, value, previousValue, exerciseName }
 * - onClose: callback
 */
export const PRModal = ({ visible, pr, onClose }) => {
  const scaleAnim = React.useRef(new Animated.Value(0)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      opacityAnim.setValue(0);
    }
  }, [visible]);

  if (!pr) return null;

  const getPRLabel = () => {
    switch (pr.type) {
      case 'weight': return 'New Weight PR!';
      case 'reps': return 'New Reps PR!';
      case 'volume': return 'New Volume PR!';
      case 'first': return 'First Time!';
      default: return 'Personal Record!';
    }
  };

  const getPRValue = () => {
    switch (pr.type) {
      case 'weight': return `${pr.value} lbs`;
      case 'reps': return `${pr.value} reps`;
      case 'volume': return `${pr.value.toLocaleString()} vol`;
      case 'first': return 'Welcome!';
      default: return `${pr.value}`;
    }
  };

  const improvement = pr.previousValue 
    ? `+${((pr.value - pr.previousValue) / pr.previousValue * 100).toFixed(0)}%`
    : null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.content,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.title}>{getPRLabel()}</Text>
          <Text style={styles.exerciseName}>{pr.exerciseName}</Text>
          <Text style={styles.value}>{getPRValue()}</Text>

          {improvement && (
            <View style={styles.improvementBadge}>
              <Text style={styles.improvementText}>{improvement}</Text>
            </View>
          )}

          {pr.previousValue && pr.type !== 'first' && (
            <Text style={styles.previous}>
              Previous best: {pr.previousValue} {pr.type === 'weight' ? 'lbs' : pr.type === 'reps' ? 'reps' : ''}
            </Text>
          )}

          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Keep Crushing It 💪</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  content: {
    backgroundColor: colors.background.secondary,
    borderRadius: radius['2xl'],
    padding: spacing['3xl'],
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    borderWidth: 2,
    borderColor: colors.brand.primary,
  },
  trophy: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.heading.lg,
    color: colors.brand.primary,
    marginBottom: spacing.sm,
  },
  exerciseName: {
    ...typography.body.md,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  value: {
    ...typography.numeric.lg,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  improvementBadge: {
    backgroundColor: colors.status.successMuted,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  improvementText: {
    ...typography.label.md,
    color: colors.status.success,
    fontWeight: '700',
  },
  previous: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    marginBottom: spacing.lg,
  },
  button: {
    backgroundColor: colors.brand.primary,
    paddingHorizontal: spacing['2xl'],
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    ...typography.body.md,
    color: colors.text.inverse,
    fontWeight: '600',
  },
});
