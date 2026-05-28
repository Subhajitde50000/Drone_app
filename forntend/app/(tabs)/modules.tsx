import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function ModulesScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Mission Modules</ThemedText>
        <ThemedText>
          Each module adapts the UI to the connected drone's mission profile.
        </ThemedText>
      </View>

      <Section title="AgroScan (Agriculture)">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="AgroScan Dashboard"
            description="Crop health overview, sensors, and mission tools."
            icon="eco"
            href="/modules/agro"
            tag="Module"
          />
          <FeatureCard
            title="NDVI Overlay"
            description="Real-time NDVI heatmap with threshold alerts."
            icon="layers"
            href="/modules/agro/ndvi"
            tag="Feature"
          />
          <FeatureCard
            title="Soil Moisture Zones"
            description="Zone cards, alerts, and irrigation tools."
            icon="opacity"
            href="/modules/agro/moisture"
            tag="Feature"
          />
          <FeatureCard
            title="Spray & Seed Planner"
            description="Field boundary, grid generator, mission progress."
            icon="route"
            href="/modules/agro/mission-planning"
            tag="Feature"
          />
        </View>
      </Section>

      <Section title="RescueEye (Rescue)">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="RescueEye Dashboard"
            description="Thermal feed, alerts, and coordination tools."
            icon="visibility"
            href="/modules/rescue"
            tag="Module"
          />
          <FeatureCard
            title="Live Camera Feed"
            description="RGB + thermal toggle, PiP, recording."
            icon="videocam"
            href="/modules/rescue/camera"
            tag="Feature"
          />
          <FeatureCard
            title="AI Survivor Detection"
            description="Thermal AI detection with bounding boxes."
            icon="psychology"
            href="/modules/rescue/ai-detection"
            tag="Feature"
          />
          <FeatureCard
            title="Team Coordination Map"
            description="Team positions, search grid, survivor pins."
            icon="group"
            href="/modules/rescue/team-map"
            tag="Feature"
          />
        </View>
      </Section>

      <Section title="FireHawk (Fire)">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="FireHawk Dashboard"
            description="Perimeter tracking, corridors, commander feed."
            icon="local-fire-department"
            href="/modules/fire"
            tag="Module"
          />
          <FeatureCard
            title="Live Fire Perimeter"
            description="Thermal fusion, snapshots, wind overlays."
            icon="flare"
            href="/modules/fire/perimeter"
            tag="Feature"
          />
          <FeatureCard
            title="Safe Corridor Routing"
            description="Safe zone overlay, corridor alerts."
            icon="alt-route"
            href="/modules/fire/corridors"
            tag="Feature"
          />
          <FeatureCard
            title="Commander Live Feed"
            description="Video + map + voice relay placeholder."
            icon="tv"
            href="/modules/fire/commander-feed"
            tag="Feature"
          />
        </View>
      </Section>
    </Screen>
  );
}
