/**
 * Telemetry Screen - Displays real-time drone telemetry data
 */

import React from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { Colors, Typography, Spacing } from '@/constants';
import { Header, Card, Badge } from '@/components';

interface TelemetryData {
  altitude: number;
  speed: number;
  heading: number;
  battery: number;
  signalStrength: number;
  gpsStatus: string;
}

const sampleData: TelemetryData = {
  altitude: 150,
  speed: 12.5,
  heading: 285,
  battery: 85,
  signalStrength: -55,
  gpsStatus: 'RTK Fix',
};

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Header title="Telemetry" subtitle="Real-time drone data" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.telemetryGrid}>
            <View style={styles.telemetryItem}>
              <Text style={styles.label}>Altitude</Text>
              <Text style={styles.value}>{sampleData.altitude}m</Text>
              <Badge label="MSL" variant="info" />
            </View>

            <View style={styles.telemetryItem}>
              <Text style={styles.label}>Speed</Text>
              <Text style={styles.value}>{sampleData.speed}m/s</Text>
              <Badge label="Current" variant="info" />
            </View>

            <View style={styles.telemetryItem}>
              <Text style={styles.label}>Heading</Text>
              <Text style={styles.value}>{sampleData.heading}°</Text>
              <Badge label="Compass" variant="info" />
            </View>

            <View style={styles.telemetryItem}>
              <Text style={styles.label}>Battery</Text>
              <Text style={styles.value}>{sampleData.battery}%</Text>
              <Badge
                label="Good"
                variant={sampleData.battery > 70 ? 'success' : 'warning'}
              />
            </View>

            <View style={styles.telemetryItem}>
              <Text style={styles.label}>Signal</Text>
              <Text style={styles.value}>{sampleData.signalStrength}dBm</Text>
              <Badge label="4G" variant="success" />
            </View>

            <View style={styles.telemetryItem}>
              <Text style={styles.label}>GPS</Text>
              <Text style={styles.value}>{sampleData.gpsStatus}</Text>
              <Badge label="Locked" variant="success" />
            </View>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.semantic.background,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
  },
  telemetryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  telemetryItem: {
    width: '48%',
    padding: Spacing.md,
    backgroundColor: Colors.semantic.backgroundAlt,
    borderRadius: Spacing.borderRadius.md,
    gap: Spacing.sm,
  },
  label: {
    fontSize: Typography.variants.caption.size,
    fontWeight: Typography.variants.caption.weight as any,
    color: Colors.semantic.textSecondary,
  },
  value: {
    fontSize: Typography.variants.h3.size,
    fontWeight: Typography.variants.h3.weight as any,
    color: Colors.semantic.textPrimary,
  },
});
