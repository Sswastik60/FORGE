/**
 * Forge Screen Wrapper
 * 
 * Wraps every screen with consistent safe area handling,
 * background color, and scroll behavior.
 * 
 * Features:
 * - Safe area insets (top/bottom)
 * - Scrollable content with keyboard avoidance
 * - Pull-to-refresh support
 * - Loading overlay
 */

import React from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const ScreenWrapper = ({
  children,
  scrollable = true,
  refreshable = false,
  onRefresh,
  refreshing = false,
  keyboardAvoiding = true,
  style = {},
  contentStyle = {},
}) => {
  const Wrapper = scrollable ? ScrollView : View;
  const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : 'height';

  const content = (
    <Wrapper
      style={[styles.container, style]}
      contentContainerStyle={[
        styles.contentContainer,
        !scrollable && styles.nonScrollable,
        contentStyle,
      ]}
      showsVerticalScrollIndicator={false}
      refreshControl={
        refreshable ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.brand.primary}
            colors={[colors.brand.primary]}
          />
        ) : undefined
      }
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </Wrapper>
  );

  if (keyboardAvoiding && scrollable) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView
          behavior={keyboardBehavior}
          style={styles.keyboardView}
        >
          {content}
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  nonScrollable: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
});
