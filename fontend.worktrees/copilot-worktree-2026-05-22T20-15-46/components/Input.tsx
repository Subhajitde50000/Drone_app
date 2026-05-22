/**
 * AeroCommand Input Component
 * Text input field with consistent styling
 */

import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Spacing } from '@/constants/spacing';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
  maxLength?: number;
  keyboardType?: 'default' | 'number-pad' | 'decimal-pad' | 'numeric' | 'email-address' | 'phone-pad';
  style?: TextStyle;
}

const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      value,
      onChangeText,
      placeholder,
      label,
      error,
      disabled = false,
      multiline = false,
      maxLength,
      keyboardType = 'default',
      style,
    },
    ref
  ) => {
    const styles = getStyles(!!error, disabled);

    return (
      <View style={styles.wrapper}>
        {label && <Text style={styles.label}>{label}</Text>}
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          editable={!disabled}
          multiline={multiline}
          maxLength={maxLength}
          keyboardType={keyboardType}
          style={[styles.input, style]}
          placeholderTextColor={Colors.semantic.textTertiary}
        />
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }
);

Input.displayName = 'Input';

function getStyles(hasError: boolean, disabled: boolean) {
  return StyleSheet.create({
    wrapper: {
      marginBottom: Spacing.md,
    } as ViewStyle,
    label: {
      fontSize: Typography.variants.label.size,
      fontWeight: Typography.variants.label.weight as any,
      color: Colors.semantic.textPrimary,
      marginBottom: Spacing.sm,
    } as TextStyle,
    input: {
      fontSize: Typography.variants.body.size,
      fontWeight: Typography.variants.body.weight as any,
      borderWidth: 1,
      borderColor: hasError ? Colors.error.main : Colors.semantic.border,
      borderRadius: Spacing.borderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      color: Colors.semantic.textPrimary,
      backgroundColor: disabled ? Colors.semantic.backgroundAlt : Colors.semantic.surface,
      opacity: disabled ? 0.6 : 1,
    } as TextStyle,
    errorText: {
      fontSize: Typography.variants.caption.size,
      fontWeight: Typography.variants.caption.weight as any,
      color: Colors.error.main,
      marginTop: Spacing.xs,
    } as TextStyle,
  });
}

export default Input;
