import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function AiDetectionScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">AI Survivor Detection</ThemedText>
        <ThemedText>Thermal model inference and alert UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Detection Overlay"
        description="Bounding boxes over thermal feed with confidence."
        height={200}
      />

      <Section title="Detection Settings">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Model" value="TFLite" helper="MobileNet SSD" icon="memory" />
          <InfoCard label="Confidence" value="70%" helper="Alert threshold" icon="tune" />
          <InfoCard label="Alerts" value="Sound + Haptics" helper="Auto on" icon="notifications" />
          <InfoCard label="Pins" value="Tap to mark" helper="Share to team" icon="place" />
        </View>
      </Section>
    </Screen>
  );
}
