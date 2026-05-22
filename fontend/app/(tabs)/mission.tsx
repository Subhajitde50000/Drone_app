import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function MissionScreen() {
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  return (
    <View style={styles.container}>
      {/* Map Placeholder */}
      <ThemedView style={[styles.mapContainer, { backgroundColor: isDark ? '#222' : '#e0e0e0' }]}>
        <ThemedText style={{ opacity: 0.5 }}>Mapbox GL Map Placeholder</ThemedText>
      </ThemedView>

      {/* Safety Controls Panel - Top Right */}
      <View style={styles.safetyPanel}>
        <TouchableOpacity style={[styles.safetyButton, { backgroundColor: Colors.moduleTheme.rescue }]}>
          <ThemedText style={styles.buttonText}>RTH</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.safetyButton, { backgroundColor: '#7f8c8d' }]}>
          <ThemedText style={styles.buttonText}>HOLD</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.safetyButton, { backgroundColor: Colors.telemetry.red }]}>
          <ThemedText style={styles.buttonText}>STOP</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Telemetry Bar - Bottom */}
      <ThemedView style={styles.telemetryBar}>
        <View style={styles.telemetryItem}>
          <ThemedText type="defaultSemiBold">Altitude</ThemedText>
          <ThemedText>120 m</ThemedText>
        </View>
        <View style={styles.telemetryItem}>
          <ThemedText type="defaultSemiBold">Speed</ThemedText>
          <ThemedText>12 m/s</ThemedText>
        </View>
        <View style={styles.telemetryItem}>
          <ThemedText type="defaultSemiBold">Battery</ThemedText>
          <ThemedText style={{ color: Colors.telemetry.green, fontWeight: 'bold' }}>85%</ThemedText>
        </View>
        <View style={styles.telemetryItem}>
          <ThemedText type="defaultSemiBold">Mode</ThemedText>
          <ThemedText>AUTO</ThemedText>
        </View>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  mapContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  safetyPanel: {
    position: 'absolute',
    top: 40,
    right: 20,
    gap: 10,
  },
  safetyButton: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  telemetryBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderColor: '#333',
  },
  telemetryItem: {
    alignItems: 'center',
  }
});
