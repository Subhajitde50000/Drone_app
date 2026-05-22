/**
 * AeroCommand Button Component
 * Primary interactive element for the app
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Spacing } from '@/constants/spacing';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button = React.forwardRef<TouchableOpacity, ButtonProps>(
  (
    {
      onPress,
      title,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      fullWidth = false,
      icon,
      style,
      textStyle,
    },
    ref
  ) => {
    const styles = getStyles(variant, size, disabled, fullWidth);

    return (
      <TouchableOpacity
        ref={ref}
        onPress={onPress}
        disabled={disabled || loading}
        style={[styles.container, style]}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator
            color={getTextColor(variant, disabled)}
            size="small"
          />
        ) : (
          <>
            {icon && <Text style={styles.icon}>{icon}</Text>}
            <Text style={[styles.text, textStyle]}>{title}</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

function getStyles(variant: ButtonVariant, size: ButtonSize, disabled: boolean, fullWidth: boolean) {
  const baseStyles = {
    container: {
      flexDirection: 'row' as const,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: Spacing.borderRadius.md,
      gap: Spacing.xs,
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled ? 0.5 : 1,
    } as ViewStyle,
  };

  const sizeStyles = {
    sm: {
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
    },
    md: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
    },
    lg: {
      paddingVertical: Spacing.lg,
      paddingHorizontal: Spacing.xl,
    },
  };

  const variantStyles = {
    primary: {
      backgroundColor: Colors.primary[500],
    },
    secondary: {
      backgroundColor: Colors.secondary[200],
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: Colors.primary[500],
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    danger: {
      backgroundColor: Colors.error.main,
    },
  };

  return StyleSheet.create({
    container: {
      ...baseStyles.container,
      ...sizeStyles[size],
      ...variantStyles[variant],
    } as ViewStyle,
    text: {
      fontSize: Typography.variants.button.size,
      fontWeight: Typography.variants.button.weight as any,
      color: getTextColor(variant, disabled),
    } as TextStyle,
    icon: {
      fontSize: Typography.variants.button.size + 4,
    } as TextStyle,
  });
}

function getTextColor(variant: ButtonVariant, disabled: boolean): string {
  if (disabled) return Colors.secondary[400];

  switch (variant) {
    case 'primary':
    case 'danger':
      return Colors.semantic.textInverse;
    case 'secondary':
    case 'outline':
    case 'ghost':
    default:
      return Colors.semantic.textPrimary;
  }
}

export default Button;
