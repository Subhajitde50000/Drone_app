import { StyleSheet, View } from 'react-native';

import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

const sessions = [
  { id: 'AERO-050', module: 'AgroScan', duration: '22m', date: 'May 20' },
  { id: 'AERO-049', module: 'RescueEye', duration: '41m', date: 'May 19' },
  { id: 'AERO-048', module: 'FireHawk', duration: '31m', date: 'May 18' },
];

export default function SessionsScreen() {
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');
  const borderColor = useThemeColor({ light: '#E2E8F0', dark: '#2A2F36' }, 'background');

  return (
    <Screen>
      <View>
        <ThemedText type="title">Session History</ThemedText>
        <ThemedText>Browse past missions and replay GPS tracks.</ThemedText>
      </View>

      <Section title="Recent Sessions">
        <View style={styles.list}>
          {sessions.map((session) => (
            <View key={session.id} style={[styles.row, { borderColor }]}>
              <View>
                <ThemedText type="defaultSemiBold">{session.id}</ThemedText>
                <ThemedText style={{ color: muted }}>{session.module}</ThemedText>
              </View>
              <View style={styles.rowMeta}>
                <ThemedText style={{ color: muted }}>{session.duration}</ThemedText>
                <ThemedText style={{ color: muted }}>{session.date}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      </Section>

      <PlaceholderPanel
        title="GPS Track Replay"
        description="Map playback with scrubber and metrics."
        height={180}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 10,
  },
  row: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowMeta: {
    alignItems: 'flex-end',
    gap: 4,
  },
});
