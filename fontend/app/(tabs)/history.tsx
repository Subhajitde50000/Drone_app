import { SafeAreaView, StyleSheet, ScrollView, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HistoryScreen() {
  const theme = useColorScheme() ?? 'light';

  // Dummy historical data
  const sessions = [
    { id: '1', date: '2026-05-22', drone: 'AgroScan', duration: '24 min', color: Colors.moduleTheme.agro },
    { id: '2', date: '2026-05-21', drone: 'RescueEye', duration: '45 min', color: Colors.moduleTheme.rescue },
    { id: '3', date: '2026-05-18', drone: 'FireHawk', duration: '112 min', color: Colors.moduleTheme.fire },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>Flight Logs</ThemedText>
        
        <ScrollView contentContainerStyle={styles.list}>
          {sessions.map(s => (
            <View key={s.id} style={[styles.card, { borderColor: s.color, borderWidth: 1 }]}>
              <View style={styles.cardHeader}>
                <ThemedText type="subtitle" style={{ color: s.color }}>{s.drone}</ThemedText>
                <ThemedText type="defaultSemiBold">{s.date}</ThemedText>
              </View>
              <ThemedText style={styles.duration}>Duration: {s.duration}</ThemedText>
              
              <View style={styles.actions}>
                <ThemedText style={{ color: Colors[theme].tint, fontWeight: 'bold' }}>Replay Track</ThemedText>
                <ThemedText style={{ color: Colors[theme].tint, fontWeight: 'bold' }}>Export PDF</ThemedText>
              </View>
            </View>
          ))}
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    marginBottom: 20,
  },
  list: {
    gap: 15,
  },
  card: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  duration: {
    marginBottom: 15,
    opacity: 0.8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 20,
  }
});