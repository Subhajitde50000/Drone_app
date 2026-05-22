/**
 * AeroCommand Card Component
 * Container for grouped content with consistent styling
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: number;
  style?: ViewStyle;
}

const Card = React.forwardRef<View, CardProps>(
  ({ children, variant = 'default', padding = Spacing.md, style }, ref) => {
    const styles = getStyles(variant, padding);

    return (
      <View ref={ref} style={[styles.container, style]}>
        {children}
      </View>
    );
  }
);

Card.displayName = 'Card';

function getStyles(variant: 'default' | 'elevated' | 'outlined', padding: number) {
  const baseStyles = {
    container: {
      backgroundColor: Colors.semantic.surface,
      borderRadius: Spacing.borderRadius.lg,
      padding,
    } as ViewStyle,
  };

  const variantStyles = {
    default: {
      ...Spacing.shadows.sm,
    } as ViewStyle,
    elevated: {
      ...Spacing.shadows.lg,
    } as ViewStyle,
    outlined: {
      borderWidth: 1,
      borderColor: Colors.semantic.border,
    } as ViewStyle,
  };

  return StyleSheet.create({
    container: {
      ...baseStyles.container,
      ...variantStyles[variant],
    } as ViewStyle,
  });
}

export default Card;
