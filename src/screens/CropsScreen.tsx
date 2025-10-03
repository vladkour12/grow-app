import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, TextInput, AppState } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles, COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../styles/common';
import { useStore } from '../store/useStore';
import { MicrogreenVariety, Crop } from '../types';
import { defaultVarieties as microgreenVarieties } from '../lib/microgreenData';

export default function CropsScreen() {
  const { 
    crops, 
    addCrop, 
    updateCrop, 
    generateTasksForNewCrop, 
    generateTasksForStatusChange,
    addNotification 
  } = useStore();
  const [isAddCropModalVisible, setIsAddCropModalVisible] = useState(false);
  const [isHarvestModalVisible, setIsHarvestModalVisible] = useState(false);
  const [harvestCrop, setHarvestCrop] = useState<Crop | null>(null);
  const [harvestedQuantity, setHarvestedQuantity] = useState('');
  const [selectedVariety, setSelectedVariety] = useState<MicrogreenVariety | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [newCrop, setNewCrop] = useState({
    name: '',
    type: 'broccoli' as 'broccoli' | 'radish' | 'sunflower' | 'pea' | 'wheatgrass',
    trayId: '',
    status: 'germination' as 'germination' | 'growing' | 'ready' | 'harvested' | 'failed',
    plantedDate: new Date(),
    expectedHarvestDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    quantity: 100,
    notes: ''
  });

  // Filter varieties based on search query
  const filteredVarieties = microgreenVarieties.filter(variety =>
    variety.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    variety.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleVarietySelection = (variety: MicrogreenVariety) => {
    setSelectedVariety(variety);
    setNewCrop({
      ...newCrop,
      name: variety.name,
      type: variety.name.toLowerCase() as any, // Map to existing crop types
      quantity: variety.traySeeding?.gramsPerTray || 100, // Auto-set quantity based on variety
             notes: `${variety.scientificName} - Germination: ${variety.germinationTime} - Growing: ${variety.growingTime} - Total: ${variety.totalTime} - ${variety.optimalTemp} - ${variety.optimalHumidity}`
    });
  };

  const handleAddCrop = () => {
    if (!selectedVariety) {
      Alert.alert('Error', 'Please select a microgreen variety');
      return;
    }
    if (!newCrop.name.trim()) {
      Alert.alert('Error', 'Please enter a crop name');
      return;
    }

    const crop = {
      name: newCrop.name,
      type: newCrop.type,
      trayId: newCrop.trayId || 'tray-1',
      status: 'germination' as const, // Always start with germination
      plantedDate: newCrop.plantedDate,
      expectedHarvestDate: newCrop.expectedHarvestDate,
      quantity: newCrop.quantity,
      notes: newCrop.notes,
    };

    // Add crop to store - addCrop returns the ID of the new crop
    const cropId = addCrop(crop);
    
    // Find the newly added crop
    setTimeout(() => {
      // Ensure cropId is a string
      if (typeof cropId === 'string') {
        const addedCrop = crops.find(c => c.id === cropId);
        if (addedCrop) {
          // Generate automated tasks
          generateTasksForNewCrop(addedCrop);
          
          // Create immediate notifications
          addNotification({
            title: `NEW CROP: ${crop.name}`,
            message: `${crop.name} has been planted in tray ${crop.trayId}. Germination phase has begun.`,
            type: 'success',
            isRead: false
          });
          
          // Extract germination time from notes if available
          let germinationDays = 3; // default
          if (crop.notes) {
            const germinationMatch = crop.notes.match(/Germination: (\d+)-?(\d+)? days/);
            if (germinationMatch) {
              // If range is provided, use the higher number
              germinationDays = parseInt(germinationMatch[2] || germinationMatch[1]);
            }
          }
          
          // Calculate expected germination completion date
          const germinationDate = new Date(crop.plantedDate);
          germinationDate.setDate(germinationDate.getDate() + germinationDays);
          
          // Create germination check reminder
          addNotification({
            title: `REMINDER: Check Germination`,
            message: `Check germination progress of ${crop.name} in tray ${crop.trayId} on ${germinationDate.toLocaleDateString()}.`,
            type: 'info',
            isRead: false
          });
          
          // Create watering schedule notification
          addNotification({
            title: `WATERING: ${crop.name}`,
            message: `${crop.name} has been added to your watering schedule. Check the Daily Watering Tasks.`,
            type: 'info',
            isRead: false
          });
          
          Alert.alert(
            'Success', 
            'New crop added with automated tasks!',
            [
              { text: 'OK' }
            ]
          );
        }
      }
    }, 100);
    
    setIsAddCropModalVisible(false);
    setSelectedVariety(null);
    setSearchQuery('');
          setNewCrop({
        name: '',
        type: 'broccoli',
        trayId: '',
        status: 'germination',
        plantedDate: new Date(),
        expectedHarvestDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        quantity: 100,
        notes: ''
      });
    Alert.alert('Success', 'New crop added successfully!');
  };

  const handleStatusUpdate = (cropId: string, newStatus: 'germination' | 'growing' | 'ready' | 'harvested' | 'failed') => {
    // Find the crop before updating
    const crop = crops.find(c => c.id === cropId);
    if (!crop) return;
    
    // Don't update if status hasn't changed
    if (crop.status === newStatus) return;
    
    // If harvesting, show harvest modal
    if (newStatus === 'harvested') {
      setHarvestCrop(crop);
      setHarvestedQuantity('');
      setIsHarvestModalVisible(true);
      return;
    }
    
    // Update the crop status in the store
    updateCrop(cropId, { status: newStatus });
    
    // Generate tasks based on the new status
    generateTasksForStatusChange(crop, newStatus);
    
    // Get status-specific message
    const getStatusMessage = () => {
      switch (newStatus) {
        case 'growing':
          return 'This crop has been added to your daily watering schedule.';
        case 'ready':
          return 'A harvest task has been created for this crop.';
        case 'failed':
          return 'Please check growing conditions and document the cause.';
        default:
          return '';
      }
    };
    
    // Show status update alert
    const message = getStatusMessage();
    if (message) {
      Alert.alert(
        'Status Updated',
        `Crop status changed to: ${newStatus}\n\n${message}`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleHarvest = () => {
    if (!harvestCrop || !harvestedQuantity) return;
    
    const quantity = parseFloat(harvestedQuantity);
    if (isNaN(quantity) || quantity <= 0) {
      Alert.alert('Invalid Quantity', 'Please enter a valid harvested quantity.');
      return;
    }

    // Update the crop with harvested quantity
    updateCrop(harvestCrop.id, { 
      status: 'harvested',
      harvestedQuantity: quantity
    });
    
    // Generate tasks for harvested crop
    generateTasksForStatusChange(harvestCrop, 'harvested');
    
    // Generate notification
    addNotification({
      title: `HARVESTED: ${harvestCrop.name}`,
      message: `${harvestCrop.name} has been harvested from tray ${harvestCrop.trayId}. Yield: ${quantity}g`,
      type: 'success',
      isRead: false
    });

    // Close modal and reset
    setIsHarvestModalVisible(false);
    setHarvestCrop(null);
    setHarvestedQuantity('');

    Alert.alert(
      'Harvest Complete',
      `Successfully harvested ${harvestCrop.name}.\nYield: ${quantity}g`,
      [{ text: 'OK' }]
    );
  };

  const getCropCountByStatus = (status: string) => {
    return crops.filter(crop => crop.status === status).length;
  };

  const handleStatusFilter = (status: string) => {
    if (filterStatus === status) {
      // If already filtering by this status, clear the filter
      setFilterStatus(null);
    } else {
      // Set the filter to this status
      setFilterStatus(status);
    }
  };

  const getFilteredCrops = () => {
    if (!filterStatus) return crops;
    return crops.filter(crop => crop.status === filterStatus);
  };

  // Function to automatically progress crops based on their stage
  const progressCrops = () => {
    crops.forEach(crop => {
      if (crop.status === 'germination' && crop.notes) {
        const germinationMatch = crop.notes.match(/Germination: (\d+)-?(\d+)? days/);
        if (germinationMatch) {
          // If range is provided, use the higher number
          const germinationDays = parseInt(germinationMatch[2] || germinationMatch[1]);
          const daysSincePlanted = Math.floor((Date.now() - new Date(crop.plantedDate).getTime()) / (1000 * 60 * 60 * 24));
          
          if (daysSincePlanted >= germinationDays) {
            // Update crop status to growing
            handleStatusUpdate(crop.id, 'growing');
          }
        }
      } else if (crop.status === 'growing' && crop.notes) {
        const totalMatch = crop.notes.match(/Total: (\d+)-?(\d+)? days/);
        if (totalMatch) {
          // If range is provided, use the higher number
          const totalDays = parseInt(totalMatch[2] || totalMatch[1]);
          const daysSincePlanted = Math.floor((Date.now() - new Date(crop.plantedDate).getTime()) / (1000 * 60 * 60 * 24));
          
          if (daysSincePlanted >= totalDays) {
            // Update crop status to ready
            handleStatusUpdate(crop.id, 'ready');
          }
        }
      }
    });
  };

  // Set up automatic crop progression
  useEffect(() => {
    // Check crops when the screen mounts
    progressCrops();

    // Set up interval to check every hour
    const interval = setInterval(progressCrops, 60 * 60 * 1000);

    // Set up AppState listener for when app comes to foreground
    const subscription = AppState.addEventListener('change', (nextAppState: string) => {
      if (nextAppState === 'active') {
        progressCrops();
      }
    });

    // Cleanup
    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, [crops]); // Re-run if crops array changes

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={commonStyles.header}>
          <Text style={commonStyles.headerTitle}>My Crops</Text>
          <Text style={commonStyles.headerSubtitle}>Manage your microgreens</Text>
        </View>

        <View style={commonStyles.content}>
          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => setIsAddCropModalVisible(true)}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.actionText}>Add New Crop</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => {
                  const readyCrops = crops.filter(crop => crop.status === 'ready');
                  if (readyCrops.length === 0) {
                    Alert.alert('No Ready Crops', 'There are no crops ready for harvest.');
                    return;
                  }

                  Alert.alert(
                    'Harvest Ready Crops',
                    `You have ${readyCrops.length} crop${readyCrops.length > 1 ? 's' : ''} ready for harvest.\n\nPlease harvest each crop individually to record the actual yield amounts.`,
                    [
                      { text: 'OK', style: 'default' }
                    ]
                  );
                }}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name="cut" size={24} color={COLORS.success} />
                </View>
                <Text style={styles.actionText}>Harvest Ready</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => {
                  const harvestedCrops = crops.filter(crop => crop.status === 'harvested');
                  const totalYield = harvestedCrops.reduce((sum, crop) => sum + crop.quantity, 0);
                  const cropCounts = harvestedCrops.reduce((acc, crop) => {
                    acc[crop.name] = (acc[crop.name] || 0) + crop.quantity;
                    return acc;
                  }, {} as Record<string, number>);

                  let report = `Total Yield: ${totalYield}g\n\nBreakdown by Crop:`;
                  Object.entries(cropCounts).forEach(([name, amount]) => {
                    report += `\n${name}: ${amount}g`;
                  });

                  Alert.alert(
                    'Yield Report',
                    report,
                    [{ text: 'OK' }]
                  );
                }}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name="document-text" size={24} color={COLORS.info} />
                </View>
                <Text style={styles.actionText}>Yield Report</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => {
                  const activeCrops = crops.filter(crop => crop.status !== 'harvested' && crop.status !== 'failed');
                  let schedule = 'Upcoming Harvests:\n';
                  
                  const sortedCrops = [...activeCrops].sort((a, b) => {
                    const aDate = a.expectedHarvestDate || new Date();
                    const bDate = b.expectedHarvestDate || new Date();
                    return aDate.getTime() - bDate.getTime();
                  });

                  sortedCrops.forEach(crop => {
                    const harvestDate = crop.expectedHarvestDate?.toLocaleDateString() || 'Unknown';
                    const daysUntilHarvest = crop.expectedHarvestDate ? 
                      Math.ceil((crop.expectedHarvestDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) :
                      null;
                    
                    schedule += `\n${crop.name} (${crop.status})`;
                    schedule += `\nTray: ${crop.trayId}`;
                    schedule += `\nHarvest Date: ${harvestDate}`;
                    if (daysUntilHarvest !== null) {
                      schedule += `\nDays until harvest: ${daysUntilHarvest}`;
                    }
                    schedule += '\n';
                  });

                  Alert.alert(
                    'Growing Schedule',
                    schedule,
                    [{ text: 'OK' }]
                  );
                }}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name="calendar" size={24} color={COLORS.secondary} />
                </View>
                <Text style={styles.actionText}>Schedule</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Crop Status Overview */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>Crop Status</Text>
            <View style={styles.statusGrid}>
              <TouchableOpacity 
                style={[styles.statusCard, styles.statusCardGermination, filterStatus === 'germination' && styles.statusCardActive]}
                onPress={() => handleStatusFilter('germination')}
              >
                <View style={styles.statusIconContainer}>
                  <Ionicons name="water" size={24} color="#3b82f6" />
                </View>
                <Text style={styles.statusNumber}>{getCropCountByStatus('germination')}</Text>
                <View style={styles.statusLabelContainer}>
                  <View style={[styles.statusIndicator, { backgroundColor: '#3b82f6' }]} />
                  <Text style={styles.statusLabel}>Germination</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.statusCard, styles.statusCardGrowing, filterStatus === 'growing' && styles.statusCardActive]}
                onPress={() => handleStatusFilter('growing')}
              >
                <View style={styles.statusIconContainer}>
                  <Ionicons name="leaf" size={24} color="#22c55e" />
                </View>
                <Text style={styles.statusNumber}>{getCropCountByStatus('growing')}</Text>
                <View style={styles.statusLabelContainer}>
                  <View style={[styles.statusIndicator, { backgroundColor: '#22c55e' }]} />
                  <Text style={styles.statusLabel}>Growing</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.statusCard, styles.statusCardReady, filterStatus === 'ready' && styles.statusCardActive]}
                onPress={() => handleStatusFilter('ready')}
              >
                <View style={styles.statusIconContainer}>
                  <Ionicons name="checkmark-circle" size={24} color="#f59e0b" />
                </View>
                <Text style={styles.statusNumber}>{getCropCountByStatus('ready')}</Text>
                <View style={styles.statusLabelContainer}>
                  <View style={[styles.statusIndicator, { backgroundColor: '#f59e0b' }]} />
                  <Text style={styles.statusLabel}>Ready</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.statusCard, styles.statusCardHarvested, filterStatus === 'harvested' && styles.statusCardActive]}
                onPress={() => handleStatusFilter('harvested')}
              >
                <View style={styles.statusIconContainer}>
                  <Ionicons name="basket" size={24} color="#8b5cf6" />
                </View>
                <Text style={styles.statusNumber}>{getCropCountByStatus('harvested')}</Text>
                <View style={styles.statusLabelContainer}>
                  <View style={[styles.statusIndicator, { backgroundColor: '#8b5cf6' }]} />
                  <Text style={styles.statusLabel}>Harvested</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Crops List */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={commonStyles.sectionTitle}>
                {filterStatus ? `${filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)} Crops` : 'All Crops'} 
                ({getFilteredCrops().length})
              </Text>
              {filterStatus && (
                <TouchableOpacity 
                  style={styles.clearFilterButton}
                  onPress={() => setFilterStatus(null)}
                >
                  <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
                  <Text style={styles.clearFilterText}>Clear</Text>
                </TouchableOpacity>
              )}
            </View>
            {getFilteredCrops().length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="leaf-outline" size={48} color={COLORS.gray400} />
                <Text style={styles.emptyStateText}>
                  {filterStatus ? `No ${filterStatus} crops` : 'No crops found'}
                </Text>
                <Text style={styles.emptyStateSubtext}>
                  {filterStatus ? `Try selecting a different status or clear the filter` : 'Start by adding your first microgreen crop'}
                </Text>
              </View>
            ) : (
              getFilteredCrops().map((crop) => (
                <View key={crop.id} style={styles.cropCard}>
                  <View style={styles.cropHeader}>
                    <Text style={styles.cropName}>{crop.name}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(crop.status)}20` }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(crop.status) }]}>
                        {crop.status}
                      </Text>
                    </View>
                </View>
                <View style={styles.cropDetails}>
                     <Text style={styles.cropDetail}>Type: {crop.type}</Text>
                     <Text style={styles.cropDetail}>Tray: {crop.trayId}</Text>
                     <Text style={styles.cropDetail}>Quantity: {crop.quantity}g</Text>
                     <Text style={styles.cropDetail}>Planted: {crop.plantedDate.toLocaleDateString()}</Text>
                     <Text style={styles.cropDetail}>Expected Harvest: {crop.expectedHarvestDate?.toLocaleDateString() || 'Not set'}</Text>
                     
                     {/* Growth Timer */}
                     {(crop.status === 'germination' || crop.status === 'growing') && (
                       <View style={styles.timerContainer}>
                         {/* Timer header */}
                         <View style={styles.timerHeader}>
                           <Text style={styles.timerTitle}>Growth Timer</Text>
                           <Text style={styles.timerPhase}>
                             {crop.status === 'germination' ? 'Germination Phase' : 'Growing Phase'}
                           </Text>
                </View>
                         
                         {/* Progress bar */}
                         {(() => {
                           const progress = calculateGrowthProgress(crop);
                           const progressColor = crop.status === 'germination' ? COLORS.warning : COLORS.primary;
                           
                           return (
                             <>
                               <View style={styles.timerProgress}>
                    <View 
                                   style={[
                                     styles.timerProgressFill, 
                                     { 
                                       width: `${progress.phaseProgress * 100}%`,
                                       backgroundColor: progressColor
                                     }
                                   ]} 
                    />
                  </View>
                               
                               {/* Timer details */}
                               <View style={styles.timerDetails}>
                                 <Text style={styles.timerElapsed}>
                                   {progress.timeElapsedText} elapsed
                                 </Text>
                                 <Text style={styles.timerRemaining}>
                                   {progress.timeRemainingText}
                  </Text>
                               </View>
                             </>
                           );
                         })()}
                       </View>
                     )}
                     
                     {crop.notes && crop.notes.includes('Germination:') && (
                       <View style={styles.growingCycleInfo}>
                         <Text style={styles.growingCycleTitle}>Growing Cycle:</Text>
                                                   <View style={styles.growingCycleStages}>
                            <View style={styles.stageItem}>
                              <View style={[styles.stageDot, { backgroundColor: crop.status === 'germination' ? COLORS.warning : COLORS.success }]} />
                              <Text style={styles.stageText}>Germination: {crop.notes.match(/Germination: ([^-]+)/)?.[1] || 'N/A'}</Text>
                            </View>
                            <View style={styles.stageItem}>
                              <View style={[styles.stageDot, { backgroundColor: crop.status === 'growing' ? COLORS.primary : COLORS.gray300 }]} />
                              <Text style={styles.stageText}>Growing: {crop.notes.match(/Growing: ([^-]+)/)?.[1] || 'N/A'}</Text>
                            </View>
                            <View style={styles.stageItem}>
                              <View style={[styles.stageDot, { backgroundColor: crop.status === 'ready' || crop.status === 'harvested' ? COLORS.success : COLORS.gray300 }]} />
                              <Text style={styles.stageText}>Harvest: Ready</Text>
                            </View>
                          </View>
                         <Text style={styles.totalTimeInfo}>Total Cycle: {crop.notes.match(/Total: ([^-]+)/)?.[1] || 'N/A'}</Text>
                       </View>
                     )}
                   </View>
                                     {crop.notes && (
                     <Text style={styles.cropNotes}>{crop.notes}</Text>
                   )}
                   
                   {/* Status Update Buttons */}
                   <View style={styles.statusActions}>
                     {crop.status === 'germination' && (
                       <TouchableOpacity 
                         style={[styles.statusButton, { backgroundColor: COLORS.primary }]}
                         onPress={() => handleStatusUpdate(crop.id, 'growing')}
                       >
                         <Text style={styles.statusButtonText}>Start Growing</Text>
                       </TouchableOpacity>
                     )}
                     {crop.status === 'growing' && (
                       <TouchableOpacity 
                         style={[styles.statusButton, { backgroundColor: COLORS.success }]}
                         onPress={() => handleStatusUpdate(crop.id, 'ready')}
                       >
                         <Text style={styles.statusButtonText}>Mark Ready</Text>
                       </TouchableOpacity>
                     )}
                     {crop.status === 'ready' && (
                       <TouchableOpacity 
                         style={[styles.statusButton, { backgroundColor: COLORS.info }]}
                         onPress={() => handleStatusUpdate(crop.id, 'harvested')}
                       >
                         <Text style={styles.statusButtonText}>Mark Harvested</Text>
                       </TouchableOpacity>
                     )}
                </View>
              </View>
              ))
            )}
          </View>

          {/* Harvested Crops */}
          {crops.filter(crop => crop.status === 'harvested').length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={commonStyles.sectionTitle}>Harvested Crops ({crops.filter(crop => crop.status === 'harvested').length})</Text>
                <TouchableOpacity 
                  style={styles.collapseButton}
                  onPress={() => Alert.alert('Archive Crops', 'This would archive harvested crops in a real app.')}
                >
                  <Text style={styles.collapseButtonText}>Archive All</Text>
                </TouchableOpacity>
              </View>
              
              {crops.filter(crop => crop.status === 'harvested').map((crop) => (
                <View key={crop.id} style={[styles.cropCard, styles.harvestedCropCard]}>
                  <View style={styles.cropHeader}>
                    <Text style={styles.cropName}>{crop.name}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(crop.status)}20` }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(crop.status) }]}>
                        {crop.status}
                      </Text>
                    </View>
                </View>
                <View style={styles.cropDetails}>
                    <Text style={styles.cropDetail}>Type: {crop.type}</Text>
                    <Text style={styles.cropDetail}>Tray: {crop.trayId}</Text>
                    <Text style={styles.cropDetail}>Quantity: {crop.quantity}g</Text>
                    <Text style={styles.cropDetail}>Planted: {crop.plantedDate.toLocaleDateString()}</Text>
                    <Text style={styles.cropDetail}>Harvested: {new Date().toLocaleDateString()}</Text>
                </View>
              </View>
            ))}
            </View>
            )}
          </View>
        </ScrollView>

        {/* Add Crop Modal */}
        <Modal
        visible={isAddCropModalVisible}
          animationType="slide"
          transparent={true}
        onRequestClose={() => setIsAddCropModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
                      <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScrollContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Add New Crop</Text>
                  <TouchableOpacity onPress={() => setIsAddCropModalVisible(false)}>
                    <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                  </TouchableOpacity>
                </View>

            {/* Variety Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Select Microgreen Variety</Text>
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search varieties..."
                placeholderTextColor={COLORS.textSecondary}
              />
              <ScrollView style={styles.varietyList} showsVerticalScrollIndicator={false}>
                {filteredVarieties.map((variety) => (
                  <TouchableOpacity
                    key={variety.id}
                    style={[
                      styles.varietyItem,
                      selectedVariety?.id === variety.id && styles.varietyItemSelected
                    ]}
                    onPress={() => handleVarietySelection(variety)}
                  >
                    <View style={styles.varietyInfo}>
                    <Text style={styles.varietyName}>{variety.name}</Text>
                      <Text style={styles.varietyScientific}>{variety.scientificName}</Text>
                    <Text style={styles.varietyDetails}>
                         Germination: {variety.germinationTime} • Growing: {variety.growingTime} • Total: {variety.totalTime}
                       </Text>
                      {variety.traySeeding && (
                        <Text style={styles.traySeedingInfo}>
                          {variety.traySeeding.gramsPerTray}g per tray
                    </Text>
                      )}
                    </View>
                    <View style={styles.varietyPricing}>
                      <Text style={styles.priceText}>€{variety.pricing?.['500g']?.price || 'N/A'}</Text>
                      <Text style={styles.priceSubtext}>500g</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Crop Details Form */}
              {selectedVariety && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Crop Details</Text>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Crop Name</Text>
                  <TextInput
                    style={styles.input}
                    value={newCrop.name}
                    onChangeText={(text) => setNewCrop({ ...newCrop, name: text })}
                    placeholder="Enter crop name"
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Tray ID</Text>
                  <TextInput
                    style={styles.input}
                    value={newCrop.trayId}
                    onChangeText={(text) => setNewCrop({ ...newCrop, trayId: text })}
                    placeholder="e.g., tray-1"
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Quantity (grams)</Text>
                  <TextInput
                    style={styles.input}
                    value={newCrop.quantity.toString()}
                    onChangeText={(text) => setNewCrop({ ...newCrop, quantity: parseInt(text) || 0 })}
                    keyboardType="numeric"
                  />
                  {selectedVariety.traySeeding && (
                    <Text style={styles.quantityNote}>
                      Recommended: {selectedVariety.traySeeding.gramsPerTray}g per tray
                    </Text>
                  )}
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Notes</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    value={newCrop.notes}
                    onChangeText={(text) => setNewCrop({ ...newCrop, notes: text })}
                    placeholder="Additional notes..."
                    multiline
                    numberOfLines={3}
                  />
                </View>
              </View>
            )}

                         {/* Action Buttons */}
             <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                 onPress={() => setIsAddCropModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                 style={[styles.modalButton, styles.addButton]}
                    onPress={handleAddCrop}
                 disabled={!selectedVariety}
                  >
                 <Text style={styles.addButtonText}>Add Crop</Text>
                  </TouchableOpacity>
                </View>
               </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Harvest Modal */}
        <Modal
          visible={isHarvestModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsHarvestModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Harvest Crop</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setIsHarvestModalVisible(false)}
                >
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>
              
              {harvestCrop && (
                <>
                  <Text style={styles.harvestCropName}>{harvestCrop.name}</Text>
                  <Text style={styles.harvestCropInfo}>
                    Seeded: {harvestCrop.quantity}g • Tray: {harvestCrop.trayId}
                  </Text>
                  
                  <Text style={styles.inputLabel}>Harvested Quantity (grams)</Text>
                  <TextInput
                    style={styles.quantityInput}
                    value={harvestedQuantity}
                    onChangeText={setHarvestedQuantity}
                    placeholder="Enter harvested amount"
                    keyboardType="numeric"
                    placeholderTextColor={COLORS.textSecondary}
                  />
                  
                  <View style={styles.modalActions}>
                    <TouchableOpacity
                      style={[styles.modalButton, styles.cancelButton]}
                      onPress={() => setIsHarvestModalVisible(false)}
                    >
                      <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.modalButton, styles.saveButton]}
                      onPress={handleHarvest}
                    >
                      <Text style={styles.saveButtonText}>Harvest</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>
    </SafeAreaView>
  );
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'germination': return COLORS.warning;
    case 'growing': return COLORS.primary;
    case 'ready': return COLORS.success;
    case 'harvested': return COLORS.info;
    case 'failed': return COLORS.error;
    default: return COLORS.gray500;
  }
};

