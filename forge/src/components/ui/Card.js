/**
 * Forge Card Component
 * 
 * Versatile card container with configurable padding, border radius,
 * and press handling. Used throughout the app for content grouping.
 * 
 * Variants: default, elevated, outlined, ghost
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

const CARD_VARIANTS = {
  default: {
    backgroundColor: colors.background.secondary,
    borderColor: 'transparent',
    borderWidth: 0,
  },
  elevated: {
    backgroundColor: colors.background.secondary,
    borderColor: 'transparent',
    borderWidth: 0,
    ...shadows.md,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderColor: colors.border.default,
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    borderWidth: 0,
  },
};

const PADDING_SIZES = {
  none: 0,
  sm: spacing.md,
  md: spacing.lg,
  lg: spacing.xl,
};

export const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  borderRadius = radius.xl,
  onPress = null,
  disabled = false,
  style = {},
  contentStyle = {},
  ...props
}) => {
  const variantStyle = CARD_VARIANTS[variant];
  const paddingValue = PADDING_SIZES[padding];

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        styles.base,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          borderWidth: variantStyle.borderWidth,
          borderRadius,
          ...variantStyle,
        },
        style,
      ]}
      {...props}
    >
      <View style={[{ padding: paddingValue }, contentStyle]}>
        {children}
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
