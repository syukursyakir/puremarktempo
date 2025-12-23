import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { ChevronDown, ChevronUp, CheckCircle2, AlertCircle, XCircle } from 'lucide-react-native';
import { mockScanHistory } from '../mockData';
import { VerdictType } from '../types';

export default function ResultsScreen({ route }: any) {
  const { scanId } = route.params;
  const scan = mockScanHistory.find((s) => s.id === scanId) || mockScanHistory[0];
  const [expandedIngredients, setExpandedIngredients] = useState<string[]>([]);

  const toggleIngredient = (id: string) => {
    setExpandedIngredients((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Verdict Badge */}
      <View style={styles.verdictContainer}>
        <View
          style={[
            styles.verdictBadge,
            { backgroundColor: getVerdictColor(scan.verdict) },
          ]}
        >
          {getVerdictIcon(scan.verdict)}
          <Text style={styles.verdictText}>{getVerdictLabel(scan.verdict)}</Text>
        </View>
        <Text style={styles.productName}>{scan.productName}</Text>
      </View>

      {/* Ingredient List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients Analysis</Text>
        <View style={styles.ingredientList}>
          {scan.ingredients.map((ingredient, index) => (
            <View
              key={ingredient.id}
              style={[
                styles.ingredientItem,
                index % 2 === 0 && styles.ingredientItemAlt,
              ]}
            >
              <View style={styles.ingredientHeader}>
                <View style={styles.ingredientInfo}>
                  <Text style={styles.ingredientName}>{ingredient.name}</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusBadgeColor(ingredient.status) },
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {getVerdictLabel(ingredient.status)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => toggleIngredient(ingredient.id)}
                  style={styles.expandButton}
                >
                  {expandedIngredients.includes(ingredient.id) ? (
                    <ChevronUp color="#6B6560" size={20} />
                  ) : (
                    <ChevronDown color="#6B6560" size={20} />
                  )}
                </TouchableOpacity>
              </View>

              {expandedIngredients.includes(ingredient.id) && (
                <View style={styles.explanation}>
                  <Text style={styles.explanationText}>{ingredient.explanation}</Text>
                </View>
              )}
            </View>
          ))}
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

function getVerdictIcon(verdict: VerdictType) {
  const iconProps = { color: '#FFFFFF', size: 40 };
  const icons = {
    compliant: <CheckCircle2 {...iconProps} />,
    conditional: <AlertCircle {...iconProps} />,
    noncompliant: <XCircle {...iconProps} />,
  };
  return icons[verdict];
}

function getStatusBadgeColor(status: VerdictType): string {
  const colors = {
    compliant: '#8FAA9220',
    conditional: '#D4A57420',
    noncompliant: '#9B7B8F20',
  };
  return colors[status];
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },
  content: {
    padding: 24,
  },
  verdictContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  verdictBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  verdictText: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
  },
  productName: {
    fontFamily: 'System',
    fontSize: 24,
    fontWeight: '700',
    color: '#2B2B2B',
    textAlign: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: 'System',
    fontSize: 20,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 16,
  },
  ingredientList: {
    gap: 8,
  },
  ingredientItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  ingredientItemAlt: {
    backgroundColor: '#F9F8F6',
  },
  ingredientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ingredientInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ingredientName: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '500',
    color: '#2B2B2B',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontFamily: 'System',
    fontSize: 11,
    fontWeight: '600',
    color: '#2B2B2B',
    textTransform: 'uppercase',
  },
  expandButton: {
    padding: 4,
  },
  explanation: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E3DF',
  },
  explanationText: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#6B6560',
    lineHeight: 20,
  },
  disclaimer: {
    backgroundColor: '#F5F3EF',
    borderRadius: 12,
    padding: 16,
  },
  disclaimerText: {
    fontFamily: 'System',
    fontSize: 12,
    color: '#6B6560',
    textAlign: 'center',
  },
});
