import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\theme';
import { ScreenWrapper, SectionHeader, EmptyState } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\common';
import { Button, Card, Badge } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\ui';
import { useWorkoutStore } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\stores';

export default function WorkoutsScreen() {
  const router = useRouter();
  const templates = useWorkoutStore((state) => state.templates);
  const history = useWorkoutStore((state) => state.history);
  const startWorkout = useWorkoutStore((state) => state.startWorkout);
  const deleteTemplate = useWorkoutStore((state) => state.deleteTemplate);
  const duplicateTemplate = useWorkoutStore((state) => state.duplicateTemplate);
  const saveTemplate = useWorkoutStore((state) => state.saveTemplate);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleQuickStart = () => {
    startWorkout({ name: 'Quick Workout', exercises: [] });
    router.push('/workout/tracker');
  };

  const handleStartTemplate = (template) => {
    startWorkout(template);
    router.push('/workout/tracker');
  };

  const handleDeleteTemplate = (templateId, templateName) => {
    Alert.alert(
      'Delete Template',
      `Are you sure you want to delete "${templateName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteTemplate(templateId)
        },
      ]
    );
  };

  const handleDuplicateTemplate = (templateId) => {
    duplicateTemplate(templateId);
  };

  const handleSaveCurrentAsTemplate = () => {
    // This would be called from the workout tracker in a real app
    // For now, we'll create a demo template
    saveTemplate({
      name: 'Push Day A',
      description: 'Chest, shoulders, triceps focus',
      exercises: [
        { id: 'bench_press', name: 'Bench Press', category: 'push', equipment: 'barbell' },
        { id: 'overhead_press', name: 'Overhead Press', category: 'push', equipment: 'barbell' },
        { id: 'incline_dumbbell_press', name: 'Incline Dumbbell Press', category: 'push', equipment: 'dumbbell' },
        { id: 'tricep_pushdown', name: 'Tricep Pushdown', category: 'push', equipment: 'cable' },
      ],
    });
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.title}>Workouts</Text>
        <TouchableOpacity onPress={() => router.push('/workout/builder')}>
          <Text style={styles.addButton}>+ New</Text>
        </TouchableOpacity>
      </View>

      <Button
        title="Quick Start Empty Workout"
        onPress={handleQuickStart}
        variant="primary"
        size="lg"
        fullWidth
        style={styles.quickStartButton}
      />

      {/* Templates Section */}
      <SectionHeader 
        title="My Templates" 
        actionLabel="Create" 
        onAction={() => router.push('/workout/builder')} 
      />

      {templates.length === 0 ? (
        <EmptyState
          title="No Templates Yet"
          description="Create your first workout template to get started quickly."
          actionLabel="Create Template"
          onAction={() => router.push('/workout/builder')}
        />
      ) : (
        templates.map((template) => (
          <Card
            key={template.id}
            variant="default"
            padding="md"
            style={styles.templateCard}
          >
            <TouchableOpacity
              onPress={() => handleStartTemplate(template)}
              onLongPress={() => setSelectedTemplate(selectedTemplate === template.id ? null : template.id)}
            >
              <View style={styles.templateHeader}>
                <View style={styles.templateInfo}>
                  <Text style={styles.templateName}>{template.name}</Text>
                  {template.description ? (
                    <Text style={styles.templateDesc}>{template.description}</Text>
                  ) : null}
                  <Text style={styles.templateMeta}>
                    {template.exercises?.length || 0} exercises • Created {new Date(template.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <Badge variant="brand">Start</Badge>
              </View>
            </TouchableOpacity>

            {/* Template Actions */}
            {selectedTemplate === template.id && (
              <View style={styles.templateActions}>
                <TouchableOpacity 
                  onPress={() => handleDuplicateTemplate(template.id)}
                  style={styles.actionButton}
                >
                  <Text style={styles.actionText}>Duplicate</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => handleDeleteTemplate(template.id, template.name)}
                  style={[styles.actionButton, styles.deleteButton]}
                >
                  <Text style={[styles.actionText, styles.deleteText]}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>
        ))
      )}

      {/* Demo Template Button (for testing) */}
      {templates.length === 0 && (
        <Button
          title="Create Demo Template"
          onPress={handleSaveCurrentAsTemplate}
          variant="secondary"
          size="sm"
          style={styles.demoButton}
        />
      )}

      {/* History Section */}
      <SectionHeader title="History" actionLabel="View All" onAction={() => {}} />
      {history.length === 0 ? (
        <EmptyState
          title="No Workouts Yet"
          description="Complete your first workout to see it here."
          actionLabel="Start Workout"
          onAction={handleQuickStart}
        />
      ) : (
        history.slice(0, 5).map((workout) => (
          <Card
            key={workout.id}
            variant="default"
            padding="md"
            style={styles.historyCard}
          >
            <View style={styles.historyRow}>
              <View>
                <Text style={styles.historyName}>{workout.name}</Text>
                <Text style={styles.historyDate}>
                  {new Date(workout.endedAt).toLocaleDateString()} • {Math.round(workout.duration / 60000)} min • {workout.exercises.length} exercises
                </Text>
              </View>
              <Badge variant="success">Done</Badge>
            </View>
          </Card>
        ))
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.heading.xl,
    color: colors.text.primary,
  },
  addButton: {
    ...typography.heading.sm,
    color: colors.brand.primary,
  },
  quickStartButton: {
    marginBottom: spacing.lg,
  },
  templateCard: {
    marginBottom: spacing.sm,
  },
  templateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  templateInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  templateName: {
    ...typography.body.md,
    color: colors.text.primary,
    fontWeight: '600',
  },
  templateDesc: {
    ...typography.body.sm,
    color: colors.text.secondary,
    marginTop: 2,
  },
  templateMeta: {
    ...typography.label.sm,
    color: colors.text.quaternary,
    marginTop: 4,
  },
  templateActions: {
    flexDirection: 'row',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background.tertiary,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionText: {
    ...typography.label.md,
    color: colors.text.secondary,
  },
  deleteButton: {
    backgroundColor: colors.status.errorMuted,
  },
  deleteText: {
    color: colors.status.error,
  },
  demoButton: {
    marginBottom: spacing.lg,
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
});
