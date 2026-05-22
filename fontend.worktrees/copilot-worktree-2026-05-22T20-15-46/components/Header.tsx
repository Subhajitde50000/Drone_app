/**
 * AeroCommand Header Component
 * App header/navigation bar component
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Spacing } from '@/constants/spacing';

interface HeaderProps {
  title: string;
  subtitle?: string;
  leftAction?: { icon: string; onPress: () => void };
  rightAction?: { icon: string; onPress: () => void };
  style?: ViewStyle;
}

const Header = ({ title, subtitle, leftAction, rightAction, style }: HeaderProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftSection}>
        {leftAction && (
          <TouchableOpacity onPress={leftAction.onPress} style={styles.actionButton}>
            <Text style={styles.actionIcon}>{leftAction.icon}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerSection}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      <View style={styles.rightSection}>
        {rightAction && (
          <TouchableOpacity onPress={rightAction.onPress} style={styles.actionButton}>
            <Text style={styles.actionIcon}>{rightAction.icon}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.semantic.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.semantic.border,
    ...Spacing.shadows.sm,
  } as ViewStyle,
  leftSection: {
    flex: 1,
    justifyContent: 'flex-start',
  } as ViewStyle,
  centerSection: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  rightSection: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,
  title: {
    fontSize: Typography.variants.h4.size,
    fontWeight: Typography.variants.h4.weight as any,
    color: Colors.semantic.textPrimary,
  } as TextStyle,
  subtitle: {
    fontSize: Typography.variants.caption.size,
    fontWeight: Typography.variants.caption.weight as any,
    color: Colors.semantic.textSecondary,
    marginTop: Spacing.xs,
  } as TextStyle,
  actionButton: {
    padding: Spacing.sm,
    borderRadius: Spacing.borderRadius.md,
  } as ViewStyle,
  actionIcon: {
    fontSize: Typography.variants.h4.size,
    color: Colors.primary[500],
  } as TextStyle,
});

export default Header;
