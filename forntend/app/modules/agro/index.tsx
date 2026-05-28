import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function AgroScanScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">AgroScan</ThemedText>
        <ThemedText>Precision agriculture tools and field analytics.</ThemedText>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <InfoCard label="NDVI" value="Live" helper="Heatmap active" icon="layers" />
        <InfoCard label="Moisture" value="62%" helper="Zone avg" icon="opacity" />
        <InfoCard label="Mission" value="Grid" helper="24 waypoints" icon="route" />
        <InfoCard label="Alerts" value="2 zones" helper="Below threshold" icon="warning" />
      </View>

      <PlaceholderPanel
        title="Field Map"
        description="Field boundary, NDVI overlay, irrigation zones."
        height={210}
      />

      <Section title="AgroScan Features">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="NDVI Crop Health"
            description="Heatmap overlay with thresholds and legend."
            icon="layers"
            href="/modules/agro/ndvi"
          />
          <FeatureCard
            title="Soil Moisture Tools"
            description="Zone drawing, averages, and alerts."
            icon="opacity"
            href="/modules/agro/moisture"
          />
          <FeatureCard
            title="Spray & Seed Planning"
            description="Grid generator and mission upload flow."
            icon="route"
            href="/modules/agro/mission-planning"
          />
        </View>
      </Section>
    </Screen>
  );
}
