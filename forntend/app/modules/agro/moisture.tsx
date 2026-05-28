import { StyleSheet, View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

const zones = [
  { name: 'North Field', value: '54%', status: 'Low' },
  { name: 'East Ridge', value: '61%', status: 'Normal' },
  { name: 'South Block', value: '49%', status: 'Alert' },
];

export default function MoistureScreen() {
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const border = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');

  return (
    <Screen>
      <View>
        <ThemedText type="title">Soil Moisture</ThemedText>
        <ThemedText>Zone-based moisture monitoring and alerts.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Irrigation Zones"
        description="Tap to draw zone polygons and set thresholds."
        height={200}
      />

      <Section title="Zone Summary">
        <View style={styles.zoneList}>
          {zones.map((zone) => (
            <View key={zone.name} style={[styles.zoneRow, { borderColor: border }]}>
              <View>
                <ThemedText type="defaultSemiBold">{zone.name}</ThemedText>
                <ThemedText style={{ color: muted }}>{zone.status}</ThemedText>
              </View>
              <ThemedText type="subtitle">{zone.value}</ThemedText>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Moisture Controls">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Threshold" value="55%" helper="Per zone" icon="tune" />
          <InfoCard label="Alerts" value="Enabled" helper="Amber highlight" icon="notifications" />
          <InfoCard label="Trend" value="Last 10" helper="Sparkline" icon="timeline" />
          <InfoCard label="Export" value="Ready" helper="PDF summary" icon="picture-as-pdf" />
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  zoneList: {
    gap: 10,
  },
  zoneRow: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
