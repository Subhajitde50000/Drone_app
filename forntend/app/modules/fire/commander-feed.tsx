import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function CommanderFeedScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Commander Live Feed</ThemedText>
        <ThemedText>WebRTC relay and dashboard layout placeholder.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Split View Layout"
        description="Video left, live map right, alerts below."
        height={220}
      />

      <Section title="Live Channels">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Video" value="WebRTC" helper="RTSP relay" icon="videocam" />
          <InfoCard label="Map Data" value="WebSocket" helper="GeoJSON" icon="map" />
          <InfoCard label="Voice" value="Bidirectional" helper="Audio track" icon="call" />
          <InfoCard label="Alerts" value="Active" helper="Push + banner" icon="notifications" />
        </View>
      </Section>
    </Screen>
  );
}
