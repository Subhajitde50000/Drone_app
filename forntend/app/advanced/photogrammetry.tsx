import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function PhotogrammetryScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Photogrammetry</ThemedText>
        <ThemedText>Dense scan mission and 3D model viewer UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="3D Model Viewer"
        description="Point cloud or mesh visualization placeholder."
        height={220}
      />

      <Section title="Scan Workflow">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Grid Pattern" value="75% overlap" helper="Auto plan" icon="grid-on" />
          <InfoCard label="Photo Capture" value="Auto" helper="DO_DIGICAM" icon="photo-camera" />
          <InfoCard label="Importer" value="Ready" helper="USB/SD ingest" icon="file-upload" />
          <InfoCard label="Processing" value="ODM" helper="Cloud job" icon="cloud" />
        </View>
      </Section>
    </Screen>
  );
}
