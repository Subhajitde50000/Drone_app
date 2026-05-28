import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type CaptureButtonProps = {
  label: string;
  icon: ComponentProps<typeof MaterialIcons>['name'];
  color: string;
  filled?: boolean;
  compact?: boolean;
};

function CaptureButton({ label, icon, color, filled, compact }: CaptureButtonProps) {
  const surface = useThemeColor({ light: '#EEF3F7', dark: '#1F2328' }, 'background');
  const backgroundColor = filled ? color : surface;
  const textColor = filled ? '#FFFFFF' : color;

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.captureButton,
        compact ? styles.captureButtonCompact : null,
        {
          backgroundColor,
          borderColor: color,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <MaterialIcons name={icon} size={20} color={textColor} />
      <ThemedText style={[styles.captureLabel, { color: textColor }]}>{label}</ThemedText>
    </Pressable>
  );
}

export default function CameraScreen() {
  const accent = useThemeColor({ light: '#0A7EA4', dark: '#7CD4F7' }, 'tint');
  const danger = useThemeColor({ light: '#D14343', dark: '#FF7A7A' }, 'tint');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const previewBorder = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');
  const previewBackground = useThemeColor({ light: '#0F172A', dark: '#050608' }, 'background');
  const surface = useThemeColor({ light: '#EEF3F7', dark: '#1F2328' }, 'background');

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText type="title">Camera</ThemedText>
          <ThemedText style={[styles.subtitle, { color: muted }]}>
            Gimbal stabilized • 4K/30fps
          </ThemedText>
        </View>

        <View style={[styles.preview, { backgroundColor: previewBackground, borderColor: previewBorder }]}>
          <View style={styles.previewTopRow}>
            <View style={styles.previewChip}>
              <ThemedText style={styles.previewChipText}>4K 30</ThemedText>
            </View>
            <View style={styles.previewChip}>
              <ThemedText style={styles.previewChipText}>ISO 100</ThemedText>
            </View>
            <View style={styles.previewChip}>
              <ThemedText style={styles.previewChipText}>ND 8</ThemedText>
            </View>
          </View>

          <View style={styles.previewCenter}>
            <MaterialIcons name="videocam" size={52} color="#E2E8F0" />
            <ThemedText style={styles.previewText}>Live camera feed</ThemedText>
          </View>

          <View style={styles.previewBottomRow}>
            <ThemedText style={styles.previewText}>Rec ready</ThemedText>
            <ThemedText style={styles.previewText}>Storage 34 GB</ThemedText>
          </View>
        </View>

        <View style={styles.captureRow}>
          <CaptureButton label="Photo" icon="photo-camera" color={accent} />
          <CaptureButton label="Record" icon="fiber-manual-record" color={danger} filled />
          <CaptureButton label="Gimbal" icon="tune" color={accent} />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Camera Settings
        </ThemedText>
        <View style={styles.cardGrid}>
          <InfoCard label="Resolution" value="4K" helper="3840×2160" icon="high-quality" />
          <InfoCard label="Frame Rate" value="30 fps" helper="Slow motion off" icon="speed" />
          <InfoCard label="Exposure" value="Auto" helper="1/120 • ISO 100" icon="wb-sunny" />
          <InfoCard label="Storage" value="34 GB" helper="SD card OK" icon="sd-card" />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Gimbal
        </ThemedText>
        <View style={[styles.gimbalPanel, { backgroundColor: surface }]}>
          <View>
            <ThemedText type="defaultSemiBold">Tilt</ThemedText>
            <ThemedText style={[styles.subtitle, { color: muted }]}>-12° • Smooth</ThemedText>
          </View>
          <View style={styles.gimbalButtons}>
            <CaptureButton label="Up" icon="north" color={accent} compact />
            <CaptureButton label="Down" icon="south" color={accent} compact />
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
  preview: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    minHeight: 220,
    justifyContent: 'space-between',
  },
  previewTopRow: {
    flexDirection: 'row',
    gap: 8,
  },
  previewChip: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  previewChipText: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600',
  },
  previewCenter: {
    alignItems: 'center',
    gap: 8,
  },
  previewText: {
    color: '#E2E8F0',
    fontSize: 13,
  },
  previewBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  captureRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 18,
  },
  captureButton: {
    flex: 1,
    minWidth: 120,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  captureButtonCompact: {
    minWidth: 80,
    paddingVertical: 10,
  },
  captureLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gimbalPanel: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gimbalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
});
