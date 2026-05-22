/**
 * Home Screen - Main entry point for the AeroCommand app
 * Displays drone status and quick actions
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@/constants';
import { Header, Card, Button, Badge } from '@/components';

export default function HomeScreen() {
  const [droneStatus] = useState({
    connected: false,
    name: 'AeroCommand-001',
    battery: 85,
    signal: 'Strong',
  });

  return (
    <View style={styles.container}>
      <Header
        title="AeroCommand"
        subtitle="Drone Control System"
        rightAction={{
          icon: '⚙️',
          onPress: () => console.log('Settings'),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Drone Status Card */}
        <Card style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Badge
              label={droneStatus.connected ? 'Connected' : 'Disconnected'}
              variant={droneStatus.connected ? 'success' : 'warning'}
            />
          </View>
          <View style={styles.statusInfo}>
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <Badge label={`Battery: ${droneStatus.battery}%`} variant="info" />
              </View>
              <View style={styles.statusItem}>
                <Badge label={`Signal: ${droneStatus.signal}`} variant="success" />
              </View>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Card>
            <View style={styles.actionsGrid}>
              <Button
                title="Connect Drone"
                onPress={() => console.log('Connect')}
                variant="primary"
                style={styles.actionButton}
              />
              <Button
                title="Start Mission"
                onPress={() => console.log('Mission')}
                variant="primary"
                style={styles.actionButton}
              />
              <Button
                title="View Map"
                onPress={() => console.log('Map')}
                variant="secondary"
                style={styles.actionButton}
              />
              <Button
                title="Telemetry"
                onPress={() => console.log('Telemetry')}
                variant="secondary"
                style={styles.actionButton}
              />
            </View>
          </Card>
        </View>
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
  statusCard: {
    marginBottom: Spacing.lg,
  },
  statusHeader: {
    marginBottom: Spacing.md,
  },
  statusInfo: {
    gap: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statusItem: {
    flex: 1,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
  },
});
