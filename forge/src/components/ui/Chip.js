/**
 * Forge Chip Component
 * 
 * Interactive tag/filter element. Can be selected/deselected.
 * Used for exercise categories, muscle groups, filters.
 * 
 * Variants: default, active
 * Sizes: sm, md
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, radius } from '../../theme/spacing';

export const Chip = ({
  label,
  selected = false,
  onPress,
  disabled = false,
  size = 'md',
  style = {},
}) => {
  const isSmall = size === 'sm';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.brand.primary : colors.background.tertiary,
          borderColor: selected ? colors.brand.primary : colors.border.default,
          paddingVertical: isSmall ? spacing.xs : spacing.sm,
          paddingHorizontal: isSmall ? spacing.md : spacing.lg,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: selected ? colors.text.inverse : colors.text.secondary,
            fontSize: isSmall ? typography.label.sm.fontSize : typography.label.md.fontSize,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '500',
  },
});
