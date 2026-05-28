import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function TelemetryScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Telemetry Panel</ThemedText>
        <ThemedText>Always-on flight telemetry cards (UI placeholder).</ThemedText>
      </View>

      <Section title="Live Metrics">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Battery" value="82%" helper="Green zone" icon="battery-full" />
          <InfoCard label="Altitude" value="64 m" helper="AGL" icon="height" />
          <InfoCard label="Speed" value="12.4 m/s" helper="Ground" icon="speed" />
          <InfoCard label="GPS Fix" value="3D" helper="18 sats" icon="gps-fixed" />
          <InfoCard label="Flight Mode" value="Position" helper="Heartbeat" icon="flight" />
          <InfoCard label="Signal" value="-62 dBm" helper="Strong" icon="signal-cellular-4-bar" />
        </View>
      </Section>
    </Screen>
  );
}
