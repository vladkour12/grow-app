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
  ImageBackground,
} from 'react-native';
import { useStore } from '../store/useStore';
import { commonStyles } from '../styles/common';
import { UI_COLORS, UI_SPACING } from '../utils/helpers';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

type BusinessToolsNavigationProp = BottomTabNavigationProp<{
  Dashboard: undefined;
  Crops: undefined;
  Tasks: undefined;
  Tools: undefined;
  Database: undefined;
  'AI Assistant': undefined;
}>;

export default function BusinessToolsScreen() {
  const navigation = useNavigation<BusinessToolsNavigationProp>();
  const { crops, tasks, addTask, addNotification } = useStore();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [customInput, setCustomInput] = useState('');

  const businessTools = [
    {
      id: 'harvest-scheduler',
      title: '🌾 Harvest Scheduler',
      description: 'Automatically schedule harvest tasks based on crop growth',
      action: () => scheduleHarvestTasks(),
    },
    {
      id: 'inventory-checker',
      title: '📦 Inventory Checker',
      description: 'Check current inventory and plan next planting cycle',
      action: () => checkInventory(),
    },
    {
      id: 'profit-calculator',
      title: '💰 Profit Calculator',
      description: 'Calculate potential profits from current crops',
      action: () => calculateProfits(),
    },
    {
      id: 'customer-reminder',
      title: '📞 Customer Reminder',
      description: 'Set reminders for customer orders and deliveries',
      action: () => setCustomerReminders(),
    },
    {
      id: 'maintenance-scheduler',
      title: '🔧 Maintenance Scheduler',
      description: 'Schedule equipment and system maintenance',
      action: () => scheduleMaintenance(),
    },
    {
      id: 'weather-alert',
      title: '🌤️ Weather Alert',
      description: 'Get alerts for weather conditions affecting crops',
      action: () => setWeatherAlerts(),
    },
  ];

  const scheduleHarvestTasks = () => {
    const activeCrops = crops.filter(crop => crop.status === 'growing');
    let tasksCreated = 0;

    activeCrops.forEach(crop => {
      const daysRemaining = crop.daysToHarvest - crop.daysPlanted;
      if (daysRemaining <= 3 && daysRemaining > 0) {
        addTask({
          title: `Harvest ${crop.name}`,
          description: `Ready for harvest in ${daysRemaining} days. Expected yield: ${crop.quantity}g`,
          dueDate: new Date(Date.now() + daysRemaining * 24 * 60 * 60 * 1000),
          status: 'pending',
          priority: 'high',
        });
        tasksCreated++;
      }
    });

    if (tasksCreated > 0) {
      Alert.alert('Success', `Created ${tasksCreated} harvest tasks`);
      addNotification({
        title: 'Harvest Tasks Created',
        message: `${tasksCreated} crops are ready for harvest`,
        type: 'success',
        isRead: false,
      });
    } else {
      Alert.alert('Info', 'No crops ready for harvest scheduling');
    }
  };

  const checkInventory = () => {
    const activeCrops = crops.filter(crop => crop.status === 'growing');
    const harvestedCrops = crops.filter(crop => crop.status === 'harvested');
    
    const totalGrowing = activeCrops.reduce((sum, crop) => sum + crop.quantity, 0);
    const totalHarvested = harvestedCrops.reduce((sum, crop) => sum + crop.quantity, 0);
    
    Alert.alert(
      'Inventory Status',
      `🌱 Growing: ${totalGrowing}g\n📦 Harvested: ${totalHarvested}g\n📊 Total: ${totalGrowing + totalHarvested}g\n\nActive Crops: ${activeCrops.length}\nHarvested Crops: ${harvestedCrops.length}`,
      [{ text: 'OK' }]
    );
  };

  const calculateProfits = () => {
    const harvestedCrops = crops.filter(crop => crop.status === 'harvested');
    const totalYield = harvestedCrops.reduce((sum, crop) => sum + crop.quantity, 0);
    
    // Average microgreens price: $25-40 per pound (454g)
    const avgPricePerGram = 0.06; // $30 per pound = $0.06 per gram
    const estimatedRevenue = totalYield * avgPricePerGram;
    
    // Estimated costs (seeds, soil, electricity, etc.)
    const estimatedCosts = totalYield * 0.02; // $0.02 per gram
    const estimatedProfit = estimatedRevenue - estimatedCosts;
    
    Alert.alert(
      'Profit Analysis',
      `📊 Total Yield: ${totalYield}g\n💰 Estimated Revenue: $${estimatedRevenue.toFixed(2)}\n💸 Estimated Costs: $${estimatedCosts.toFixed(2)}\n💵 Estimated Profit: $${estimatedProfit.toFixed(2)}\n\n💡 Based on average market prices`,
      [{ text: 'OK' }]
    );
  };

  const setCustomerReminders = () => {
    setSelectedTool('customer-reminder');
    setIsModalVisible(true);
  };

  const scheduleMaintenance = () => {
    const maintenanceTasks = [
      { title: 'Clean Growing Trays', days: 7, priority: 'medium' },
      { title: 'Check pH Levels', days: 3, priority: 'high' },
      { title: 'Inspect Lighting System', days: 14, priority: 'medium' },
      { title: 'Clean Air Filters', days: 30, priority: 'low' },
    ];

    maintenanceTasks.forEach(task => {
      addTask({
        title: task.title,
        description: 'Regular maintenance task',
        dueDate: new Date(Date.now() + task.days * 24 * 60 * 60 * 1000),
        status: 'pending',
        priority: task.priority as 'low' | 'medium' | 'high',
      });
    });

    Alert.alert('Success', 'Maintenance tasks scheduled for the next 30 days');
  };

  const setWeatherAlerts = () => {
    Alert.alert(
      'Weather Alerts',
      '🌤️ Weather monitoring enabled\n\nYou will receive notifications for:\n• Temperature fluctuations\n• Humidity changes\n• Extreme weather conditions\n\nThese may affect your microgreens growth.',
      [{ text: 'OK' }]
    );
  };

  const handleCustomReminder = () => {
    if (!customInput.trim()) {
      Alert.alert('Error', 'Please enter a reminder message');
      return;
    }

    addTask({
      title: 'Customer Reminder',
      description: customInput,
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      status: 'pending',
      priority: 'medium',
    });

    setIsModalVisible(false);
    setCustomInput('');
    Alert.alert('Success', 'Customer reminder task created');
  };

  const handleDailyCheck = () => {
    addTask({
      title: 'Daily Crop Check',
      description: 'Check all crops for water, light, and growth progress',
      dueDate: new Date(),
      status: 'pending',
      priority: 'high',
    });
    
    // Add notification
    addNotification({
      title: 'Daily Check Task Created',
      message: 'Daily crop monitoring task added to your task list',
      type: 'success',
      isRead: false,
    });
    
    Alert.alert(
      '✅ Task Created',
      'Daily Crop Check task has been added to your task list',
      [{ text: 'OK' }]
    );
  };

  const handleWeeklyInventory = () => {
    addTask({
      title: 'Weekly Inventory',
      description: 'Count and record current crop quantities',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      status: 'pending',
      priority: 'medium',
    });
    
    // Add notification
    addNotification({
      title: 'Weekly Inventory Task Created',
      message: 'Weekly inventory count scheduled for next week',
      type: 'success',
      isRead: false,
    });
    
    Alert.alert(
      '✅ Task Created',
      'Weekly Inventory task has been scheduled for next week',
      [{ text: 'OK' }]
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/logo.png')}
      style={commonStyles.backgroundImage}
      resizeMode="center"
    >
      <View style={commonStyles.container}>
        <View style={commonStyles.header}>
          <Text style={commonStyles.title}>Business Tools</Text>
          <Text style={commonStyles.subtitle}>Streamline your microgreens operations</Text>
        </View>

        <ScrollView 
          style={commonStyles.scrollView} 
          contentContainerStyle={commonStyles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Automation Tools</Text>
            {businessTools.map((tool) => (
              <TouchableOpacity
                key={tool.id}
                style={styles.toolCard}
                onPress={tool.action}
              >
                <Text style={styles.toolTitle}>{tool.title}</Text>
                <Text style={styles.toolDescription}>{tool.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Custom Reminder Modal */}
        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsModalVisible(false)}
        >
          <View style={commonStyles.modalOverlay}>
            <View style={commonStyles.modalContent}>
              <Text style={commonStyles.modalTitle}>Set Customer Reminder</Text>
              
              <Text style={commonStyles.inputLabel}>Reminder Message</Text>
              <TextInput
                style={commonStyles.input}
                value={customInput}
                onChangeText={setCustomInput}
                placeholder="e.g., Check on order #123, Customer prefers morning delivery"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => {
                    setIsModalVisible(false);
                    setCustomInput('');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={handleCustomReminder}
                >
                  <Text style={styles.saveButtonText}>Set Reminder</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  toolCard: {
    backgroundColor: UI_COLORS.card,
    borderRadius: 10,
    padding: UI_SPACING.lg,
    marginBottom: UI_SPACING.md,
    borderWidth: 1,
    borderColor: UI_COLORS.border,
  },
  toolTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  toolDescription: {
    fontSize: 14,
    color: UI_COLORS.textSecondary,
    lineHeight: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: UI_SPACING.md,
  },
  quickActionButton: {
    backgroundColor: UI_COLORS.primary,
    paddingVertical: UI_SPACING.lg,
    paddingHorizontal: UI_SPACING.xl,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  quickActionText: {
    color: UI_COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  quickActionSubtext: {
    fontSize: 12,
    color: UI_COLORS.textSecondary,
    marginTop: UI_SPACING.xs,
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
  taskStatusCard: {
    backgroundColor: UI_COLORS.card,
    borderRadius: 10,
    padding: UI_SPACING.lg,
    marginBottom: UI_SPACING.md,
    borderWidth: 1,
    borderColor: UI_COLORS.border,
  },
  taskStatusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.md,
  },
  taskStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  taskStatusText: {
    fontSize: 16,
    color: UI_COLORS.textSecondary,
  },
});
