import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { ScanLine, Clock, User as UserIcon } from 'lucide-react-native';
import { mockScanHistory } from '../mockData';

const { width } = Dimensions.get('window');

export default function Dashboard({ navigation }: any) {
  const totalScans = mockScanHistory.length;
  const lastScan = mockScanHistory[0];

  const actionCards = [
    {
      title: 'Scan Ingredients',
      description: 'Take or upload a photo',
      icon: ScanLine,
      color: '#8FAA92',
      action: () => navigation.navigate('Scan'),
    },
    {
      title: 'View History',
      description: 'Review past scans',
      icon: Clock,
      color: '#D4A574',
      action: () => navigation.navigate('History'),
    },
    {
      title: 'Preferences',
      description: 'Manage your dietary needs',
      icon: UserIcon,
      color: '#C98860',
      action: () => navigation.navigate('Profile'),
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>PureMark</Text>
        <Text style={styles.subtitle}>Ingredient verification made simple</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.cardGrid}>
          {actionCards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionCard, index === actionCards.length - 1 && styles.fullWidthCard]}
              activeOpacity={0.7}
              onPress={card.action}
            >
              <View style={[styles.iconCircle, { backgroundColor: `${card.color}20` }]}>
                <card.icon color={card.color} size={24} />
              </View>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDescription}>{card.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Summary Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Summary</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalScans}</Text>
            <Text style={styles.statLabel}>Total Scans</Text>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.verdictDot, { backgroundColor: getVerdictColor(lastScan.verdict) }]} />
            <Text style={styles.statLabel}>Last Scan</Text>
            <Text style={styles.statSubtext}>{getVerdictLabel(lastScan.verdict)}</Text>
          </View>
        </View>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          Results are provided by backend analysis and are for informational purposes only.
        </Text>
      </View>
    </ScrollView>
  );
}

function getVerdictColor(verdict: string): string {
  const colors = {
    compliant: '#8FAA92',
    conditional: '#D4A574',
    noncompliant: '#9B7B8F',
  };
  return colors[verdict as keyof typeof colors] || colors.compliant;
}

function getVerdictLabel(verdict: string): string {
  const labels = {
    compliant: 'Compliant',
    conditional: 'Conditional',
    noncompliant: 'Not Compliant',
  };
  return labels[verdict as keyof typeof labels] || 'Unknown';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
    marginTop: 16,
  },
  title: {
    fontFamily: 'System',
    fontSize: 40,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'System',
    fontSize: 16,
    color: '#6B6560',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: 'System',
    fontSize: 24,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 16,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionCard: {
    width: (width - 64) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  fullWidthCard: {
    width: width - 48,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  cardDescription: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#8B8680',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E3DF',
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  statLabel: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#8B8680',
    marginBottom: 4,
  },
  statSubtext: {
    fontFamily: 'System',
    fontSize: 12,
    color: '#2B2B2B',
    fontWeight: '500',
  },
  verdictDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 12,
  },
  disclaimer: {
    backgroundColor: '#F5F3EF',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  disclaimerText: {
    fontFamily: 'System',
    fontSize: 12,
    color: '#6B6560',
    textAlign: 'center',
  },
});
