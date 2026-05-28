import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function CoreScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Core Systems</ThemedText>
        <ThemedText>Foundation features shared by every mission module.</ThemedText>
      </View>

      <Section title="Connection & Detection">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Auto-Detection Flow"
            description="Searching, pairing, and module selection UI."
            icon="sensors"
            href="/core/connection"
            tag="Phase 1"
          />
        </View>
      </Section>

      <Section title="Mapping">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Live Map"
            description="Mapbox view with drone marker and path trail."
            icon="map"
            href="/core/map"
            tag="Phase 1"
          />
        </View>
      </Section>

      <Section title="Telemetry & Safety">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Telemetry Bar"
            description="Battery, altitude, speed, GPS, flight mode."
            icon="speed"
            href="/core/telemetry"
            tag="Phase 1"
          />
          <FeatureCard
            title="Safety Panel"
            description="RTH, hold, emergency stop, geofence status."
            icon="security"
            href="/core/safety"
            tag="Phase 1"
          />
        </View>
      </Section>

      <Section title="Data & Sessions">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Local Logging"
            description="SQLite schemas, GPS and sensor sampling."
            icon="storage"
            href="/core/logging"
            tag="Phase 1"
          />
          <FeatureCard
            title="Session List"
            description="Mission history and map replay view."
            icon="history"
            href="/core/sessions"
            tag="Phase 1"
          />
        </View>
      </Section>
    </Screen>
  );
}
