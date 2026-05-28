import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ComponentProps } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type InfoCardProps = {
  label: string;
  value: string;
  helper?: string;
  icon?: ComponentProps<typeof MaterialIcons>['name'];
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function InfoCard({ label, value, helper, icon, iconColor, style }: InfoCardProps) {
  const backgroundColor = useThemeColor({ light: '#F5F7FB', dark: '#1E2024' }, 'background');
  const borderColor = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const iconTint = iconColor ?? muted;

  return (
    <ThemedView style={[styles.card, { backgroundColor, borderColor }, style]}>
      <View style={styles.header}>
        {icon ? <MaterialIcons name={icon} size={18} color={iconTint} /> : null}
        <ThemedText type="defaultSemiBold" style={styles.label}>
          {label}
        </ThemedText>
      </View>
      <ThemedText type="subtitle" style={styles.value}>
        {value}
      </ThemedText>
      {helper ? (
        <ThemedText style={[styles.helper, { color: muted }]}>{helper}</ThemedText>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 13,
  },
  value: {
    marginTop: 6,
  },
  helper: {
    marginTop: 4,
    fontSize: 12,
  },
});
