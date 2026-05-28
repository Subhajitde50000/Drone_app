import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function SafetyScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Safety Controls</ThemedText>
        <ThemedText>UI placeholders for critical flight safety actions.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Safety Panel"
        description="Return Home, Hold Position, Emergency Stop buttons."
        height={140}
      />

      <Section title="Safety Status">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Geofence" value="Enabled" helper="Polygon set" icon="security" />
          <InfoCard label="Low Battery" value="15%" helper="Auto-RTH" icon="battery-full" />
          <InfoCard label="Confirmations" value="On" helper="RTH & E-Stop" icon="check-circle" />
          <InfoCard label="Failsafe" value="Ready" helper="Auto RTH" icon="home" />
        </View>
      </Section>
    </Screen>
  );
}
