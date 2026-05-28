import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function FireHawkScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">FireHawk</ThemedText>
        <ThemedText>Wildfire monitoring and crew safety tools.</ThemedText>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <InfoCard label="Perimeter" value="Live" helper="Updated 60s" icon="flare" />
        <InfoCard label="Wind" value="6 m/s" helper="NW 320°" icon="air" />
        <InfoCard label="Corridors" value="2 active" helper="1 alert" icon="alt-route" />
        <InfoCard label="Commander" value="Online" helper="Video relay" icon="tv" />
      </View>

      <PlaceholderPanel
        title="Fire Map"
        description="Perimeter polygon, spread arrow, safe zones."
        height={220}
      />

      <Section title="FireHawk Features">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Fire Perimeter"
            description="Thermal fusion, snapshots, wind overlays."
            icon="flare"
            href="/modules/fire/perimeter"
          />
          <FeatureCard
            title="Safe Corridors"
            description="Safe zone buffering and corridor alerts."
            icon="alt-route"
            href="/modules/fire/corridors"
          />
          <FeatureCard
            title="Commander Feed"
            description="Video + map + voice dashboard view."
            icon="tv"
            href="/modules/fire/commander-feed"
          />
        </View>
      </Section>
    </Screen>
  );
}
