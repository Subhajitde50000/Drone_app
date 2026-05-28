import { View } from 'react-native';

import { InfoCard } from '@/components/ui/info-card';
import { PlaceholderPanel } from '@/components/ui/placeholder-panel';
import { Screen } from '@/components/ui/screen';
import { Section } from '@/components/ui/section';
import { ThemedText } from '@/components/themed-text';

export default function OfflineSyncScreen() {
  return (
    <Screen>
      <View>
        <ThemedText type="title">Offline Sync</ThemedText>
        <ThemedText>Queued sync and conflict handling UI.</ThemedText>
      </View>

      <PlaceholderPanel
        title="Sync Queue"
        description="Pending items, retries, and last error."
        height={180}
      />

      <Section title="Sync Status">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <InfoCard label="Queue Items" value="24" helper="Pending upload" icon="cloud-upload" />
          <InfoCard label="Last Sync" value="2h ago" helper="Wi-Fi required" icon="schedule" />
          <InfoCard label="Failures" value="1" helper="Retry later" icon="error" />
          <InfoCard label="Conflict Mode" value="Latest wins" helper="Timestamp" icon="compare-arrows" />
        </View>
      </Section>
    </Screen>
  );
}
