import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function LoggingScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Local Logging</ThemedText>
        <ThemedText>SQLite session capture and sensor logging UI.</ThemedText>
      </View>

      <Section title="Active Session">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Session ID" value="AERO-2026-051" helper="Auto-started" icon="label" />
          <InfoCard label="GPS Track" value="2 sec" helper="Sampling interval" icon="timeline" />
          <InfoCard label="Sensors" value="1 Hz" helper="NDVI / Thermal" icon="sensors" />
          <InfoCard label="Storage" value="12 MB" helper="Local cache" icon="storage" />
        </View>
      </Section>

      <PlaceholderPanel
        title="Schema Preview"
        description="sessions, gps_tracks, sensor_readings tables."
        height={150}
      />
    </Screen>
  );
}
