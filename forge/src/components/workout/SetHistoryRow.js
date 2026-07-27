/**
 * Forge Set History Row
 * 
 * Displays the last workout's sets for the current exercise.
 * Helps users remember what they lifted last time.
 * 
 * Features:
 * - Shows weight, reps, and RPE from last session
 * - Highlights PRs
 * - Collapsible
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, radius } from '../../theme';
import { Badge } from '../ui';

const SetHistoryRow = ({ exerciseId, history }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!history || history.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No previous data for this exercise</Text>
      </View>
    );
  }

  const lastSession = history[0];
  const sessionDate = new Date(lastSession.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setIsExpanded(!isExpanded)}
        style={styles.header}
      >
        <Text style={styles.headerText}>Last Session: {sessionDate}</Text>
        <Text style={styles.toggleText}>{isExpanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.setsContainer}>
          <View style={styles.setHeaders}>
            <Text style={styles.headerLabel}>Set</Text>
            <Text style={styles.headerLabel}>Weight</Text>
            <Text style={styles.headerLabel}>Reps</Text>
            <Text style={styles.headerLabel}>RPE</Text>
          </View>
          {lastSession.sets.map((set, index) => (
            <View key={index} style={styles.setRow}>
              <Text style={styles.setText}>{index + 1}</Text>
              <Text style={styles.setText}>{set.weight || '-'} lbs</Text>
              <Text style={styles.setText}>{set.reps || '-'}</Text>
              <Text style={styles.setText}>{set.rpe || '-'}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.tertiary,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  toggleText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
  },
  setsContainer: {
    marginTop: spacing.sm,
  },
  setHeaders: {
    flexDirection: 'row',
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.subtle,
    marginBottom: spacing.xs,
  },
  headerLabel: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    flex: 1,
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    paddingVertical: spacing.xs,
  },
  setText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    flex: 1,
    textAlign: 'center',
  },
  emptyText: {
    ...typography.body.sm,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
});

export default SetHistoryRow;