// Calculate time elapsed and progress for a crop
const calculateGrowthProgress = (crop: any) => {
  // Helper function to extract days from notes
  const extractDays = (pattern: RegExp, defaultDays: number) => {
    if (!crop.notes) return defaultDays;
    const match = crop.notes.match(pattern);
    return match ? parseInt(match[2] || match[1]) : defaultDays;
  };

  // Get timing information
  const now = new Date();
  const plantedDate = new Date(crop.plantedDate);
  const elapsedDays = Math.floor((now.getTime() - plantedDate.getTime()) / (1000 * 60 * 60 * 24));
  const elapsedHours = Math.floor((now.getTime() - plantedDate.getTime()) / (1000 * 60 * 60)) % 24;
  
  // Extract phase durations
  const germinationDays = extractDays(/Germination: (\d+)-?(\d+)? days/, 3);
  const growingDays = extractDays(/Growing: (\d+)-?(\d+)? days/, 7);
  const totalDays = extractDays(/Total: (\d+)-?(\d+)? days/, 10);
  
  // Calculate phase-specific progress
  const getPhaseProgress = () => {
    switch (crop.status) {
      case 'germination':
        return {
          progress: Math.min(elapsedDays / germinationDays, 1),
          timeRemaining: Math.max(germinationDays - elapsedDays, 0),
          phaseProgress: Math.min(elapsedDays / germinationDays, 1)
        };
      case 'growing':
        return {
          progress: Math.min((germinationDays + elapsedDays) / totalDays, 1),
          timeRemaining: Math.max(totalDays - germinationDays - elapsedDays, 0),
          phaseProgress: Math.min(elapsedDays / growingDays, 1)
        };
      case 'ready':
      case 'harvested':
        return {
          progress: 1,
          timeRemaining: 0,
          phaseProgress: 1
        };
      default:
        return {
          progress: 0,
          timeRemaining: 0,
          phaseProgress: 0
        };
    }
  };

  const { progress, timeRemaining, phaseProgress } = getPhaseProgress();
  
  return {
    elapsedDays,
    elapsedHours,
    totalDays,
    germinationDays,
    growingDays,
    progress,
    timeRemaining,
    currentPhase: crop.status,
    phaseProgress,
    timeElapsedText: elapsedDays > 0 ? `${elapsedDays}d ${elapsedHours}h` : `${elapsedHours}h`,
    timeRemainingText: timeRemaining > 0 ? `${Math.ceil(timeRemaining)}d remaining` : 'Complete'
  };
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray200,
    minWidth: 80,
    flex: 1,
    maxWidth: '48%',
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  actionText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statusCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray200,
    ...SHADOWS.sm,
    minWidth: 150,
  },
  statusCardGermination: {
    borderTopWidth: 3,
    borderTopColor: '#3b82f6',
  },
  statusCardGrowing: {
    borderTopWidth: 3,
    borderTopColor: '#22c55e',
  },
  statusCardReady: {
    borderTopWidth: 3,
    borderTopColor: '#f59e0b',
  },
  statusCardHarvested: {
    borderTopWidth: 3,
    borderTopColor: '#8b5cf6',
  },
  statusIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statusNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  statusLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  statusLabel: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyStateText: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
  },
  emptyStateSubtext: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  cropCard: {
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  harvestedCropCard: {
    opacity: 0.7,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  collapseButton: {
    backgroundColor: COLORS.gray100,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.gray300,
  },
  collapseButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cropName: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  cropDetails: {
    gap: SPACING.xs,
  },
  cropDetail: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
  },
  
  // Timer styles
  timerContainer: {
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    backgroundColor: COLORS.gray50,
  },
  
  timerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  
  timerTitle: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  
  timerPhase: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  
  timerProgress: {
    height: 8,
    backgroundColor: COLORS.gray200,
    borderRadius: BORDER_RADIUS.full,
    marginVertical: SPACING.xs,
    overflow: 'hidden',
  },
  
  timerProgressFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.full,
  },
  
  timerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  timerElapsed: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  
  timerRemaining: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  
  cropNotes: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
  },
  growingCycleInfo: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
  },
  growingCycleTitle: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  growingCycleDetail: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  growingCycleStages: {
    marginTop: SPACING.sm,
  },
  stageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  stageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  stageText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
  },
  totalTimeInfo: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  statusActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
  },
  statusButton: {
    flex: 1,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  statusButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textInverse,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    width: '90%',
    maxHeight: '80%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalScrollContent: {
    flexGrow: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: COLORS.gray300,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  varietyList: {
    maxHeight: 200,
  },
  varietyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  varietyItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
  },
  varietyInfo: {
    flex: 1,
  },
  varietyName: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  varietyScientific: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  varietyDetails: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  traySeedingInfo: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  varietyPricing: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.primary,
  },
  priceSubtext: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
  },
  formGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray300,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  quantityNote: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  modalActions: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  modalButton: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.gray100,
    borderWidth: 1,
    borderColor: COLORS.gray300,
  },
  cancelButtonText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  addButton: {
    backgroundColor: COLORS.primary,
  },
  addButtonText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textInverse,
  },
  // Harvest Modal Styles
  harvestCropName: {
    ...TYPOGRAPHY.h4,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  harvestCropInfo: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  inputLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    fontWeight: '600',
  },
  quantityInput: {
    borderWidth: 1,
    borderColor: COLORS.gray300,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  closeButton: {
    padding: SPACING.sm,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
  saveButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '600',
  },
  // Status Filter Styles
  statusCardActive: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
    transform: [{ scale: 1.05 }],
  },
  clearFilterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    backgroundColor: COLORS.gray100,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.xs,
  },
  clearFilterText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});
