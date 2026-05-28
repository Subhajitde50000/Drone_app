import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function ConnectionScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Auto-Detection</ThemedText>
        <ThemedText>UI flow for connecting and loading the correct module.</ThemedText>
      </View>

      <Section title="Connection Pipeline" description="UI placeholders for the detection sequence.">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Wi-Fi Scan" value="Searching" helper="Drone SSIDs" icon="wifi" />
          <InfoCard label="MAVLink Link" value="Waiting" helper="UDP 14550" icon="sensors" />
          <InfoCard label="Profile Match" value="Pending" helper="Config lookup" icon="fact-check" />
          <InfoCard label="Fallback Mode" value="Manual" helper="Module picker" icon="tune" />
        </View>
      </Section>

      <PlaceholderPanel
        title="Connecting Screen"
        description="Animated drone icon, status text, manual override button."
        height={160}
      />
    </Screen>
  );
}
