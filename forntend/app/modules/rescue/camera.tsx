import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function RescueCameraScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Live Camera Feed</ThemedText>
        <ThemedText>RGB and thermal RTSP streams (UI placeholder).</ThemedText>
      </View>

      <PlaceholderPanel
        title="Video Player"
        description="Main feed with PiP thermal preview."
        height={240}
      />

      <Section title="Feed Controls">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Active Feed" value="Thermal" helper="Toggle" icon="swap-horiz" />
          <InfoCard label="Recording" value="Ready" helper="Local storage" icon="radio-button-checked" />
          <InfoCard label="Timestamp" value="Visible" helper="Overlay" icon="schedule" />
          <InfoCard label="GPS Overlay" value="On" helper="Lat/Lon" icon="gps-fixed" />
        </View>
      </Section>
    </Screen>
  );
}
