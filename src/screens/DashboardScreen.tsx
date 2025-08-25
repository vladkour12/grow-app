import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useStore } from '../store/useStore';
import { commonStyles } from '../styles/common';
import { UI_COLORS, UI_SPACING } from '../utils/helpers';

const { width, height } = Dimensions.get('window');

type DashboardNavigationProp = BottomTabNavigationProp<{
  Dashboard: undefined;
  Crops: undefined;
  Tasks: undefined;
  Tools: undefined;
  Database: undefined;
  'AI Assistant': undefined;
}>;

export default function DashboardScreen() {
  const navigation = useNavigation<DashboardNavigationProp>();
  const { crops, tasks } = useStore();

  const activeCrops = crops.filter(crop => crop.status === 'growing');
  const completedCrops = crops.filter(crop => crop.status === 'harvested');
  const pendingTasks = tasks.filter(task => task.status === 'pending');

  const getCropProgress = (crop: any) => {
    if (crop.daysToHarvest <= 0) return 100;
    const elapsed = crop.daysPlanted;
    return Math.min(100, Math.max(0, (elapsed / crop.daysToHarvest) * 100));
  };

  return (
    <ImageBackground
      source={require('../../assets/logo.png')}
      style={styles.backgroundImage}
      resizeMode="center"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Your microgreens farm overview</Text>
        </View>

        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          {/* Quick Stats */}
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{activeCrops.length}</Text>
              <Text style={styles.statLabel}>Active Crops</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{completedCrops.length}</Text>
              <Text style={styles.statLabel}>Harvested</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{pendingTasks.length}</Text>
              <Text style={styles.statLabel}>Pending Tasks</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{crops.length}</Text>
              <Text style={styles.statLabel}>Total Crops</Text>
            </View>
          </View>

          {/* Active Crops */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Crops</Text>
            {activeCrops.length > 0 ? (
              activeCrops.map((crop) => (
                <View key={crop.id} style={styles.cropCard}>
                  <View style={styles.cropHeader}>
                    <Text style={styles.cropName}>{crop.name}</Text>
                    <Text style={styles.cropStatus}>{crop.status}</Text>
                  </View>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[styles.progressFill, { width: `${getCropProgress(crop)}%` }]} 
                      />
                    </View>
                    <Text style={styles.progressText}>
                      {crop.daysToHarvest - crop.daysPlanted} days remaining
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No active crops</Text>
            )}
          </View>

          {/* Recent Tasks */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Tasks</Text>
            {pendingTasks.slice(0, 3).map((task) => (
              <View key={task.id} style={styles.taskCard}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDescription}>{task.description}</Text>
                <Text style={styles.taskDueDate}>Due: {task.dueDate.toLocaleDateString()}</Text>
              </View>
            ))}
            {pendingTasks.length === 0 && (
              <Text style={styles.emptyText}>No pending tasks</Text>
            )}
          </View>

          {/* Quick Access to Other Features */}
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Quick Access</Text>
            
            <View style={styles.quickAccessGrid}>
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('Tools')}>
                <Text style={styles.quickAccessIcon}>💼</Text>
                <Text style={styles.quickAccessTitle}>Business Tools</Text>
                <Text style={styles.quickAccessSubtitle}>Automation & Planning</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('Crops')}>
                <Text style={styles.quickAccessIcon}>🌱</Text>
                <Text style={styles.quickAccessTitle}>Add Crop</Text>
                <Text style={styles.quickAccessSubtitle}>Plant New Microgreens</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('Tasks')}>
                <Text style={styles.quickAccessIcon}>📋</Text>
                <Text style={styles.quickAccessTitle}>New Task</Text>
                <Text style={styles.quickAccessSubtitle}>Create Task</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('Database')}>
                <Text style={styles.quickAccessIcon}>📚</Text>
                <Text style={styles.quickAccessTitle}>Database</Text>
                <Text style={styles.quickAccessSubtitle}>Browse Varieties</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('AI Assistant')}>
                <Text style={styles.quickAccessIcon}>🤖</Text>
                <Text style={styles.quickAccessTitle}>AI Assistant</Text>
                <Text style={styles.quickAccessSubtitle}>Get Advice</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickAccessCard} onPress={() => navigation.navigate('Tools')}>
                <Text style={styles.quickAccessIcon}>📊</Text>
                <Text style={styles.quickAccessTitle}>Analytics</Text>
                <Text style={styles.quickAccessSubtitle}>Performance & Stats</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)', // Darker overlay for better text readability
    paddingTop: 100, // Adjust for logo
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 100, // Increased from 20 to 100 to ensure all content is reachable
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  statCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    margin: 5,
    width: '45%', // Adjust as needed
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: 'white',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  cropCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  cropStatus: {
    fontSize: 14,
    color: '#4CAF50', // A green color for status
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 5,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  progressText: {
    fontSize: 12,
    color: 'white',
  },
  taskCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  taskDescription: {
    fontSize: 14,
    color: 'white',
    marginBottom: 5,
  },
  taskDueDate: {
    fontSize: 12,
    color: 'white',
  },
  emptyText: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    marginTop: 10,
  },
  // Add the missing styles
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: UI_SPACING.md,
  },
  quickAccessCard: {
    backgroundColor: UI_COLORS.card,
    borderRadius: 10,
    padding: UI_SPACING.lg,
    width: '48%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UI_COLORS.border,
  },
  quickAccessIcon: {
    fontSize: 32,
    marginBottom: UI_SPACING.xs,
  },
  quickAccessTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    textAlign: 'center',
    marginBottom: UI_SPACING.xs,
  },
  quickAccessSubtitle: {
    fontSize: 11,
    color: UI_COLORS.textSecondary,
    textAlign: 'center',
  },
});
