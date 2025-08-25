import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Dimensions
} from 'react-native';
import { useStore } from '../store/useStore';

const { width, height } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const { crops, tasks } = useStore();

  const activeCrops = crops.filter(crop => crop.status === 'growing');
  const harvestedCrops = crops.filter(crop => crop.status === 'harvested');
  const pendingTasks = tasks.filter(task => task.status === 'pending');
  const completedTasks = tasks.filter(task => task.status === 'completed');

  const totalYield = harvestedCrops.reduce((sum, crop) => sum + crop.quantity, 0);
  const averageGrowthTime = activeCrops.length > 0 
    ? activeCrops.reduce((sum, crop) => sum + crop.daysToHarvest, 0) / activeCrops.length 
    : 0;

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
          <Text style={styles.title}>Analytics</Text>
          <Text style={styles.subtitle}>Your farm performance insights</Text>
        </View>

        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          {/* Key Metrics */}
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{crops.length}</Text>
              <Text style={styles.statLabel}>Total Crops</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{activeCrops.length}</Text>
              <Text style={styles.statLabel}>Growing</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{harvestedCrops.length}</Text>
              <Text style={styles.statLabel}>Harvested</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{totalYield}g</Text>
              <Text style={styles.statLabel}>Total Yield</Text>
            </View>
          </View>

          {/* Task Completion */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Task Completion</Text>
            <View style={styles.taskStats}>
              <View style={styles.taskStat}>
                <Text style={styles.taskStatNumber}>{completedTasks.length}</Text>
                <Text style={styles.taskStatLabel}>Completed</Text>
              </View>
              <View style={styles.taskStat}>
                <Text style={styles.taskStatNumber}>{pendingTasks.length}</Text>
                <Text style={styles.taskStatLabel}>Pending</Text>
              </View>
              <View style={styles.taskStat}>
                <Text style={styles.taskStatNumber}>
                  {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
                </Text>
                <Text style={styles.taskStatLabel}>Completion Rate</Text>
              </View>
            </View>
          </View>

          {/* Growth Performance */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Growth Performance</Text>
            <View style={styles.performanceCard}>
              <Text style={styles.performanceTitle}>Average Growth Time</Text>
              <Text style={styles.performanceValue}>{averageGrowthTime.toFixed(1)} days</Text>
              <Text style={styles.performanceSubtitle}>
                Based on {activeCrops.length} active crops
              </Text>
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {activeCrops.slice(0, 3).map((crop) => (
              <View key={crop.id} style={styles.activityCard}>
                <Text style={styles.activityTitle}>{crop.name}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[styles.progressFill, { width: `${getCropProgress(crop)}%` }]} 
                    />
                  </View>
                  <Text style={styles.progressText}>
                    {getCropProgress(crop).toFixed(0)}% complete
                  </Text>
                </View>
                <Text style={styles.activityDetails}>
                  {crop.daysToHarvest - crop.daysPlanted} days remaining • {crop.quantity}g expected yield per tray
                </Text>
              </View>
            ))}
            {activeCrops.length === 0 && (
              <Text style={styles.emptyText}>No active crops</Text>
            )}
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
    backgroundColor: 'rgba(0,0,0,0.7)', // Same as Dashboard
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
    paddingBottom: 100,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    flexWrap: 'wrap',
    gap: 8,
  },
  statCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    margin: 5,
    width: '45%',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  taskStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 12,
  },
  taskStat: {
    alignItems: 'center',
  },
  taskStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  taskStatLabel: {
    fontSize: 11,
    color: 'white',
  },
  performanceCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 12,
  },
  performanceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  performanceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  performanceSubtitle: {
    fontSize: 11,
    color: 'white',
  },
  activityCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 11,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  activityDetails: {
    fontSize: 11,
    color: 'white',
  },
  emptyText: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
  },
});
