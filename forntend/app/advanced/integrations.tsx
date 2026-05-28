import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function IntegrationsScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">External Integrations</ThemedText>
        <ThemedText>Configuration UI for partner systems and APIs.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Integration Settings"
        description="OAuth/API key setup for partner platforms."
        height={180}
      />

      <Section title="Connected Services">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="John Deere" value="Disconnected" helper="OAuth" icon="eco" />
          <InfoCard label="CAD System" value="Pending" helper="Incident API" icon="local-police" />
          <InfoCard label="Public API" value="Enabled" helper="API keys" icon="vpn-key" />
          <InfoCard label="Webhooks" value="2 active" helper="Event delivery" icon="link" />
        </View>
      </Section>
    </Screen>
  );
}
