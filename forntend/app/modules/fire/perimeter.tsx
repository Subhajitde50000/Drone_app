import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function FirePerimeterScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Live Fire Perimeter</ThemedText>
        <ThemedText>Thermal + RGB fusion with perimeter history.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Perimeter Overlay"
        description="Convex hull polygon with snapshot history layers."
        height={220}
      />

      <Section title="Perimeter Data">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Update Rate" value="60 sec" helper="Auto refresh" icon="schedule" />
          <InfoCard label="Wind" value="6 m/s" helper="NW 320°" icon="air" />
          <InfoCard label="Prediction" value="Enabled" helper="Spread arrow" icon="timeline" />
          <InfoCard label="Snapshots" value="6" helper="Past hour" icon="history" />
        </View>
      </Section>
    </Screen>
  );
}
