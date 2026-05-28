import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function TeamMapScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Team Coordination</ThemedText>
        <ThemedText>Shared map with team positions and search grid.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Coordination Map"
        description="Team markers, search grid cells, survivor pins."
        height={220}
      />

      <Section title="Live Coordination">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Team Members" value="3" helper="Connected" icon="group" />
          <InfoCard label="Search Grid" value="12 cells" helper="4 complete" icon="grid-on" />
          <InfoCard label="Pins" value="6" helper="Shared" icon="place" />
          <InfoCard label="Messaging" value="Active" helper="In-app" icon="chat" />
        </View>
      </Section>
    </Screen>
  );
}
