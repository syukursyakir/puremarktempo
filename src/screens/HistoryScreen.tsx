import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Filter } from 'lucide-react-native';
import { mockScanHistory } from '../mockData';
import { format } from 'date-fns';
import { VerdictType } from '../types';

type FilterType = 'all' | 'compliant' | 'conditional' | 'noncompliant';

export default function HistoryScreen({ navigation }: any) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredScans = mockScanHistory.filter((scan) => {
    if (filter === 'all') return true;
    if (filter === 'conditional') {
      return scan.verdict === 'conditional';
    }
    return scan.verdict === filter;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Scan History</Text>
        <Text style={styles.subtitle}>
          {filteredScans.length} {filteredScans.length === 1 ? 'scan' : 'scans'}
        </Text>
      </View>

      {/* Filters */}
      <View style={styles.filterSection}>
        <View style={styles.filterIcon}>
          <Filter color="#8B8680" size={20} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <View style={styles.filterButtons}>
            {(['all', 'compliant', 'conditional', 'noncompliant'] as FilterType[]).map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterButton, filter === f && styles.filterButtonActive]}
                onPress={() => setFilter(f)}
              >
                <Text
                  style={[styles.filterButtonText, filter === f && styles.filterButtonTextActive]}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* History List */}
      <View style={styles.historyList}>
        {filteredScans.map((scan) => (
          <TouchableOpacity
            key={scan.id}
            style={styles.historyCard}
            onPress={() => navigation.navigate('Results', { scanId: scan.id })}
            activeOpacity={0.7}
          >
            <Image source={{ uri: scan.imageUrl }} style={styles.thumbnail} />
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Text style={styles.productName}>{scan.productName}</Text>
                <View
                  style={[styles.verdictDot, { backgroundColor: getVerdictColor(scan.verdict) }]}
                />
              </View>
              <Text style={styles.dateText}>{format(new Date(scan.date), 'MMM d, yyyy')}</Text>
              <Text style={[styles.verdictText, { color: getVerdictColor(scan.verdict) }]}>
                {getVerdictLabel(scan.verdict)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {filteredScans.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No scans found for this filter</Text>
        </View>
      )}
    </ScrollView>
  );
}

function getVerdictColor(verdict: VerdictType): string {
  const colors = {
    compliant: '#8FAA92',
    conditional: '#D4A574',
    noncompliant: '#9B7B8F',
  };
  return colors[verdict];
}

function getVerdictLabel(verdict: VerdictType): string {
  const labels = {
    compliant: 'Compliant',
    conditional: 'Conditional',
    noncompliant: 'Not Compliant',
  };
  return labels[verdict];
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
    marginBottom: 24,
    marginTop: 16,
  },
  title: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'System',
    fontSize: 16,
    color: '#6B6560',
  },
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  filterIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F3EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterScroll: {
    flex: 1,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  filterButtonActive: {
    backgroundColor: '#8FAA92',
    borderColor: '#8FAA92',
  },
  filterButtonText: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6560',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  historyList: {
    gap: 16,
  },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  thumbnail: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  cardContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productName: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '600',
    color: '#2B2B2B',
    flex: 1,
  },
  verdictDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 8,
    marginTop: 4,
  },
  dateText: {
    fontFamily: 'System',
    fontSize: 13,
    color: '#8B8680',
    marginTop: 4,
  },
  verdictText: {
    fontFamily: 'System',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontFamily: 'System',
    fontSize: 16,
    color: '#8B8680',
  },
});
