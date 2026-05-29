import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function ExploreScreen() {
  const muted = useThemeColor({ light: '#5B6470', dark: '#9BA1A6' }, 'text');

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title">Explore</ThemedText>
        <ThemedText style={{ color: muted }}>
          This placeholder keeps legacy routes stable.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 8,
  },
});
