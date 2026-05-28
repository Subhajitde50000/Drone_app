import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function MapScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Core Map</ThemedText>
        <ThemedText>Mapbox-based live map with offline support.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Mapbox View"
        description="Satellite tiles, drone marker, flight path trail."
        height={220}
      />

      <Section title="Map Controls">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Follow Mode" value="On" helper="Heading-up" icon="navigation" />
          <InfoCard label="Style" value="Satellite" helper="Terrain toggle" icon="layers" />
          <InfoCard label="Offline Packs" value="2" helper="Region cache" icon="download" />
          <InfoCard label="Last Fix" value="Updated" helper="Stored in SQLite" icon="place" />
        </View>
      </Section>
    </Screen>
  );
}
