/**
 * Forge Skeleton Loader Component
 * 
 * Placeholder loading state with shimmer animation.
 * Used while data is loading to prevent layout shift.
 * 
 * Variants: text, circle, rectangle, card
 */

import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { radius } from '../../theme/spacing';

export const Skeleton = ({
  variant = 'text',
  width = '100%',
  height = 16,
  borderRadius: customRadius,
  style = {},
}) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const translateX = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-300, 300],
  });

  const getBorderRadius = () => {
    if (customRadius !== undefined) return customRadius;
    switch (variant) {
      case 'circle': return 9999;
      case 'card': return radius.xl;
      case 'rectangle': return radius.md;
      default: return radius.sm;
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height: variant === 'circle' ? width : height,
          borderRadius: getBorderRadius(),
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.shimmer,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  );
};

export const SkeletonCard = ({ style = {} }) => (
  <View style={[styles.cardContainer, style]}>
    <Skeleton variant="text" width="60%" height={20} style={styles.cardItem} />
    <Skeleton variant="text" width="40%" height={14} style={styles.cardItem} />
    <Skeleton variant="text" width="80%" height={14} style={styles.cardItem} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.tertiary,
    overflow: 'hidden',
  },
  shimmer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  cardContainer: {
    backgroundColor: colors.background.secondary,
    borderRadius: radius.xl,
    padding: 16,
  },
  cardItem: {
    marginBottom: 12,
  },
});
