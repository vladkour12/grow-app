import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles, COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../styles/common';
import { MicrogreenVariety } from '../types';
import { defaultVarieties } from '../lib/microgreenData';

export default function DatabaseScreen() {
  const [varieties, setVarieties] = useState<MicrogreenVariety[]>(defaultVarieties);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [selectedVariety, setSelectedVariety] = useState<MicrogreenVariety | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<any>(null);
  const [isFullscreenVisible, setIsFullscreenVisible] = useState(false);
  
  const [newVariety, setNewVariety] = useState<Partial<MicrogreenVariety>>({
    name: '',
    scientificName: '',
    difficulty: 'Easy',
    germinationTime: '',
    growingTime: '',
    totalTime: '',
    optimalTemp: '',
    optimalHumidity: '',
    lightNeeds: 'Medium',
    waterNeeds: 'Moderate',
    notes: ''
  });

  const filteredVarieties = varieties.filter(variety =>
    variety.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    variety.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addVariety = () => {
    if (!newVariety.name || !newVariety.scientificName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const variety: MicrogreenVariety = {
      id: Date.now().toString(),
      name: newVariety.name,
      scientificName: newVariety.scientificName,
      difficulty: newVariety.difficulty || 'Easy',
      germinationTime: newVariety.germinationTime || '2-3 days',
      growingTime: newVariety.growingTime || '',
      totalTime: newVariety.totalTime || '8-12 days',
      optimalTemp: newVariety.optimalTemp || '',
      optimalHumidity: newVariety.optimalHumidity || '',
      lightNeeds: newVariety.lightNeeds || 'Medium',
      waterNeeds: newVariety.waterNeeds || 'Moderate',
      notes: newVariety.notes || ''
    };

    setVarieties([...varieties, variety]);
    setIsAddModalVisible(false);
    setNewVariety({
      name: '',
      scientificName: '',
      difficulty: 'Easy',
      germinationTime: '',
      growingTime: '',
      totalTime: '',
      optimalTemp: '',
      optimalHumidity: '',
      lightNeeds: 'Medium',
      waterNeeds: 'Moderate',
      notes: ''
    });
    Alert.alert('Success', 'New variety added successfully!');
  };

  const deleteVariety = (id: string) => {
    Alert.alert(
      'Delete Variety',
      'Are you sure you want to delete this variety?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          setVarieties(varieties.filter(v => v.id !== id));
          if (selectedVariety?.id === id) {
            setSelectedVariety(null);
          }
        }}
      ]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return COLORS.success;
      case 'Medium': return COLORS.warning;
      case 'Hard': return COLORS.error;
      case 'Medium-Difficult': return COLORS.error;
      case 'Intermediate': return COLORS.warning;
      case 'Difficult': return COLORS.error;
      default: return COLORS.gray500;
    }
  };
  
  // Use properly renamed herb images
  const herbImages = {
    adzukiBean: require('../../assets/herbs/adzuki_bean.png'),
    alfalfa: require('../../assets/herbs/alfalfa.png'),
    arugula: require('../../assets/herbs/arugula.png'),
    asianMicroMix: require('../../assets/herbs/asian_micro_mix.png'),
    basil: require('../../assets/herbs/basil.png'),
    beetBullsBlood: require('../../assets/herbs/beet_bulls_blood.png'),
    beetRed: require('../../assets/herbs/beet_red.png'),
    buckwheat: require('../../assets/herbs/buckwheat.png'),
    dillDakota: require('../../assets/herbs/dill_dakota.png'),
    dunnPea: require('../../assets/herbs/dunn_pea.png'),
    fenugreek: require('../../assets/herbs/fenugreek.png'),
    kaleRedRussian: require('../../assets/herbs/kale_red_russian.png'),
    kohlrabi: require('../../assets/herbs/kohlrabi.png'),
    komatsuna: require('../../assets/herbs/komatsuna.png'),
    lemonBalm: require('../../assets/herbs/lemon_balm.png'),
    lentils: require('../../assets/herbs/lentils.png'),
    lupine: require('../../assets/herbs/lupine.png'),
    marigoldBeauty: require('../../assets/herbs/marigold_beauty.png'),
    melonCantaloupe: require('../../assets/herbs/melon_cantaloupe.png'),
    mizunaGreen: require('../../assets/herbs/mizuna_green.png'),
    mungBean: require('../../assets/herbs/mung_bean.png'),
    mustardRedGiant: require('../../assets/herbs/mustard_red_giant.png'),
    popcorn: require('../../assets/herbs/popcorn.png'),
    radishDaikon: require('../../assets/herbs/radish_daikon.png'),
    radishRedRambo: require('../../assets/herbs/radish_red_rambo.png'),
    redAmaranth: require('../../assets/herbs/red_amaranth.png'),
    sorrelRedVeined: require('../../assets/herbs/sorrel_red_veined.png'),
    sunflowerBig: require('../../assets/herbs/sunflower_big.png'),
    turnip: require('../../assets/herbs/turnip.png'),
    // Default fallback image
    defaultImage: require('../../assets/icon.png')
  };

  // Handle opening the fullscreen image modal
  const openFullscreenImage = (image: any) => {
    setFullscreenImage(image);
    setIsFullscreenVisible(true);
  };

  const getHerbImage = (herbName: string) => {
    // Normalize the herb name to match file naming conventions
    const normalizedName = herbName.toLowerCase().trim();
    
    try {
      // Map herb names to image keys
      if (normalizedName.includes('adzuki') || (normalizedName.includes('bean') && normalizedName.includes('red'))) {
        return herbImages.adzukiBean;
      } else if (normalizedName.includes('alfalfa') || normalizedName.includes('alfaalfa')) {
        return herbImages.alfalfa;
      } else if (normalizedName.includes('arugula') || normalizedName.includes('rocket')) {
        return herbImages.arugula;
      } else if (normalizedName.includes('asian') && normalizedName.includes('mix')) {
        return herbImages.asianMicroMix;
      } else if (normalizedName.includes('basil') && !normalizedName.includes('lemon')) {
        return herbImages.basil;
      } else if (normalizedName.includes('beet') && normalizedName.includes('bull')) {
        return herbImages.beetBullsBlood;
      } else if (normalizedName.includes('beet') && normalizedName.includes('red')) {
        return herbImages.beetRed;
      } else if (normalizedName.includes('buckwheat')) {
        return herbImages.buckwheat;
      } else if (normalizedName.includes('dill') || normalizedName.includes('dakota')) {
        return herbImages.dillDakota;
      } else if (normalizedName.includes('dunn') && normalizedName.includes('pea')) {
        return herbImages.dunnPea;
      } else if (normalizedName.includes('fenugreek')) {
        return herbImages.fenugreek;
      } else if ((normalizedName.includes('kale') && normalizedName.includes('russian')) || 
                (normalizedName.includes('kale') && normalizedName.includes('red'))) {
        return herbImages.kaleRedRussian;
      } else if (normalizedName.includes('kohlrabi') || normalizedName.includes('kolhrabi')) {
        return herbImages.kohlrabi;
      } else if (normalizedName.includes('komatsuna')) {
        return herbImages.komatsuna;
      } else if (normalizedName.includes('lemon') && normalizedName.includes('balm')) {
        return herbImages.lemonBalm;
      } else if (normalizedName.includes('lentil')) {
        return herbImages.lentils;
      } else if (normalizedName.includes('lupine')) {
        return herbImages.lupine;
      } else if (normalizedName.includes('marigold')) {
        return herbImages.marigoldBeauty;
      } else if (normalizedName.includes('melon') || normalizedName.includes('cantaloupe')) {
        return herbImages.melonCantaloupe;
      } else if (normalizedName.includes('mizuna')) {
        return herbImages.mizunaGreen;
      } else if (normalizedName.includes('mung')) {
        return herbImages.mungBean;
      } else if (normalizedName.includes('mustard')) {
        return herbImages.mustardRedGiant;
      } else if (normalizedName.includes('popcorn') || normalizedName.includes('corn')) {
        return herbImages.popcorn;
      } else if (normalizedName.includes('radish') && normalizedName.includes('daikon')) {
        return herbImages.radishDaikon;
      } else if (normalizedName.includes('radish') && (normalizedName.includes('red') || normalizedName.includes('rambo'))) {
        return herbImages.radishRedRambo;
      } else if (normalizedName.includes('amaranth')) {
        return herbImages.redAmaranth;
      } else if (normalizedName.includes('sorrel') || normalizedName.includes('veined')) {
        return herbImages.sorrelRedVeined;
      } else if (normalizedName.includes('sunflower')) {
        return herbImages.sunflowerBig;
      } else if (normalizedName.includes('turnip')) {
        return herbImages.turnip;
      } else {
        // For herbs without a match, use the default image
        return herbImages.defaultImage;
      }
    } catch (error) {
      return herbImages.defaultImage;
    }
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={commonStyles.header}>
        <Text style={commonStyles.headerTitle}>Microgreens Database</Text>
        <Text style={commonStyles.headerSubtitle}>Comprehensive guide to growing microgreens</Text>
      </View>

      <ScrollView style={commonStyles.content} showsVerticalScrollIndicator={true}>
        {/* Search and Add */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search varieties..."
            placeholderTextColor="#9ca3af"
          />
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setIsAddModalVisible(true)}
          >
            <Text style={styles.addButtonText}>➕ Add Variety</Text>
          </TouchableOpacity>
        </View>

        {/* Varieties List */}
        <View style={commonStyles.section}>
          <Text style={commonStyles.sectionTitle}>Available Varieties ({filteredVarieties.length})</Text>
          {filteredVarieties.map((variety) => (
    <TouchableOpacity 
      key={variety.id} 
      style={styles.varietyCard}
              onPress={() => setSelectedVariety(variety)}
            >
              <View style={styles.varietyHeader}>
                <View style={styles.varietyInfo}>
                  <Text style={styles.varietyName}>{variety.name}</Text>
                  <Text style={styles.varietyScientific}>{variety.scientificName}</Text>
        </View>
                <View style={styles.varietyActions}>
                  <View style={[styles.difficultyBadge, { backgroundColor: `${getDifficultyColor(variety.difficulty)}20` }]}>
                    <Text style={[styles.difficultyText, { color: getDifficultyColor(variety.difficulty) }]}>
                      {variety.difficulty}
                    </Text>
        </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteVariety(variety.id)}
                  >
                    <Ionicons name="trash" size={16} color={COLORS.error} />
                  </TouchableOpacity>
      </View>
          </View>
              <View style={styles.varietyDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Germination:</Text>
                  <Text style={styles.detailValue}>{variety.germinationTime}</Text>
          </View>
          <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Growing:</Text>
                  <Text style={styles.detailValue}>{variety.growingTime}</Text>
          </View>
          <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Total Cycle:</Text>
                  <Text style={styles.detailValue}>{variety.totalTime}</Text>
          </View>
          <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Optimal Temp:</Text>
                  <Text style={styles.detailValue}>{variety.optimalTemp}</Text>
          </View>
                {variety.traySeeding && (
          <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Per Tray:</Text>
                    <Text style={styles.detailValue}>{variety.traySeeding.gramsPerTray}g</Text>
          </View>
                )}
                {variety.pricing && (
                  <View style={styles.pricingRow}>
                    <Text style={styles.detailLabel}>Pricing:</Text>
                    <Text style={styles.detailValue}>
                      €{variety.pricing['500g'].price}/500g • €{variety.pricing['1kg'].price}/1kg
          </Text>
        </View>
                )}
      </View>
    </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Add Variety Modal */}
      <Modal
        visible={isAddModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Variety</Text>
              <TouchableOpacity
                style={styles.closeIconButton}
                onPress={() => setIsAddModalVisible(false)}
              >
                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalScrollView} showsVerticalScrollIndicator={false}>
              <View style={styles.modalBody}>
            <TextInput
              style={styles.input}
              value={newVariety.name}
              onChangeText={(text) => setNewVariety({...newVariety, name: text})}
                  placeholder="Variety name"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={styles.input}
              value={newVariety.scientificName}
              onChangeText={(text) => setNewVariety({...newVariety, scientificName: text})}
                  placeholder="Scientific name"
              placeholderTextColor="#9ca3af"
            />

                <Text style={styles.label}>Difficulty</Text>
                <View style={styles.difficultySelector}>
                  {['Easy', 'Medium', 'Hard'].map((diff) => (
                <TouchableOpacity
                      key={diff}
                  style={[
                        styles.difficultyOption,
                        newVariety.difficulty === diff && styles.difficultyOptionSelected
                      ]}
                      onPress={() => setNewVariety({...newVariety, difficulty: diff as any})}
                    >
                      <Text style={[
                        styles.difficultyOptionText,
                        newVariety.difficulty === diff && { color: COLORS.textInverse }
                      ]}>
                        {diff}
                      </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.input}
                  value={newVariety.germinationTime}
                  onChangeText={(text) => setNewVariety({...newVariety, germinationTime: text})}
                  placeholder="Germination time (e.g., 2-3 days)"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={styles.input}
                  value={newVariety.growingTime}
                  onChangeText={(text) => setNewVariety({...newVariety, growingTime: text})}
                  placeholder="Growing time (e.g., 6-8 days)"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={styles.input}
                  value={newVariety.totalTime}
                  onChangeText={(text) => setNewVariety({...newVariety, totalTime: text})}
                  placeholder="Total growing cycle (e.g., 8-12 days)"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={styles.input}
                  value={newVariety.optimalTemp}
                  onChangeText={(text) => setNewVariety({...newVariety, optimalTemp: text})}
                  placeholder="Optimal temperature (e.g., 18-24°C)"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={styles.input}
                  value={newVariety.optimalHumidity}
                  onChangeText={(text) => setNewVariety({...newVariety, optimalHumidity: text})}
                  placeholder="Optimal humidity (e.g., 60-80%)"
              placeholderTextColor="#9ca3af"
            />

                <Text style={styles.label}>Light Needs</Text>
                <View style={styles.difficultySelector}>
                  {['Low', 'Medium', 'High'].map((light) => (
            <TouchableOpacity
                      key={light}
                      style={[
                        styles.difficultyOption,
                        newVariety.lightNeeds === light && styles.difficultyOptionSelected
                      ]}
                      onPress={() => setNewVariety({...newVariety, lightNeeds: light as any})}
                    >
                      <Text style={[
                        styles.difficultyOptionText,
                        newVariety.lightNeeds === light && { color: COLORS.textInverse }
                      ]}>
                        {light}
              </Text>
            </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.label}>Water Needs</Text>
                <View style={styles.difficultySelector}>
                  {['Low', 'Moderate', 'High'].map((water) => (
                <TouchableOpacity
                      key={water}
                      style={[
                        styles.difficultyOption,
                        newVariety.waterNeeds === water && styles.difficultyOptionSelected
                      ]}
                      onPress={() => setNewVariety({...newVariety, waterNeeds: water as any})}
                    >
                      <Text style={[
                        styles.difficultyOptionText,
                        newVariety.waterNeeds === water && { color: COLORS.textInverse }
                      ]}>
                        {water}
                      </Text>
                </TouchableOpacity>
                  ))}
              </View>

                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={newVariety.notes}
                  onChangeText={(text) => setNewVariety({...newVariety, notes: text})}
                  placeholder="Any special notes about this variety"
                  placeholderTextColor="#9ca3af"
                  multiline
                  numberOfLines={3}
                />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setIsAddModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={addVariety}
              >
                    <Text style={styles.saveButtonText}>Add Variety</Text>
              </TouchableOpacity>
            </View>
            </View>
          </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Variety Details Modal */}
      <Modal
        visible={!!selectedVariety}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedVariety(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedVariety && (
              <>
                <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedVariety.name}</Text>
                  <TouchableOpacity
                    style={styles.closeIconButton}
                    onPress={() => setSelectedVariety(null)}
                  >
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                      </View>
                
                <ScrollView 
                  style={styles.modalScrollView}
                  contentContainerStyle={{paddingBottom: 20}}
                  showsVerticalScrollIndicator={true}
                >
                  <View style={styles.modalBody}>
                    <TouchableOpacity 
                      style={styles.imageContainer}
                      onPress={() => openFullscreenImage(getHerbImage(selectedVariety.name))}
                      activeOpacity={0.9}
                    >
                      <Image
                        source={getHerbImage(selectedVariety.name)}
                        style={styles.herbImage}
                        resizeMode="cover"
                      />
                      <View style={styles.zoomHint}>
                        <Ionicons name="search" size={16} color={COLORS.textInverse} />
                        <Text style={styles.zoomHintText}>Tap to zoom</Text>
              </View>
            </TouchableOpacity>
                    <Text style={styles.scientificName}>{selectedVariety.scientificName}</Text>
                    
                    <View style={styles.detailSection}>
                      <Text style={styles.sectionTitle}>Growing Information</Text>
                      <View style={styles.detailGrid}>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Difficulty</Text>
                          <Text style={[styles.detailValue, { color: getDifficultyColor(selectedVariety.difficulty) }]}>
                            {selectedVariety.difficulty}
                  </Text>
          </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Germination Time</Text>
                          <Text style={styles.detailValue}>{selectedVariety.germinationTime}</Text>
        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Growing Time</Text>
                          <Text style={styles.detailValue}>{selectedVariety.growingTime}</Text>
                        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Total Growing Cycle</Text>
                          <Text style={styles.detailValue}>{selectedVariety.totalTime}</Text>
                        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Optimal Temp</Text>
                          <Text style={styles.detailValue}>{selectedVariety.optimalTemp}</Text>
                        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Optimal Humidity</Text>
                          <Text style={styles.detailValue}>{selectedVariety.optimalHumidity}</Text>
                        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Light Needs</Text>
                          <Text style={styles.detailValue}>{selectedVariety.lightNeeds}</Text>
                        </View>
                        <View style={styles.detailItem}>
                          <Text style={styles.detailLabel}>Water Needs</Text>
                          <Text style={styles.detailValue}>{selectedVariety.waterNeeds}</Text>
                        </View>
                      </View>
                    </View>

                    {selectedVariety.traySeeding && (
                      <View style={styles.detailSection}>
                        <Text style={styles.sectionTitle}>Tray Seeding Details</Text>
                        <View style={styles.detailGrid}>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Grams per 10x20 Tray</Text>
                            <Text style={styles.detailValue}>{selectedVariety.traySeeding.gramsPerTray}g</Text>
                          </View>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Trays from 500g</Text>
                            <Text style={styles.detailValue}>{selectedVariety.traySeeding.traysPer500g}</Text>
                          </View>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Trays from 1kg</Text>
                            <Text style={styles.detailValue}>{selectedVariety.traySeeding.traysPer1kg}</Text>
                          </View>
                        </View>
                      </View>
                    )}

                    {selectedVariety.pricing && (
                      <View style={styles.detailSection}>
                        <Text style={styles.sectionTitle}>Pricing & Yields</Text>
                        <View style={styles.detailGrid}>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>500g Package</Text>
                            <Text style={styles.detailValue}>€{selectedVariety.pricing['500g'].price} ({selectedVariety.pricing['500g'].trays} trays)</Text>
                          </View>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>1kg Package</Text>
                            <Text style={styles.detailValue}>€{selectedVariety.pricing['1kg'].price} ({selectedVariety.pricing['1kg'].trays} trays)</Text>
                          </View>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Price per Tray (500g)</Text>
                            <Text style={styles.detailValue}>€{selectedVariety.pricing['500g'].pricePerTray}</Text>
                          </View>
                          <View style={styles.detailItem}>
                            <Text style={styles.detailLabel}>Price per Tray (1kg)</Text>
                            <Text style={styles.detailValue}>€{selectedVariety.pricing['1kg'].pricePerTray}</Text>
                          </View>
                        </View>
                      </View>
                    )}

                    {selectedVariety.notes && (
                      <View style={styles.notesSection}>
                        <Text style={styles.sectionTitle}>Notes</Text>
                        <Text style={styles.notesText}>{selectedVariety.notes}</Text>
                </View>
                    )}
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Fullscreen Image Modal */}
      <Modal
        visible={isFullscreenVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsFullscreenVisible(false)}
      >
        <View style={styles.fullscreenContainer}>
          <TouchableOpacity 
            style={styles.fullscreenCloseButton}
            onPress={() => setIsFullscreenVisible(false)}
          >
            <Ionicons name="close-circle" size={36} color={COLORS.textInverse} />
          </TouchableOpacity>
          
          <View style={styles.fullscreenImageWrapper}>
            {fullscreenImage && (
              <Image
                source={fullscreenImage}
                style={styles.fullscreenImage}
                resizeMode="contain"
              />
            )}
          </View>
          
                  <TouchableOpacity
            style={styles.fullscreenBackButton}
            onPress={() => setIsFullscreenVisible(false)}
                  >
            <Text style={styles.fullscreenButtonText}>Back to Details</Text>
                  </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchSection: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
  },
  varietyCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  varietyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  varietyInfo: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  varietyName: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  varietyScientific: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  varietyActions: {
    alignItems: 'flex-end',
    gap: SPACING.xs,
  },
  difficultyBadge: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  difficultyText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
  },
  deleteButton: {
    padding: SPACING.xs,
  },
  varietyDetails: {
    gap: SPACING.xs,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textPrimary,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    margin: SPACING.lg,
    width: '90%',
    maxWidth: 400,
    height: '80%', // Changed from maxHeight to fixed height
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  closeIconButton: {
    padding: SPACING.xs,
  },
  modalScrollView: {
    flex: 1,
    height: '100%',
  },
  modalBody: {
    padding: SPACING.lg,
  },
  modalTitle: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  scientificName: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  detailSection: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  detailGrid: {
    gap: SPACING.sm,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  notesSection: {
    marginBottom: SPACING.md,
  },
  notesText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  difficultySelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.sm,
  },
  difficultyOption: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray300,
  },
  difficultyOptionSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  difficultyOptionText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textPrimary,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.sm,
  },
  modalButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.gray100,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    marginRight: SPACING.xs,
  },
  cancelButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    marginLeft: SPACING.xs,
  },
  saveButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textInverse,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  herbImage: {
    width: '100%',
    height: 200,
    borderRadius: BORDER_RADIUS.md,
  },
  zoomHint: {
    position: 'absolute',
    bottom: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: BORDER_RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  zoomHintText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.caption.fontSize,
    marginLeft: 4,
  },
  fullscreenContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenCloseButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
  },
  fullscreenImageWrapper: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: '100%',
    height: '100%',
  },
  fullscreenBackButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
  },
  fullscreenButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
});
