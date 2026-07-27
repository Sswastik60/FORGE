/**
 * Forge Button Component
 * 
 * Premium button with multiple variants, sizes, and states.
 * Supports loading, disabled, and icon adornments.
 * 
 * Variants: primary, secondary, ghost, danger, outline
 * Sizes: sm, md, lg
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';

const VARIANTS = {
  primary: {
    background: colors.brand.primary,
    text: colors.text.inverse,
    border: 'transparent',
    pressedBg: colors.brand.secondary,
  },
  secondary: {
    background: colors.background.elevated,
    text: colors.text.primary,
    border: colors.border.default,
    pressedBg: colors.background.tertiary,
  },
  ghost: {
    background: 'transparent',
    text: colors.text.secondary,
    border: 'transparent',
    pressedBg: colors.background.tertiary,
  },
  danger: {
    background: colors.status.errorMuted,
    text: colors.status.error,
    border: 'transparent',
    pressedBg: 'rgba(239,68,68,0.25)',
  },
  outline: {
    background: 'transparent',
    text: colors.brand.primary,
    border: colors.brand.primary,
    pressedBg: colors.brand.muted,
  },
};

const SIZES = {
  sm: { height: 36, paddingHorizontal: spacing.lg, fontSize: typography.label.md.fontSize },
  md: { height: 48, paddingHorizontal: spacing.xl, fontSize: typography.body.md.fontSize },
  lg: { height: 56, paddingHorizontal: spacing['2xl'], fontSize: typography.body.lg.fontSize },
};

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon = null,
  rightIcon = null,
  fullWidth = false,
  style = {},
  textStyle = {},
  ...props
}) => {
  const variantStyles = VARIANTS[variant];
  const sizeStyles = SIZES[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.base,
        {
          backgroundColor: variantStyles.background,
          borderColor: variantStyles.border,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          height: sizeStyles.height,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          width: fullWidth ? '100%' : undefined,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variantStyles.text}
        />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <Text
            style={[
              styles.text,
              {
                color: variantStyles.text,
                fontSize: sizeStyles.fontSize,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
});
