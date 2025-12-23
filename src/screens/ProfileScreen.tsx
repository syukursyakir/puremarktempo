import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { defaultPreferences, availableAllergens } from '../mockData';

export default function ProfileScreen() {
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const toggleHalal = () => {
    setPreferences((prev) => ({ ...prev, isHalal: !prev.isHalal }));
    showConfirmationMessage();
  };

  const toggleKosher = () => {
    setPreferences((prev) => ({ ...prev, isKosher: !prev.isKosher }));
    showConfirmationMessage();
  };

  const toggleAllergen = (allergen: string) => {
    setPreferences((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((a) => a !== allergen)
        : [...prev.allergens, allergen],
    }));
    showConfirmationMessage();
  };

  const showConfirmationMessage = () => {
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 2000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Preferences</Text>
        <Text style={styles.subtitle}>Customize your dietary requirements</Text>
      </View>

      {/* Dietary Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dietary Requirements</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchLabel}>Halal</Text>
              <Text style={styles.switchDescription}>
                Verify ingredients comply with Islamic dietary laws
              </Text>
            </View>
            <Switch
              value={preferences.isHalal}
              onValueChange={toggleHalal}
              trackColor={{ false: '#E5E3DF', true: '#8FAA92' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchInfo}>
              <Text style={styles.switchLabel}>Kosher</Text>
              <Text style={styles.switchDescription}>
                Verify ingredients comply with Jewish dietary laws
              </Text>
            </View>
            <Switch
              value={preferences.isKosher}
              onValueChange={toggleKosher}
              trackColor={{ false: '#E5E3DF', true: '#8FAA92' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </View>

      {/* Allergens */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Allergen Alerts</Text>
        <Text style={styles.sectionDescription}>
          Select allergens you want to be notified about
        </Text>
        <View style={styles.allergenGrid}>
          {availableAllergens.map((allergen) => (
            <TouchableOpacity
              key={allergen}
              style={[
                styles.allergenChip,
                preferences.allergens.includes(allergen) && styles.allergenChipActive,
              ]}
              onPress={() => toggleAllergen(allergen)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.allergenChipText,
                  preferences.allergens.includes(allergen) && styles.allergenChipTextActive,
                ]}
              >
                {allergen}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Backend Processing</Text>
        <Text style={styles.infoText}>
          All ingredient analysis is performed by our backend service. Your preferences are used to
          customize verification results based on your specific dietary needs and allergen concerns.
        </Text>
      </View>

      {/* Confirmation Message */}
      {showConfirmation && (
        <View style={styles.confirmationToast}>
          <Text style={styles.confirmationText}>Preferences updated</Text>
        </View>
      )}
    </ScrollView>
  );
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
    fontSize: 32,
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
    fontSize: 20,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  sectionDescription: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#8B8680',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchInfo: {
    flex: 1,
    marginRight: 16,
  },
  switchLabel: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 4,
  },
  switchDescription: {
    fontFamily: 'System',
    fontSize: 13,
    color: '#8B8680',
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E3DF',
    marginVertical: 16,
  },
  allergenGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  allergenChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E3DF',
  },
  allergenChipActive: {
    backgroundColor: '#8FAA92',
    borderColor: '#8FAA92',
  },
  allergenChipText: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6560',
  },
  allergenChipTextActive: {
    color: '#FFFFFF',
  },
  infoCard: {
    backgroundColor: '#F5F3EF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoTitle: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  infoText: {
    fontFamily: 'System',
    fontSize: 13,
    color: '#6B6560',
    lineHeight: 20,
  },
  confirmationToast: {
    position: 'absolute',
    bottom: 32,
    left: 24,
    right: 24,
    backgroundColor: '#8FAA92',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  confirmationText: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
