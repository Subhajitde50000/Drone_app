import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function MultiDroneScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Multi-Drone Coordination</ThemedText>
        <ThemedText>UI for switching and monitoring multiple drones.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Drone Selector"
        description="Cards for each connected drone with status."
        height={160}
      />

      <Section title="Fleet Status">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Connected" value="2/4" helper="System IDs" icon="device-hub" />
          <InfoCard label="Active Drone" value="ID 2" helper="Control focus" icon="flight" />
          <InfoCard label="Sector Plan" value="Enabled" helper="Turf.js split" icon="map" />
          <InfoCard label="Mission Upload" value="Queued" helper="Per drone" icon="upload" />
        </View>
      </Section>
    </Screen>
  );
}
