import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type PlaceholderPanelProps = {
  title: string;
  description?: string;
  height?: number;
  children?: ReactNode;
};

export function PlaceholderPanel({ title, description, height = 180, children }: PlaceholderPanelProps) {
  const borderColor = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');
  const background = useThemeColor({ light: '#F8FAFC', dark: '#15171C' }, 'background');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');

  return (
    <ThemedView style={[styles.panel, { borderColor, backgroundColor: background, minHeight: height }]}>
      <View style={styles.header}>
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
        {description ? <ThemedText style={{ color: muted }}>{description}</ThemedText> : null}
      </View>
      {children ? <View style={styles.body}>{children}</View> : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  header: {
    gap: 6,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
