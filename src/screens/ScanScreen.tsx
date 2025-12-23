import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import { Camera, Upload } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ScanScreen({ navigation }: any) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [captureMode, setCaptureMode] = useState<'upload' | 'camera'>('upload');

  const requestPermissions = async () => {
    if (captureMode === 'camera') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Camera permission is required to take photos.');
        return false;
      }
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Photo library access is required to upload images.');
        return false;
      }
    }
    return true;
  };

  const handleImagePick = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = captureMode === 'camera'
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            quality: 0.8,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            quality: 0.8,
          });

      if (!result.canceled && result.assets[0]) {
        setUploadedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const handleScan = () => {
    if (!uploadedImage) {
      Alert.alert('No image', 'Please capture or upload an image first.');
      return;
    }
    navigation.navigate('Results', { scanId: '1' });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Scan Ingredients</Text>
        <Text style={styles.subtitle}>Verify your food choices</Text>
      </View>

      {/* Toggle Buttons */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            captureMode === 'upload' && styles.toggleButtonActive,
          ]}
          onPress={() => setCaptureMode('upload')}
        >
          <Upload
            color={captureMode === 'upload' ? '#8FAA92' : '#8B8680'}
            size={20}
          />
          <Text
            style={[
              styles.toggleText,
              captureMode === 'upload' && styles.toggleTextActive,
            ]}
          >
            Upload Photo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            captureMode === 'camera' && styles.toggleButtonActive,
          ]}
          onPress={() => setCaptureMode('camera')}
        >
          <Camera
            color={captureMode === 'camera' ? '#8FAA92' : '#8B8680'}
            size={20}
          />
          <Text
            style={[
              styles.toggleText,
              captureMode === 'camera' && styles.toggleTextActive,
            ]}
          >
            Take Photo
          </Text>
        </TouchableOpacity>
      </View>

      {/* Upload Zone */}
      <TouchableOpacity
        style={styles.uploadZone}
        onPress={handleImagePick}
        activeOpacity={0.7}
      >
        {uploadedImage ? (
          <View style={styles.imagePreview}>
            <Image source={{ uri: uploadedImage }} style={styles.image} />
            <View style={styles.cropOverlay} />
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.iconCircle}>
              {captureMode === 'camera' ? (
                <Camera color="#8B8680" size={40} />
              ) : (
                <Upload color="#8B8680" size={40} />
              )}
            </View>
            <Text style={styles.emptyTitle}>
              {captureMode === 'camera' ? 'Take Ingredient Photo' : 'Upload Ingredient Photo'}
            </Text>
            <Text style={styles.emptyDescription}>
              {captureMode === 'camera' ? 'Tap to open camera' : 'Tap to browse your photos'}
            </Text>
            <Text style={styles.emptySubtext}>PNG, JPG up to 10MB</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Scan Button */}
      {uploadedImage && (
        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleScan}
          activeOpacity={0.8}
        >
          <Text style={styles.scanButtonText}>Scan Ingredients</Text>
        </TouchableOpacity>
      )}

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instructionsTitle}>Tips for best results:</Text>
        <Text style={styles.instructionsText}>
          • Ensure the ingredient list is clearly visible{'\n'}
          • Good lighting improves accuracy{'\n'}
          • Avoid glare or shadows on the label
        </Text>
      </View>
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
    marginBottom: 24,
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
  toggleContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E3DF',
    backgroundColor: '#FFFFFF',
  },
  toggleButtonActive: {
    borderColor: '#8FAA92',
    backgroundColor: '#8FAA9210',
  },
  toggleText: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6560',
  },
  toggleTextActive: {
    color: '#2B2B2B',
  },
  uploadZone: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#C5C2BB',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    marginBottom: 24,
  },
  imagePreview: {
    minHeight: 400,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 400,
    resizeMode: 'contain',
  },
  cropOverlay: {
    position: 'absolute',
    top: 32,
    left: 32,
    right: 32,
    bottom: 32,
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: '#8FAA9280',
    borderRadius: 12,
  },
  emptyState: {
    minHeight: 400,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 48,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F5F3EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontFamily: 'System',
    fontSize: 18,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  emptyDescription: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#8B8680',
    marginBottom: 8,
  },
  emptySubtext: {
    fontFamily: 'System',
    fontSize: 12,
    color: '#A8A39E',
  },
  scanButton: {
    backgroundColor: '#8FAA92',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  scanButtonText: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  instructions: {
    backgroundColor: '#F5F3EF',
    borderRadius: 12,
    padding: 16,
  },
  instructionsTitle: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '600',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  instructionsText: {
    fontFamily: 'System',
    fontSize: 13,
    color: '#6B6560',
    lineHeight: 20,
  },
});
