import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function FirePredictionScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Fire Spread Prediction</ThemedText>
        <ThemedText>Rothermel model output layers (UI placeholder).</ThemedText>
      </View>

      <PlaceholderPanel
        title="Predicted Perimeters"
        description="30/60/120 min overlays with opacity scale."
        height={220}
      />

      <Section title="Model Inputs">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Wind Speed" value="6 m/s" helper="Telemetry" icon="air" />
          <InfoCard label="Wind Dir" value="320°" helper="Live sensor" icon="explore" />
          <InfoCard label="Fuel Model" value="FM10" helper="Raster lookup" icon="forest" />
          <InfoCard label="Slope" value="12°" helper="DEM tiles" icon="terrain" />
        </View>
      </Section>
    </Screen>
  );
}
