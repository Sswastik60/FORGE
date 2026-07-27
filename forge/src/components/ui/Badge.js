/**
 * Forge Badge Component
 * 
 * Small status indicator for labels, counts, and states.
 * Used in lists, cards, and navigation.
 * 
 * Variants: default, brand, success, warning, error, info
 * Sizes: sm, md
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';

const BADGE_VARIANTS = {
  default: {
    background: colors.background.elevated,
    text: colors.text.secondary,
  },
  brand: {
    background: colors.brand.muted,
    text: colors.brand.primary,
  },
  success: {
    background: colors.status.successMuted,
    text: colors.status.success,
  },
  warning: {
    background: colors.status.warningMuted,
    text: colors.status.warning,
  },
  error: {
    background: colors.status.errorMuted,
    text: colors.status.error,
  },
  info: {
    background: colors.status.infoMuted,
    text: colors.status.info,
  },
};

const BADGE_SIZES = {
  sm: { paddingVertical: 2, paddingHorizontal: spacing.sm, fontSize: typography.label.sm.fontSize },
  md: { paddingVertical: 4, paddingHorizontal: spacing.md, fontSize: typography.label.md.fontSize },
};

export const Badge = ({
  children,
  variant = 'default',
  size = 'sm',
  style = {},
}) => {
  const variantStyle = BADGE_VARIANTS[variant];
  const sizeStyle = BADGE_SIZES[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: variantStyle.background,
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: variantStyle.text,
            fontSize: sizeStyle.fontSize,
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '500',
  },
});
