import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
  ImageBackground,
} from 'react-native';
import { useStore } from '../store/useStore';
import { microgreensDatabase } from '../lib/microgreensData';
import { MicrogreenVariety } from '../types';
import { 
  formatDate, 
  getGerminationStage, 
  getGerminationProgress,
  calculateExpectedHarvestDate,
  UI_COLORS,
  UI_SPACING 
} from '../utils/helpers';
import { commonStyles } from '../styles/common';

export default function CropsScreen() {
  const { crops, addCrop } = useStore();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedVariety, setSelectedVariety] = useState<MicrogreenVariety | null>(null);

  const handleAddCrop = () => {
    if (!selectedVariety) {
      Alert.alert('Error', 'Please select a microgreen variety');
      return;
    }

    const crop = {
      name: selectedVariety.name,
      type: 'microgreens' as const,
      quantity: selectedVariety.trayDensity10x20,
      daysPlanted: 0,
      daysToHarvest: selectedVariety.totalGrowingTime.max,
      expectedHarvestDate: calculateExpectedHarvestDate(selectedVariety.totalGrowingTime.max),
      status: 'growing' as const,
      germinationStage: 'seeded' as const,
      daysInGermination: 0,
      daysInSprout: 0,
      daysInGrowth: 0,
    };

    addCrop(crop);
    setIsModalVisible(false);
    setSelectedVariety(null);
  };

  const activeCrops = crops.filter(crop => crop.status === 'growing');
  const harvestedCrops = crops.filter(crop => crop.status === 'harvested');

  return (
    <ImageBackground
      source={require('../../assets/logo.png')}
      style={commonStyles.backgroundImage}
      resizeMode="center"
    >
      <View style={commonStyles.container}>
        <View style={commonStyles.header}>
          <Text style={commonStyles.title}>Crops</Text>
          <Text style={commonStyles.subtitle}>Manage your growing microgreens</Text>
        </View>

        <ScrollView 
          style={commonStyles.scrollView} 
          contentContainerStyle={commonStyles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          {/* Active Crops */}
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Active Crops</Text>
            {activeCrops.map((crop) => (
              <View key={crop.id} style={commonStyles.card}>
                <View style={commonStyles.cardHeader}>
                  <Text style={commonStyles.cardTitle}>{crop.name}</Text>
                  <Text style={commonStyles.cardStatus}>{crop.status}</Text>
                </View>
                <View style={styles.cropDetails}>
                  <Text style={styles.cropInfo}>Quantity: {crop.quantity}g</Text>
                  <Text style={styles.cropInfo}>Days planted: {crop.daysPlanted}</Text>
                  <Text style={styles.cropInfo}>Days to harvest: {crop.daysToHarvest - crop.daysPlanted}</Text>
                  <Text style={styles.cropInfo}>Expected harvest: {formatDate(crop.expectedHarvestDate)}</Text>
                  <Text style={styles.cropInfo}>Stage: {getGerminationStage(crop.daysPlanted, crop.daysToHarvest)}</Text>
                </View>
                <View style={commonStyles.progressContainer}>
                  <Text style={commonStyles.progressLabel}>Germination Progress</Text>
                  <View style={commonStyles.progressBar}>
                    <View 
                      style={[commonStyles.progressFill, { width: `${getGerminationProgress(crop.daysPlanted, crop.daysToHarvest)}%` }]} 
                    />
                  </View>
                  <Text style={commonStyles.progressText}>
                    {getGerminationProgress(crop.daysPlanted, crop.daysToHarvest).toFixed(0)}% complete
                  </Text>
                </View>
              </View>
            ))}
            {activeCrops.length === 0 && (
              <Text style={commonStyles.emptyText}>No active crops</Text>
            )}
          </View>

          {/* Harvested Crops */}
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Harvested Crops</Text>
            {harvestedCrops.map((crop) => (
              <View key={crop.id} style={commonStyles.card}>
                <View style={commonStyles.cardHeader}>
                  <Text style={commonStyles.cardTitle}>{crop.name}</Text>
                  <Text style={commonStyles.cardStatus}>{crop.status}</Text>
                </View>
                <View style={styles.cropDetails}>
                  <Text style={styles.cropInfo}>Quantity: {crop.quantity}g</Text>
                  <Text style={styles.cropInfo}>Harvested on: {formatDate(crop.expectedHarvestDate)}</Text>
                </View>
              </View>
            ))}
            {harvestedCrops.length === 0 && (
              <Text style={commonStyles.emptyText}>No harvested crops</Text>
            )}
          </View>
        </ScrollView>

        {/* Add Crop Button */}
        <TouchableOpacity
          style={[commonStyles.button, styles.addButton]}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={commonStyles.buttonText}>+ Add Crop</Text>
        </TouchableOpacity>

        {/* Add Crop Modal */}
        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsModalVisible(false)}
        >
          <View style={commonStyles.modalOverlay}>
            <View style={commonStyles.modalContent}>
              <Text style={commonStyles.modalTitle}>Add New Crop</Text>
              
              <Text style={commonStyles.inputLabel}>Select Microgreen Variety</Text>
              <ScrollView style={styles.varietiesList}>
                {microgreensDatabase.map((variety) => (
                  <TouchableOpacity
                    key={variety.id}
                    style={[
                      styles.varietyOption,
                      selectedVariety?.id === variety.id && styles.varietyOptionSelected
                    ]}
                    onPress={() => setSelectedVariety(variety)}
                  >
                    <Text style={styles.varietyName}>{variety.name}</Text>
                    <Text style={styles.varietyDetails}>
                      {variety.totalGrowingTime.min}-{variety.totalGrowingTime.max} days • {variety.difficultyLevel} • {variety.trayDensity10x20}g per tray
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {selectedVariety && (
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setIsModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={handleAddCrop}
                  >
                    <Text style={styles.saveButtonText}>Add Crop</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  cropDetails: {
    marginBottom: UI_SPACING.md,
  },
  cropInfo: {
    fontSize: 14,
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  addButton: {
    position: 'absolute',
    bottom: UI_SPACING.xl,
    left: UI_SPACING.xl,
    right: UI_SPACING.xl,
  },
  varietiesList: {
    maxHeight: 150,
    marginBottom: UI_SPACING.lg,
  },
  varietyOption: {
    padding: UI_SPACING.md,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    marginBottom: UI_SPACING.xs,
    borderWidth: 1,
    borderColor: UI_COLORS.border,
  },
  varietyOptionSelected: {
    backgroundColor: UI_COLORS.primary,
    borderColor: UI_COLORS.primary,
  },
  varietyName: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.text,
    marginBottom: 2,
  },
  varietyDetails: {
    fontSize: 11,
    color: UI_COLORS.textSecondary,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: UI_SPACING.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: UI_COLORS.secondary,
    borderWidth: 1,
    borderColor: UI_COLORS.border,
    marginRight: UI_SPACING.xs,
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.text,
  },
  saveButton: {
    backgroundColor: UI_COLORS.primary,
    marginLeft: UI_SPACING.xs,
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.text,
  },
});
