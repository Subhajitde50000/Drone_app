import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type ActionButtonProps = {
  label: string;
  icon: ComponentProps<typeof MaterialIcons>['name'];
  backgroundColor: string;
  textColor: string;
  iconColor?: string;
  borderColor?: string;
};

function ActionButton({
  label,
  icon,
  backgroundColor,
  textColor,
  iconColor,
  borderColor,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.actionButton,
        {
          backgroundColor,
          borderColor: borderColor ?? backgroundColor,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <MaterialIcons name={icon} size={20} color={iconColor ?? textColor} />
      <ThemedText style={[styles.actionLabel, { color: textColor }]}>{label}</ThemedText>
    </Pressable>
  );
}

type ControlButtonProps = {
  label: string;
  icon: ComponentProps<typeof MaterialIcons>['name'];
};

function ControlButton({ label, icon }: ControlButtonProps) {
  const surface = useThemeColor({ light: '#EEF3F7', dark: '#1F2328' }, 'background');
  const borderColor = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.controlButton,
        { backgroundColor: surface, borderColor, opacity: pressed ? 0.8 : 1 },
      ]}>
      <MaterialIcons name={icon} size={18} color={muted} />
      <ThemedText style={styles.controlLabel}>{label}</ThemedText>
    </Pressable>
  );
}

export default function ControlScreen() {
  const accent = useThemeColor({ light: '#0A7EA4', dark: '#7CD4F7' }, 'tint');
  const danger = useThemeColor({ light: '#D14343', dark: '#FF7A7A' }, 'tint');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const surface = useThemeColor({ light: '#EEF3F7', dark: '#1F2328' }, 'background');

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText type="title">DJI Drone Control</ThemedText>
          <ThemedText style={[styles.subtitle, { color: muted }]}>
            Connected • Mavic Air 2 • 2.4 km
          </ThemedText>
        </View>

        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">Flight Status</ThemedText>
          <View style={[styles.statusBadge, { backgroundColor: accent }]}>
            <ThemedText style={styles.statusText}>In Flight</ThemedText>
          </View>
        </View>

        <View style={styles.cardGrid}>
          <InfoCard label="Battery" value="82%" helper="18 min left" icon="battery-full" />
          <InfoCard label="Altitude" value="64 m" helper="Max 120 m" icon="height" />
          <InfoCard label="Speed" value="12.4 m/s" helper="Wind 4 m/s" icon="speed" />
          <InfoCard label="GPS" value="18 sats" helper="Signal strong" icon="gps-fixed" />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Quick Actions
        </ThemedText>
        <View style={styles.actionRow}>
          <ActionButton
            label="Take Off"
            icon="flight-takeoff"
            backgroundColor={accent}
            textColor="#FFFFFF"
          />
          <ActionButton
            label="Land"
            icon="flight-land"
            backgroundColor={danger}
            textColor="#FFFFFF"
          />
          <ActionButton
            label="Return Home"
            icon="home"
            backgroundColor={surface}
            textColor={accent}
            iconColor={accent}
            borderColor={accent}
          />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Manual Controls
        </ThemedText>
        <View style={styles.controlGrid}>
          <ControlButton label="Forward" icon="north" />
          <ControlButton label="Up" icon="arrow-upward" />
          <ControlButton label="Back" icon="south" />
          <ControlButton label="Left" icon="west" />
          <ControlButton label="Hover" icon="pause" />
          <ControlButton label="Right" icon="east" />
          <ControlButton label="Rotate L" icon="rotate-left" />
          <ControlButton label="Descend" icon="arrow-downward" />
          <ControlButton label="Rotate R" icon="rotate-right" />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Flight Modes
        </ThemedText>
        <View style={styles.modeRow}>
          <View style={[styles.modePill, { backgroundColor: accent }]}>
            <ThemedText style={styles.modeTextActive}>Normal</ThemedText>
          </View>
          <View style={[styles.modePill, { backgroundColor: surface, borderColor: accent }]}>
            <ThemedText style={[styles.modeText, { color: accent }]}>Cine</ThemedText>
          </View>
          <View style={[styles.modePill, { backgroundColor: surface, borderColor: accent }]}>
            <ThemedText style={[styles.modeText, { color: accent }]}>Sport</ThemedText>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    gap: 6,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    minWidth: 140,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  controlGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  controlButton: {
    flexBasis: '30%',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    gap: 6,
  },
  controlLabel: {
    fontSize: 12,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modePill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
  },
  modeTextActive: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  modeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
