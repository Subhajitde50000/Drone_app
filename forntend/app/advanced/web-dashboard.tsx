import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function WebDashboardScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Web Dashboard</ThemedText>
        <ThemedText>Placeholder for the commander and analytics web UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Dashboard Layout"
        description="Mission archive, live map, video panel, alerts."
        height={220}
      />

      <Section title="Dashboard Modules">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Mission Archive" value="Table" helper="Sort & filter" icon="list" />
          <InfoCard label="Live Monitoring" value="WebSocket" helper="Telemetry" icon="desktop-mac" />
          <InfoCard label="Session Replay" value="Map + charts" helper="Track playback" icon="play-circle" />
          <InfoCard label="Reports" value="PDF" helper="Download" icon="picture-as-pdf" />
        </View>
      </Section>
    </Screen>
  );
}
