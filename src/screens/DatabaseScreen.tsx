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
  Dimensions
} from 'react-native';
import { microgreensDatabase } from '../lib/microgreensData';
import { MicrogreenVariety } from '../types';

const { width } = Dimensions.get('window');

export default function DatabaseScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isImagePickerVisible, setIsImagePickerVisible] = useState(false);
  const [isVarietyDetailsVisible, setIsVarietyDetailsVisible] = useState(false);
  const [isVarietySelectVisible, setIsVarietySelectVisible] = useState(false);
  const [selectedVariety, setSelectedVariety] = useState<MicrogreenVariety | null>(null);
  const [newVariety, setNewVariety] = useState<Partial<MicrogreenVariety>>({
    name: '',
    scientificName: '',
    seedCategory: '🌿',
    difficultyLevel: '⭐',
    seedCountPerGram: 0,
    trayDensity10x20: 0,
    sproutInLowTemp: false,
    soakingRequired: false,
    wateringNeeds: '💧💧',
    blackoutDays: 0,
    underLightDays: 0,
    totalGrowingTime: { min: 0, max: 0, unit: 'days' },
    taste: '',
    stemColor: '',
    leavesColor: '',
    nutritionalBenefits: [],
    optimalTemperature: { min: 0, max: 0, unit: '°C' },
    optimalHumidity: { min: 0, max: 0, unit: '%' },
    lightRequirements: 'Medium',
    waterNeeds: 'Moderate',
    difficulty: 'Easy',
    growingNotes: [],
    commonUses: [],
    imageUrl: ''
  });

  const imageOptions = [
    { name: 'Arugula', url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop' },
    { name: 'Sunflower', url: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&h=300&fit=crop' },
    { name: 'Basil', url: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=400&h=300&fit=crop' },
    { name: 'Kale', url: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?w=400&h=300&fit=crop' },
    { name: 'Broccoli', url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop' },
    { name: 'Custom URL', url: 'custom' }
  ];

  const filteredVarieties = microgreensDatabase.filter(variety =>
    variety.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    variety.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectImage = (option: { name: string; url: string }) => {
    if (option.url === 'custom') {
      Alert.prompt(
        'Enter Image URL',
        'Please enter the URL for your image:',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'OK', onPress: (url) => {
            if (url) {
              setNewVariety({ ...newVariety, imageUrl: url });
            }
          }}
        ],
        'plain-text'
      );
    } else {
      setNewVariety({ ...newVariety, imageUrl: option.url });
    }
    setIsImagePickerVisible(false);
  };

  const addVariety = () => {
    if (!newVariety.name || !newVariety.scientificName) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const variety: MicrogreenVariety = {
      id: Date.now().toString(),
      name: newVariety.name!,
      scientificName: newVariety.scientificName!,
      seedCategory: newVariety.seedCategory!,
      difficultyLevel: newVariety.difficultyLevel!,
      seedCountPerGram: newVariety.seedCountPerGram!,
      trayDensity10x20: newVariety.trayDensity10x20!,
      sproutInLowTemp: newVariety.sproutInLowTemp!,
      soakingRequired: newVariety.soakingRequired!,
      wateringNeeds: newVariety.wateringNeeds!,
      blackoutDays: newVariety.blackoutDays!,
      underLightDays: newVariety.underLightDays!,
      totalGrowingTime: newVariety.totalGrowingTime!,
      taste: newVariety.taste!,
      stemColor: newVariety.stemColor!,
      leavesColor: newVariety.leavesColor!,
      nutritionalBenefits: newVariety.nutritionalBenefits!,
      optimalTemperature: newVariety.optimalTemperature!,
      optimalHumidity: newVariety.optimalHumidity!,
      lightRequirements: newVariety.lightRequirements!,
      waterNeeds: newVariety.waterNeeds!,
      difficulty: newVariety.difficulty!,
      growingNotes: newVariety.growingNotes!,
      commonUses: newVariety.commonUses!,
      imageUrl: newVariety.imageUrl
    };

    // In a real app, you would save this to your database
    Alert.alert('Success', `${variety.name} has been added to the database!`);
    setIsModalVisible(false);
    setNewVariety({
      name: '',
      scientificName: '',
      seedCategory: '🌿',
      difficultyLevel: '⭐',
      seedCountPerGram: 0,
      trayDensity10x20: 0,
      sproutInLowTemp: false,
      soakingRequired: false,
      wateringNeeds: '💧💧',
      blackoutDays: 0,
      underLightDays: 0,
      totalGrowingTime: { min: 0, max: 0, unit: 'days' },
      taste: '',
      stemColor: '',
      leavesColor: '',
      nutritionalBenefits: [],
      optimalTemperature: { min: 0, max: 0, unit: '°C' },
      optimalHumidity: { min: 0, max: 0, unit: '%' },
      lightRequirements: 'Medium',
      waterNeeds: 'Moderate',
      difficulty: 'Easy',
      growingNotes: [],
      commonUses: [],
      imageUrl: ''
    });
  };

  const handleVarietySelect = (variety: MicrogreenVariety) => {
    setSelectedVariety(variety);
    setIsVarietySelectVisible(true);
  };

  const showVarietyDetails = (variety: MicrogreenVariety) => {
    setSelectedVariety(variety);
    setIsVarietyDetailsVisible(true);
  };

  const renderVarietyCard = (variety: MicrogreenVariety) => (
    <TouchableOpacity 
      key={variety.id} 
      style={styles.varietyCard}
      onPress={() => handleVarietySelect(variety)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.varietyBasicInfo}>
          <Text style={styles.varietyName} numberOfLines={1}>{variety.name}</Text>
          <Text style={styles.scientificName} numberOfLines={1}>{variety.scientificName}</Text>
        </View>
        <View style={styles.varietyIcons}>
          <Text style={styles.seedCategory}>{variety.seedCategory}</Text>
          <Text style={styles.difficultyLevel}>{variety.difficultyLevel}</Text>
        </View>
      </View>
      
      <View style={styles.cardContent}>
        <View style={styles.quickStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Time:</Text>
            <Text style={styles.statValue}>{variety.totalGrowingTime.min}-{variety.totalGrowingTime.max}d</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Temp:</Text>
            <Text style={styles.statValue}>{variety.optimalTemperature.min}-{variety.optimalTemperature.max}°C</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Water:</Text>
            <Text style={styles.statValue}>{variety.wateringNeeds}</Text>
          </View>
        </View>
        
        <View style={styles.detailedStats}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Seeds/g:</Text>
            <Text style={styles.detailValue}>{variety.seedCountPerGram}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tray Density:</Text>
            <Text style={styles.detailValue}>{variety.trayDensity10x20}g</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Blackout:</Text>
            <Text style={styles.detailValue}>{variety.blackoutDays}d</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Light:</Text>
            <Text style={styles.detailValue}>{variety.underLightDays}d</Text>
          </View>
        </View>
        
        <Text style={styles.tasteText} numberOfLines={1}>
          Taste: {variety.taste}
        </Text>
        
        <View style={styles.nutritionalPreview}>
          <Text style={styles.nutritionalLabel}>Key Nutrients:</Text>
          <Text style={styles.nutritionalValue} numberOfLines={1}>
            {variety.nutritionalBenefits.slice(0, 4).join(', ')}
            {variety.nutritionalBenefits.length > 4 ? '...' : ''}
          </Text>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.tapForMore}>Tap for complete details →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Microgreens Database</Text>
        <Text style={styles.subtitle}>Comprehensive growing guide for {microgreensDatabase.length} varieties</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search microgreens..."
          placeholderTextColor="#9ca3af"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.addButtonText}>+ Add New</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.varietiesContainer}>
          {filteredVarieties.map(renderVarietyCard)}
        </View>
      </ScrollView>

      {/* Add New Variety Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <ScrollView style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Microgreen Variety</Text>
            
            <Text style={styles.inputLabel}>Name *</Text>
            <TextInput
              style={styles.input}
              value={newVariety.name}
              onChangeText={(text) => setNewVariety({...newVariety, name: text})}
              placeholder="e.g., Radish"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Scientific Name *</Text>
            <TextInput
              style={styles.input}
              value={newVariety.scientificName}
              onChangeText={(text) => setNewVariety({...newVariety, scientificName: text})}
              placeholder="e.g., Raphanus sativus"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Seed Category</Text>
            <View style={styles.pickerButtons}>
              {(['🌱', '🌿', '🍃', '🌸'] as const).map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.pickerButton,
                    newVariety.seedCategory === category && styles.pickerButtonActive
                  ]}
                  onPress={() => setNewVariety({...newVariety, seedCategory: category})}
                >
                  <Text style={styles.pickerButtonText}>{category}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Difficulty Level</Text>
            <View style={styles.pickerButtons}>
              {(['⭐', '⭐⭐', '⭐⭐⭐'] as const).map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.pickerButton,
                    newVariety.difficultyLevel === level && styles.pickerButtonActive
                  ]}
                  onPress={() => setNewVariety({...newVariety, difficultyLevel: level})}
                >
                  <Text style={styles.pickerButtonText}>{level}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Seed Count per Gram</Text>
            <TextInput
              style={styles.input}
              value={newVariety.seedCountPerGram?.toString() || ''}
              onChangeText={(text) => setNewVariety({...newVariety, seedCountPerGram: parseInt(text) || 0})}
              placeholder="e.g., 400"
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Tray Density (10x20 tray in grams)</Text>
            <TextInput
              style={styles.input}
              value={newVariety.trayDensity10x20?.toString() || ''}
              onChangeText={(text) => setNewVariety({...newVariety, trayDensity10x20: parseInt(text) || 0})}
              placeholder="e.g., 15"
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Blackout Days</Text>
            <TextInput
              style={styles.input}
              value={newVariety.blackoutDays?.toString() || ''}
              onChangeText={(text) => setNewVariety({...newVariety, blackoutDays: parseInt(text) || 0})}
              placeholder="e.g., 2"
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Under Light Days</Text>
            <TextInput
              style={styles.input}
              value={newVariety.underLightDays?.toString() || ''}
              onChangeText={(text) => setNewVariety({...newVariety, underLightDays: parseInt(text) || 0})}
              placeholder="e.g., 5"
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Growing Time Range (days)</Text>
            <View style={styles.rangeInputs}>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.totalGrowingTime?.min?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  totalGrowingTime: {
                    ...newVariety.totalGrowingTime!,
                    min: parseInt(text) || 0
                  }
                })}
                placeholder="Min"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.rangeSeparator}>-</Text>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.totalGrowingTime?.max?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  totalGrowingTime: {
                    ...newVariety.totalGrowingTime!,
                    max: parseInt(text) || 0
                  }
                })}
                placeholder="Max"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <Text style={styles.inputLabel}>Temperature Range (°C)</Text>
            <View style={styles.rangeInputs}>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.optimalTemperature?.min?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  optimalTemperature: {
                    ...newVariety.optimalTemperature!,
                    min: parseInt(text) || 0
                  }
                })}
                placeholder="Min"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.rangeSeparator}>-</Text>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.optimalTemperature?.max?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  optimalTemperature: {
                    ...newVariety.optimalTemperature!,
                    max: parseInt(text) || 0
                  }
                })}
                placeholder="Max"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <Text style={styles.inputLabel}>Humidity Range (%)</Text>
            <View style={styles.rangeInputs}>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.optimalHumidity?.min?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  optimalHumidity: {
                    ...newVariety.optimalHumidity!,
                    min: parseInt(text) || 0
                  }
                })}
                placeholder="Min"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.rangeSeparator}>-</Text>
              <TextInput
                style={[styles.input, styles.rangeInput]}
                value={newVariety.optimalHumidity?.max?.toString() || ''}
                onChangeText={(text) => setNewVariety({
                  ...newVariety, 
                  optimalHumidity: {
                    ...newVariety.optimalHumidity!,
                    max: parseInt(text) || 0
                  }
                })}
                placeholder="Max"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <Text style={styles.inputLabel}>Taste</Text>
            <TextInput
              style={styles.input}
              value={newVariety.taste}
              onChangeText={(text) => setNewVariety({...newVariety, taste: text})}
              placeholder="e.g., Peppery, spicy"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Stem Color</Text>
            <TextInput
              style={styles.input}
              value={newVariety.stemColor}
              onChangeText={(text) => setNewVariety({...newVariety, stemColor: text})}
              placeholder="e.g., white"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Leaves Color</Text>
            <TextInput
              style={styles.input}
              value={newVariety.leavesColor}
              onChangeText={(text) => setNewVariety({...newVariety, leavesColor: text})}
              placeholder="e.g., dark green"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Nutritional Benefits (comma-separated)</Text>
            <TextInput
              style={styles.input}
              value={newVariety.nutritionalBenefits?.join(', ') || ''}
              onChangeText={(text) => setNewVariety({...newVariety, nutritionalBenefits: text.split(',').map(s => s.trim())})}
              placeholder="e.g., A, C, K, Ca, Fe"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Growing Notes (comma-separated)</Text>
            <TextInput
              style={styles.input}
              value={newVariety.growingNotes?.join(', ') || ''}
              onChangeText={(text) => setNewVariety({...newVariety, growingNotes: text.split(',').map(s => s.trim())})}
              placeholder="e.g., Fast growing, Harvest early"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Common Uses (comma-separated)</Text>
            <TextInput
              style={styles.input}
              value={newVariety.commonUses?.join(', ') || ''}
              onChangeText={(text) => setNewVariety({...newVariety, commonUses: text.split(',').map(s => s.trim())})}
              placeholder="e.g., Salads, Garnishes, Sandwiches"
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.inputLabel}>Image</Text>
            <TouchableOpacity
              style={styles.imageSelectorButton}
              onPress={() => setIsImagePickerVisible(true)}
            >
              <Text style={styles.imageSelectorButtonText}>
                {newVariety.imageUrl ? 'Change Image' : 'Select Image'}
              </Text>
            </TouchableOpacity>
            
            {newVariety.imageUrl && (
              <View style={styles.selectedImageContainer}>
                <Image
                  source={{ uri: newVariety.imageUrl }}
                  style={styles.selectedImage}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => setNewVariety({...newVariety, imageUrl: ''})}
                >
                  <Text style={styles.removeImageButtonText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={addVariety}
              >
                <Text style={styles.saveButtonText}>Save Variety</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Image Picker Modal */}
      <Modal
        visible={isImagePickerVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsImagePickerVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.imagePickerContent}>
            <Text style={styles.imagePickerTitle}>Select an Image</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.imageGrid}>
                {imageOptions.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.imageOption}
                    onPress={() => selectImage(option)}
                  >
                    {option.url === 'custom' ? (
                      <View style={styles.customImageOption}>
                        <Text style={styles.customImageText}>Custom URL</Text>
                      </View>
                    ) : (
                      <Image
                        source={{ uri: option.url }}
                        style={styles.imageOptionImage}
                        resizeMode="cover"
                      />
                    )}
                    <Text style={styles.imageOptionName}>{option.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            <TouchableOpacity
              style={styles.closeImagePickerButton}
              onPress={() => setIsImagePickerVisible(false)}
            >
              <Text style={styles.closeImagePickerButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Variety Selection Modal */}
      <Modal
        visible={isVarietySelectVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsVarietySelectVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedVariety && (
              <>
                <Text style={styles.modalTitle}>{selectedVariety.name}</Text>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Scientific Name:</Text> {selectedVariety.scientificName}
                  </Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Growing Specifications:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Growing Time: {selectedVariety.totalGrowingTime.min}-{selectedVariety.totalGrowingTime.max} days</Text>
                  <Text style={styles.detailText}>• Difficulty: {selectedVariety.difficulty}</Text>
                  <Text style={styles.detailText}>• Seeds per gram: {selectedVariety.seedCountPerGram}</Text>
                  <Text style={styles.detailText}>• Tray density: {selectedVariety.trayDensity10x20}g (10x20 tray)</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Environmental Requirements:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Temperature: {selectedVariety.optimalTemperature.min}-{selectedVariety.optimalTemperature.max}°C</Text>
                  <Text style={styles.detailText}>• Humidity: {selectedVariety.optimalHumidity.min}-{selectedVariety.optimalHumidity.max}%</Text>
                  <Text style={styles.detailText}>• Watering: {selectedVariety.wateringNeeds}</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Characteristics:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Taste: {selectedVariety.taste}</Text>
                  <Text style={styles.detailText}>• Stem Color: {selectedVariety.stemColor}</Text>
                  <Text style={styles.detailText}>• Leaves Color: {selectedVariety.leavesColor}</Text>
                </ScrollView>
                
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setIsVarietySelectVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Close</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={() => {
                      setIsVarietySelectVisible(false);
                      showVarietyDetails(selectedVariety);
                    }}
                  >
                    <Text style={styles.saveButtonText}>View Full Details</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Variety Details Modal */}
      <Modal
        visible={isVarietyDetailsVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsVarietyDetailsVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedVariety && (
              <>
                <Text style={styles.modalTitle}>{selectedVariety.name} - Complete Details</Text>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Scientific Name:</Text> {selectedVariety.scientificName}
                  </Text>
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Seed Category:</Text> {selectedVariety.seedCategory}
                  </Text>
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Difficulty Level:</Text> {selectedVariety.difficultyLevel}
                  </Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Growing Specifications:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Seed Count: {selectedVariety.seedCountPerGram} per gram</Text>
                  <Text style={styles.detailText}>• Tray Density: {selectedVariety.trayDensity10x20}g (10x20 tray)</Text>
                  <Text style={styles.detailText}>• Blackout Period: {selectedVariety.blackoutDays} days</Text>
                  <Text style={styles.detailText}>• Under Light: {selectedVariety.underLightDays} days</Text>
                  <Text style={styles.detailText}>• Total Growing Time: {selectedVariety.totalGrowingTime.min}-{selectedVariety.totalGrowingTime.max} days</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Environmental Requirements:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Temperature: {selectedVariety.optimalTemperature.min}-{selectedVariety.optimalTemperature.max}°C</Text>
                  <Text style={styles.detailText}>• Humidity: {selectedVariety.optimalHumidity.min}-{selectedVariety.optimalHumidity.max}%</Text>
                  <Text style={styles.detailText}>• Light Requirements: {selectedVariety.lightRequirements}</Text>
                  <Text style={styles.detailText}>• Water Needs: {selectedVariety.waterNeeds}</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Growing Conditions:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Sprouts in Low Temp: {selectedVariety.sproutInLowTemp ? 'Yes' : 'No'}</Text>
                  <Text style={styles.detailText}>• Soaking Required: {selectedVariety.soakingRequired ? 'Yes' : 'No'}</Text>
                  <Text style={styles.detailText}>• Watering Frequency: {selectedVariety.wateringNeeds}</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Characteristics:</Text>
                  </Text>
                  <Text style={styles.detailText}>• Taste: {selectedVariety.taste}</Text>
                  <Text style={styles.detailText}>• Stem Color: {selectedVariety.stemColor}</Text>
                  <Text style={styles.detailText}>• Leaves Color: {selectedVariety.leavesColor}</Text>
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Nutritional Benefits:</Text>
                  </Text>
                  {selectedVariety.nutritionalBenefits.map((benefit, index) => (
                    <Text key={index} style={styles.detailText}>• {benefit}</Text>
                  ))}
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Growing Notes:</Text>
                  </Text>
                  {selectedVariety.growingNotes.map((note, index) => (
                    <Text key={index} style={styles.detailText}>• {note}</Text>
                  ))}
                  
                  <Text style={styles.detailSection}>
                    <Text style={styles.detailSectionTitle}>Common Uses:</Text>
                  </Text>
                  {selectedVariety.commonUses.map((use, index) => (
                    <Text key={index} style={styles.detailText}>• {use}</Text>
                  ))}
                </ScrollView>
                
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={() => setIsVarietyDetailsVisible(false)}
                  >
                    <Text style={styles.saveButtonText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a', // Dark background to match other screens
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingTop: 60, // Space for status bar
    backgroundColor: 'rgba(26, 26, 26, 0.9)', // Semi-transparent dark
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff', // White text to match other screens
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc', // Light gray text to match other screens
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#333333', // Dark input background to match other screens
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#ffffff', // White text to match other screens
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#555555',
  },
  addButton: {
    backgroundColor: '#4CAF50', // Green button to match other screens
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 150, // Increased padding for better scrolling
  },
  varietiesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  varietyCard: {
    backgroundColor: '#333333', // Dark card background to match other screens
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    flexDirection: 'column', // Changed to column for stacked layout
    alignItems: 'stretch', // Stretches content to fill card
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  varietyBasicInfo: {
    flex: 1,
  },
  varietyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // White text to match other screens
    marginBottom: 4,
  },
  scientificName: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#cccccc', // Light gray text to match other screens
  },
  varietyIcons: {
    flexDirection: 'row',
  },
  seedCategory: {
    fontSize: 14,
    color: '#4CAF50', // Green accent to match other screens
    marginLeft: 8,
  },
  difficultyLevel: {
    fontSize: 14,
    color: '#ff6b6b', // Red accent for difficulty
    marginLeft: 8,
  },
  cardContent: {
    marginBottom: 12,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#cccccc', // Light gray text to match other screens
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff', // White text to match other screens
  },
  tasteText: {
    fontSize: 14,
    color: '#ffffff', // White text to match other screens
    marginBottom: 12,
  },
  cardFooter: {
    alignItems: 'center',
  },
  tapForMore: {
    fontSize: 14,
    color: '#4CAF50', // Green accent to match other screens
    textDecorationLine: 'underline',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#333333', // Dark modal background to match other screens
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '90%', // Increased from 80% to 90% for better visibility
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff', // White text to match other screens
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#2a2a2a', // Dark input background to match other screens
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#555555',
    color: '#ffffff', // White text to match other screens
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff', // White text to match other screens
    marginBottom: 8,
    marginTop: 16,
  },
  rangeInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rangeInput: {
    flex: 1,
    marginHorizontal: 8,
  },
  rangeSeparator: {
    fontSize: 16,
    color: '#ffffff', // White text to match other screens
    marginHorizontal: 5,
  },
  pickerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  pickerButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#555555',
    backgroundColor: '#2a2a2a', // Dark button background to match other screens
  },
  pickerButtonActive: {
    backgroundColor: '#4CAF50', // Green accent to match other screens
    borderColor: '#4CAF50',
  },
  pickerButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cccccc', // Light gray text to match other screens
  },
  pickerButtonTextActive: {
    color: '#ffffff', // White text when active
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20, // Added bottom margin to ensure buttons are visible
  },
  modalButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#555555', // Dark gray to match other screens
  },
  saveButton: {
    backgroundColor: '#4CAF50', // Green accent to match other screens
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  imageSelectorButton: {
    backgroundColor: '#4CAF50', // Green accent to match other screens
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  imageSelectorButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedImageContainer: {
    position: 'relative',
    width: '100%',
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#2a2a2a', // Dark background to match other screens
    marginBottom: 16,
  },
  selectedImage: {
    width: '100%',
    height: '100%',
  },
  removeImageButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  removeImageButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  imagePickerContent: {
    backgroundColor: '#333333', // Dark background to match other screens
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '90%', // Increased from 80% to 90%
  },
  imagePickerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff', // White text to match other screens
    marginBottom: 20,
    textAlign: 'center',
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginBottom: 30, // Increased from 20 to 30 for better spacing
  },
  imageOption: {
    width: width * 0.3, // Adjust as needed for grid layout
    height: width * 0.3, // Adjust as needed for grid layout
    marginVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#555555',
    backgroundColor: '#2a2a2a', // Dark background to match other screens
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageOptionImage: {
    width: '100%',
    height: '100%',
  },
  customImageOption: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a', // Dark background to match other screens
  },
  customImageText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cccccc', // Light gray text to match other screens
  },
  imageOptionName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff', // White text to match other screens
    textAlign: 'center',
    marginTop: 5,
  },
  closeImagePickerButton: {
    backgroundColor: '#4CAF50', // Green accent to match other screens
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  closeImagePickerButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  detailedStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: '#cccccc', // Light gray text to match other screens
    marginRight: 8,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff', // White text to match other screens
  },
  nutritionalPreview: {
    marginTop: 12,
  },
  nutritionalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cccccc', // Light gray text to match other screens
    marginBottom: 4,
  },
  nutritionalValue: {
    fontSize: 14,
    color: '#ffffff', // White text to match other screens
  },
  detailSection: {
    marginBottom: 12,
    paddingBottom: 8,
  },
  detailSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50', // Green accent for titles
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#cccccc', // Light gray text to match other screens
    marginBottom: 4,
    lineHeight: 20,
  },
});
