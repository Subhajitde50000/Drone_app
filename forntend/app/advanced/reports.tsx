import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function ReportsScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Automated Reports</ThemedText>
        <ThemedText>PDF report generation and sharing UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Report Preview"
        description="Map snapshots, charts, and incident summary."
        height={200}
      />

      <Section title="Report Types">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Agriculture" value="Ready" helper="NDVI + moisture" icon="eco" />
          <InfoCard label="Rescue" value="Ready" helper="Pins + thermal" icon="healing" />
          <InfoCard label="Fire" value="Ready" helper="Perimeter timeline" icon="local-fire-department" />
          <InfoCard label="Share" value="Link" helper="PDF URL" icon="share" />
        </View>
      </Section>
    </Screen>
  );
}
