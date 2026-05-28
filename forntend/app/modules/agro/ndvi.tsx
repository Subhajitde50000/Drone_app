import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function NdviScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">NDVI Overlay</ThemedText>
        <ThemedText>Real-time crop health visualization (UI placeholder).</ThemedText>
      </View>

      <PlaceholderPanel
        title="NDVI Heatmap"
        description="Red → yellow → green gradient with live updates."
        height={220}
      />

      <Section title="NDVI Controls">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Threshold" value="0.4" helper="Alert below" icon="tune" />
          <InfoCard label="Legend" value="Visible" helper="Color scale" icon="palette" />
          <InfoCard label="Sampling" value="Live" helper="NDVI sensor" icon="sensors" />
          <InfoCard label="Alerts" value="Enabled" helper="Zone highlight" icon="warning" />
        </View>
      </Section>
    </Screen>
  );
}
