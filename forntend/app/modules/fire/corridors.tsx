import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function CorridorScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Safe Corridors</ThemedText>
        <ThemedText>Routing and threat alerts for fire crews.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Safe Zone & Corridor"
        description="Danger buffer, safe zone fill, corridor routing."
        height={220}
      />

      <Section title="Corridor Status">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Active Corridors" value="2" helper="Green routes" icon="alt-route" />
          <InfoCard label="Threat Alerts" value="1" helper="200m threshold" icon="warning" />
          <InfoCard label="Refresh" value="60 sec" helper="Perimeter update" icon="refresh" />
          <InfoCard label="Grid Solver" value="A*" helper="Blocked cells" icon="grid-on" />
        </View>
      </Section>
    </Screen>
  );
}
