import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function RescueEyeScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">RescueEye</ThemedText>
        <ThemedText>Post-disaster search and rescue interface.</ThemedText>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <InfoCard label="Thermal Feed" value="Live" helper="RTSP" icon="videocam" />
        <InfoCard label="AI Alerts" value="2" helper="Human detections" icon="psychology" />
        <InfoCard label="Team Link" value="Active" helper="3 members" icon="group" />
        <InfoCard label="Pins" value="6" helper="Shared survivor pins" icon="place" />
      </View>

      <PlaceholderPanel
        title="Live Feed"
        description="RGB / Thermal toggle, PiP, overlays."
        height={210}
      />

      <Section title="RescueEye Features">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Camera Feed"
            description="Thermal + RGB switching with recording."
            icon="videocam"
            href="/modules/rescue/camera"
          />
          <FeatureCard
            title="AI Detection"
            description="Thermal detection boxes and alert banner."
            icon="psychology"
            href="/modules/rescue/ai-detection"
          />
          <FeatureCard
            title="Team Coordination"
            description="Live team positions, grid, survivor pins."
            icon="group"
            href="/modules/rescue/team-map"
          />
        </View>
      </Section>
    </Screen>
  );
}
