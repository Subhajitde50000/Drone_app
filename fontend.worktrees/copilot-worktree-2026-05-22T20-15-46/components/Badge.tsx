/**
 * AeroCommand Badge Component
 * Small tag-like component for labels and status indicators
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Spacing } from '@/constants/spacing';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const Badge = ({ label, variant = 'default', style }: BadgeProps) => {
  const styles = getStyles(variant);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

function getStyles(variant: BadgeVariant) {
  const variantColors = {
    default: { bg: Colors.secondary[100], text: Colors.secondary[800] },
    success: { bg: Colors.success.light, text: Colors.success.dark },
    warning: { bg: Colors.warning.light, text: Colors.warning.dark },
    error: { bg: Colors.error.light, text: Colors.error.dark },
    info: { bg: Colors.info.light, text: Colors.info.dark },
  };

  const { bg, text } = variantColors[variant];

  return StyleSheet.create({
    container: {
      backgroundColor: bg,
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: Spacing.borderRadius.md,
      alignSelf: 'flex-start',
    } as ViewStyle,
    text: {
      fontSize: Typography.variants.labelSmall.size,
      fontWeight: Typography.variants.labelSmall.weight as any,
      color: text,
    } as TextStyle,
  });
}

export default Badge;
