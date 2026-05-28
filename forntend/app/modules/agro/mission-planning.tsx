import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function MissionPlanningScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Spray & Seed Planner</ThemedText>
        <ThemedText>Field boundary tools and grid mission UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Field Boundary"
        description="Tap-to-draw polygon and close to generate grid."
        height={210}
      />

      <Section title="Mission Summary">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Row Spacing" value="12 m" helper="Configurable" icon="straighten" />
          <InfoCard label="Waypoints" value="24" helper="Zigzag path" icon="route" />
          <InfoCard label="Upload" value="Ready" helper="Mission item list" icon="file-upload" />
          <InfoCard label="Progress" value="0%" helper="Awaiting start" icon="flag" />
        </View>
      </Section>

      <PlaceholderPanel
        title="Waypoint List"
        description="Numbered markers and mission progress bar."
        height={160}
      />
    </Screen>
  );
}
