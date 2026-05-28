import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Link, type LinkProps } from 'expo-router';
import { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

type FeatureCardProps = {
  title: string;
  description: string;
  icon: ComponentProps<typeof MaterialIcons>['name'];
  href: LinkProps['href'];
  tag?: string;
};

export function FeatureCard({ title, description, icon, href, tag }: FeatureCardProps) {
  const background = useThemeColor({ light: '#F5F7FB', dark: '#1E2024' }, 'background');
  const border = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const accent = useThemeColor({ light: '#0A7EA4', dark: '#7CD4F7' }, 'tint');

  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: background, borderColor: border, opacity: pressed ? 0.88 : 1 },
        ]}>
        <View style={styles.iconWrap}>
          <MaterialIcons name={icon} size={20} color={accent} />
        </View>
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <ThemedText type="defaultSemiBold">{title}</ThemedText>
            {tag ? (
              <View style={[styles.tag, { borderColor: accent }]}>
                <ThemedText style={[styles.tagText, { color: accent }]}>{tag}</ThemedText>
              </View>
            ) : null}
          </View>
          <ThemedText style={{ color: muted }}>{description}</ThemedText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  iconWrap: {
    height: 36,
    width: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(10,126,164,0.12)',
  },
  body: {
    flex: 1,
    gap: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
