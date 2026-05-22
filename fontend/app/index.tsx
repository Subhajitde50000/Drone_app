import { View, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ConnectingScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';

  const simulateConnection = (droneType: 'agro' | 'rescue' | 'fire') => {
    // In actual implementation, this will store the drone type globally
    // We navigate to the mission map
    router.replace('/(tabs)/mission');
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.animationContainer}>
        <IconSymbol name="antenna.radiowaves.left.and.right" size={80} color={Colors[theme].tint} />
      </View>
      
      <ThemedText type="title" style={styles.title}>AeroCommand</ThemedText>
      <ThemedText style={styles.subtitle}>Searching for drone...</ThemedText>
      
      <ActivityIndicator size="large" color={Colors[theme].tint} style={styles.loader} />

      <View style={styles.manualOverrideContainer}>
        <ThemedText style={styles.overrideText}>Cannot find drone?</ThemedText>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, { backgroundColor: Colors.moduleTheme.agro }]} onPress={() => simulateConnection('agro')}>
            <ThemedText style={styles.buttonText}>AgroScan</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: Colors.moduleTheme.rescue }]} onPress={() => simulateConnection('rescue')}>
            <ThemedText style={styles.buttonText}>RescueEye</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: Colors.moduleTheme.fire }]} onPress={() => simulateConnection('fire')}>
            <ThemedText style={styles.buttonText}>FireHawk</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  animationContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  loader: {
    marginTop: 30,
    marginBottom: 60,
  },
  manualOverrideContainer: {
    paddingTop: 40,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#333',
    width: '100%',
    alignItems: 'center',
  },
  overrideText: {
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
