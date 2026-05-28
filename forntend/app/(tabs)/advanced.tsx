import { View } from 'react-native';

import { FeatureCard } from '@/components/ui/feature-card';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function AdvancedScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Advanced Features</ThemedText>
        <ThemedText>Planned Phase 3–4 expansions and integrations.</ThemedText>
      </View>

      <Section title="Scale & Intelligence">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Multi-Drone Coordination"
            description="Switch active drone, track multiple markers."
            icon="device-hub"
            href="/advanced/multidrone"
            tag="Phase 4"
          />
          <FeatureCard
            title="Photogrammetry"
            description="Dense scan grids and 3D model viewer."
            icon="3d-rotation"
            href="/advanced/photogrammetry"
            tag="Phase 4"
          />
          <FeatureCard
            title="Fire Spread Prediction"
            description="Modelled perimeters at 30/60/120 minutes."
            icon="timeline"
            href="/advanced/fire-prediction"
            tag="Phase 4"
          />
        </View>
      </Section>

      <Section title="Connectivity & Reporting">
        <View style={{ gap: 12 }}>
          <FeatureCard
            title="Offline Sync"
            description="Queue status, retries, conflict handling."
            icon="sync"
            href="/advanced/offline-sync"
            tag="Phase 3"
          />
          <FeatureCard
            title="Automated Reports"
            description="Generate PDF mission reports and share links."
            icon="picture-as-pdf"
            href="/advanced/reports"
            tag="Phase 3"
          />
          <FeatureCard
            title="Integrations"
            description="John Deere, CAD systems, public API, webhooks."
            icon="link"
            href="/advanced/integrations"
            tag="Phase 4"
          />
          <FeatureCard
            title="Web Dashboard"
            description="Mission archive, live monitoring, commander view."
            icon="desktop-mac"
            href="/advanced/web-dashboard"
            tag="Phase 3"
          />
        </View>
      </Section>
    </Screen>
  );
}
