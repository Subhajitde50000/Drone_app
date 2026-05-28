import { StyleSheet, View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { FeatureCard } from '@/components/ui/feature-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HomeScreen() {
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText type="title">AeroCommand</ThemedText>
        <ThemedText style={{ color: muted }}>
          Adaptive drone control suite • UI-only feature map
        </ThemedText>
      </View>

      <View style={styles.cardGrid}>
        <InfoCard label="Active Drone" value="RescueEye" helper="Auto-detected" icon="sensors" />
        <InfoCard label="Connection" value="Searching" helper="Wi-Fi/MAVLink" icon="wifi" />
        <InfoCard label="Sync Status" value="Pending" helper="24 items queued" icon="cloud-sync" />
        <InfoCard label="Flight Safety" value="Armed" helper="Geofence ready" icon="security" />
      </View>

      <PlaceholderPanel title="Live Map" description="Mapbox view, offline tiles, flight path" height={170} />

      <Section title="Mission Modules" description="Pick a drone interface to explore.">
        <View style={styles.stack}>
          <FeatureCard
            title="AgroScan"
            description="NDVI heatmap, moisture zones, spray mission planner."
            icon="eco"
            href="/modules/agro"
            tag="Phase 2"
          />
          <FeatureCard
            title="RescueEye"
            description="Thermal live feed, AI survivor detection, team coordination."
            icon="visibility"
            href="/modules/rescue"
            tag="Phase 2"
          />
          <FeatureCard
            title="FireHawk"
            description="Fire perimeter, safe corridors, commander live feed."
            icon="local-fire-department"
            href="/modules/fire"
            tag="Phase 2"
          />
        </View>
      </Section>

      <Section title="Core Systems" description="Always-on foundation across all drones.">
        <View style={styles.stack}>
          <FeatureCard
            title="Auto-Detection"
            description="Connect, detect drone profile, and load the right module."
            icon="sensors"
            href="/core/connection"
            tag="Phase 1"
          />
          <FeatureCard
            title="Map & Offline Tiles"
            description="Live drone position, flight path trail, offline packs."
            icon="map"
            href="/core/map"
            tag="Phase 1"
          />
          <FeatureCard
            title="Telemetry Bar"
            description="Battery, altitude, speed, GPS fix, flight mode."
            icon="speed"
            href="/core/telemetry"
            tag="Phase 1"
          />
          <FeatureCard
            title="Safety Controls"
            description="RTH, hold, emergency stop, geofence rules."
            icon="emergency"
            href="/core/safety"
            tag="Phase 1"
          />
          <FeatureCard
            title="Local Logging"
            description="SQLite session capture, GPS tracks, sensor readings."
            icon="storage"
            href="/core/logging"
            tag="Phase 1"
          />
          <FeatureCard
            title="Session Review"
            description="Browse past missions and replay GPS tracks."
            icon="history"
            href="/core/sessions"
            tag="Phase 1"
          />
        </View>
      </Section>

      <Section title="Advanced Capabilities" description="Planned expansions and integrations.">
        <View style={styles.stack}>
          <FeatureCard
            title="Multi-Drone Coordination"
            description="Switch between multiple connected drones and sectors."
            icon="device-hub"
            href="/advanced/multidrone"
            tag="Phase 4"
          />
          <FeatureCard
            title="Photogrammetry"
            description="Dense scan missions, photo import, 3D model viewer."
            icon="3d-rotation"
            href="/advanced/photogrammetry"
            tag="Phase 4"
          />
          <FeatureCard
            title="Fire Spread Prediction"
            description="Rothermel model outputs and perimeter overlays."
            icon="timeline"
            href="/advanced/fire-prediction"
            tag="Phase 4"
          />
          <FeatureCard
            title="Offline Sync"
            description="Queued uploads, conflict resolution, sync status."
            icon="sync"
            href="/advanced/offline-sync"
            tag="Phase 3"
          />
          <FeatureCard
            title="Reports"
            description="Generate mission PDFs and share via link."
            icon="picture-as-pdf"
            href="/advanced/reports"
            tag="Phase 3"
          />
          <FeatureCard
            title="Integrations"
            description="John Deere, CAD systems, public API, webhooks."
            icon="link"
            href="/advanced/integrations"
            tag="Phase 4"
          />
          <FeatureCard
            title="Web Dashboard"
            description="Mission archive, live monitoring, commander view."
            icon="desktop-mac"
            href="/advanced/web-dashboard"
            tag="Phase 3"
          />
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 6,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  stack: {
    gap: 12,
  },
});
