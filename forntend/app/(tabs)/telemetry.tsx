import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ComponentProps } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

type EventItem = {
  time: string;
  title: string;
  detail: string;
  icon: ComponentProps<typeof MaterialIcons>['name'];
  color: string;
};

export default function TelemetryScreen() {
  const accent = useThemeColor({ light: '#0A7EA4', dark: '#7CD4F7' }, 'tint');
  const warning = useThemeColor({ light: '#D97706', dark: '#FBBF24' }, 'tint');
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const surface = useThemeColor({ light: '#EEF3F7', dark: '#1F2328' }, 'background');
  const borderColor = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');

  const events: EventItem[] = [
    {
      time: '14:32',
      title: 'Home point updated',
      detail: 'Return-to-home set to current location.',
      icon: 'flag',
      color: accent,
    },
    {
      time: '14:28',
      title: 'Wind advisory',
      detail: 'Moderate gusts detected at 6 m/s.',
      icon: 'air',
      color: warning,
    },
    {
      time: '14:21',
      title: 'Obstacle detected',
      detail: 'Front sensors engaged, speed reduced.',
      icon: 'sensors',
      color: warning,
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText type="title">Telemetry</ThemedText>
          <ThemedText style={[styles.subtitle, { color: muted }]}>
            Live flight metrics and system health
          </ThemedText>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Live Metrics
        </ThemedText>
        <View style={styles.cardGrid}>
          <InfoCard label="Altitude" value="64 m" helper="AGL" icon="height" />
          <InfoCard label="Speed" value="12.4 m/s" helper="Ground" icon="speed" />
          <InfoCard label="Heading" value="128°" helper="SE" icon="explore" />
          <InfoCard label="Vertical" value="1.2 m/s" helper="Climb" icon="north" />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Signal & System
        </ThemedText>
        <View style={styles.cardGrid}>
          <InfoCard label="Battery" value="82%" helper="Voltage 15.6V" icon="battery-full" />
          <InfoCard label="Satellites" value="18" helper="GPS + GLONASS" icon="gps-fixed" />
          <InfoCard label="Remote Link" value="Strong" helper="-62 dBm" icon="network-cell" />
          <InfoCard label="Vision" value="Clear" helper="Sensors OK" icon="visibility" />
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Flight Log
        </ThemedText>
        <View style={styles.eventList}>
          {events.map((event) => (
            <View key={`${event.time}-${event.title}`} style={[styles.eventItem, { backgroundColor: surface, borderColor }]}>
              <View style={styles.eventIcon}>
                <MaterialIcons name={event.icon} size={18} color={event.color} />
              </View>
              <View style={styles.eventBody}>
                <View style={styles.eventHeader}>
                  <ThemedText type="defaultSemiBold">{event.title}</ThemedText>
                  <ThemedText style={[styles.eventTime, { color: muted }]}>{event.time}</ThemedText>
                </View>
                <ThemedText style={[styles.eventDetail, { color: muted }]}>
                  {event.detail}
                </ThemedText>
              </View>
            </View>
          ))}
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
  sectionTitle: {
    marginTop: 18,
    marginBottom: 12,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  eventList: {
    gap: 12,
  },
  eventItem: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
  },
  eventIcon: {
    height: 34,
    width: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(10,126,164,0.1)',
  },
  eventBody: {
    flex: 1,
    gap: 6,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eventTime: {
    fontSize: 12,
  },
  eventDetail: {
    fontSize: 13,
  },
});
