import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Animated,
  Easing,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { commonStyles, COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../styles/common';
import { formatDate } from '../utils/helpers';

interface DashboardScreenProps {}

function DashboardScreen({}: DashboardScreenProps) {
  const { 
    crops, 
    tasks, 
    getActiveCrops,
    getPendingTasks,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    notifications,
    addNotification,
    markNotificationAsRead
  } = useStore();
  
  // Animation values for notifications
  const [animatedNotifications, setAnimatedNotifications] = useState<Record<string, { opacity: Animated.Value; translateY: Animated.Value }>>({});
  const [newAnimations, setNewAnimations] = useState<Record<string, { opacity: Animated.Value; translateY: Animated.Value }>>({});

  // Modal states
  const [isAddTaskModalVisible, setIsAddTaskModalVisible] = useState(false);
  const [isFutureTasksModalVisible, setIsFutureTasksModalVisible] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    type: 'maintenance' as 'watering' | 'harvesting' | 'planting' | 'maintenance' | 'delivery'
  });




  // Initialize notifications if empty
  useEffect(() => {
    if (notifications.length === 0) {
      // Create a sample error notification
      addNotification({
        title: 'URGENT: Action Required',
        message: 'Some crops are ready for harvest. Check your crops screen for details.',
        type: 'error',
        isRead: false
      });
      
      // Create a sample warning notification
      setTimeout(() => {
        addNotification({
          title: 'REMINDER: Maintenance',
          message: 'Equipment maintenance scheduled for tomorrow. Prepare cleaning supplies.',
          type: 'warning',
          isRead: false
        });
      }, 1000);
      
      // Create a sample info notification
      setTimeout(() => {
        addNotification({
          title: 'INFO: Market Update',
          message: 'New pricing for microgreens has been updated in the system.',
          type: 'info',
          isRead: false
        });
      }, 2000);
    }
  }, []);
  
  // Check for urgent tasks and create notifications
  useEffect(() => {
    checkForUrgentTasks();
  }, [tasks]);
  
  // Animate new notifications when they appear
  useEffect(() => {
    // Create animation values for new notifications
    const tempAnimations: Record<string, { opacity: Animated.Value; translateY: Animated.Value }> = {};
    let hasNewNotifications = false;
    
    notifications.forEach(notification => {
      if (!animatedNotifications[notification.id]) {
        tempAnimations[notification.id] = {
          opacity: new Animated.Value(0),
          translateY: new Animated.Value(50)
        };
        hasNewNotifications = true;
      }
    });
    
    if (hasNewNotifications) {
      setAnimatedNotifications({...animatedNotifications, ...tempAnimations});
      
      // Animate each new notification with a slight delay between them
      Object.keys(tempAnimations).forEach((id, index) => {
        setTimeout(() => {
          Animated.parallel([
            Animated.timing(tempAnimations[id].opacity, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
              easing: Easing.out(Easing.ease)
            }),
            Animated.timing(tempAnimations[id].translateY, {
              toValue: 0,
              duration: 500,
              useNativeDriver: true,
              easing: Easing.out(Easing.back(1))
            })
          ]).start();
        }, index * 200); // Stagger animations by 200ms
      });
    }
  }, [notifications]);
  
  const checkForUrgentTasks = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Find tasks due today or overdue
    const urgentTasks = tasks.filter(task => {
      if (task.status !== 'pending') return false;
      
      const taskDueDate = new Date(task.dueDate);
      taskDueDate.setHours(0, 0, 0, 0);
      
      return taskDueDate <= tomorrow;
    });
    
    // Create notifications for urgent tasks if not already notified
    urgentTasks.forEach(task => {
      const taskDueDate = new Date(task.dueDate);
      taskDueDate.setHours(0, 0, 0, 0);
      
      const isOverdue = taskDueDate < today;
      const isDueToday = taskDueDate.getTime() === today.getTime();
      
      // Check if we already have a notification for this task
      const existingNotification = notifications.find(n => 
        n.title.includes(task.id) && 
        (
          (isOverdue && n.title.includes('OVERDUE')) || 
          (isDueToday && n.title.includes('DUE TODAY'))
        )
      );
      
      if (!existingNotification) {
        if (isOverdue) {
          addNotification({
            title: `OVERDUE: ${task.id}`,
            message: `Task "${task.title}" is overdue! Due date was ${taskDueDate.toLocaleDateString()}.`,
            type: 'error',
            isRead: false
          });
        } else if (isDueToday) {
          addNotification({
            title: `DUE TODAY: ${task.id}`,
            message: `Task "${task.title}" is due today!`,
            type: 'warning',
            isRead: false
          });
        }
      }
    });
  };

  const activeCrops = getActiveCrops();
  const pendingTasks = getPendingTasks();
  const completedTasks = tasks.filter(task => task.status === 'completed');


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return COLORS.error;
      case 'medium': return COLORS.warning;
      case 'low': return COLORS.success;
      default: return COLORS.success;
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'watering': return 'water';
      case 'harvesting': return 'cut';
      case 'planting': return 'leaf';
      case 'maintenance': return 'construct';
      case 'delivery': return 'car';
      default: return 'clipboard';
    }
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'watering': return '#3b82f6';
      case 'harvesting': return '#22c55e';
      case 'planting': return '#10b981';
      case 'maintenance': return '#f59e0b';
      case 'delivery': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'watering': return '💧';
      case 'harvesting': return '✂️';
      case 'planting': return '🌱';
      case 'maintenance': return '🔧';
      case 'delivery': return '🚚';
      default: return '📋';
    }
  };




  const formatInputDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const parseInputDate = (dateStr: string): Date | null => {
    if (!dateStr.trim()) return null;
    
    // Handle "today" or "tomorrow"
    const today = new Date();
    if (dateStr.toLowerCase() === 'today') return today;
    if (dateStr.toLowerCase() === 'tomorrow') {
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow;
    }
    
    // Try to parse DD/MM/YYYY format
    const [day, month, year] = dateStr.split('/').map(num => parseInt(num, 10));
    if (day && month && year) {
      const date = new Date(year, month - 1, day);
      if (date.toString() !== 'Invalid Date') return date;
    }
    
    return null;
  };

  const handleAddTask = () => {
    if (!newTask.title) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    // Parse and validate the due date
    const dateStr = newTask.dueDate || formatInputDate(new Date());
    const parsedDate = parseInputDate(dateStr);
    
    if (!parsedDate) {
      Alert.alert(
        'Invalid Date',
        'Please use DD/MM/YYYY format, or type "today" or "tomorrow"'
      );
      return;
    }

    // Ensure date is set to start of day
    const dueDate = new Date(parsedDate);
    dueDate.setHours(0, 0, 0, 0);
    
    // Ensure the date is set to the start of the day for consistent comparison
    dueDate.setHours(0, 0, 0, 0);
    
    const task = {
      title: newTask.title,
      description: newTask.description || 'No description',
      dueDate: dueDate,
      status: 'pending' as const,
      priority: newTask.priority,
      type: 'maintenance' as const, // Default to maintenance
    };
    


    addTask(task);
    
    // Show success feedback
    addNotification({
      title: 'TASK CREATED',
      message: `New task "${task.title}" has been added.`,
      type: 'success',
      isRead: false
    });
    
    setIsAddTaskModalVisible(false);
    setNewTask({ 
      title: '', 
      description: '', 
      dueDate: '', 
      priority: 'medium',
      type: 'maintenance'
    });
  };

  const handleToggleTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      updateTask(taskId, { status: newStatus });
    }
  };

  const handleDeleteTask = (taskId: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteTask(taskId) }
      ]
    );
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={commonStyles.header}>
          <Text style={commonStyles.headerTitle}>Galway Sun Sprouts</Text>
          <Text style={commonStyles.headerSubtitle}>Microgreens Business Dashboard</Text>
        </View>

        <View style={commonStyles.content}>
          {/* Activity Feed - Combines Notifications and Tasks */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={commonStyles.sectionTitle}>Activity Feed</Text>
              <View style={styles.taskButtons}>
                <TouchableOpacity 
                  style={styles.addTaskButton}
                  onPress={() => setIsAddTaskModalVisible(true)}
                >
                  <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.futureTasksButton}
                  onPress={() => setIsFutureTasksModalVisible(true)}
                >
                  <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                  <Text style={styles.futureTasksCount}>
                    {pendingTasks.filter(task => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      const taskDate = new Date(task.dueDate);
                      taskDate.setHours(0, 0, 0, 0);
                      return taskDate > today;
                    }).length}
                  </Text>
                </TouchableOpacity>
              </View>
        </View>

            <View style={styles.notificationsContainer}>
              {/* Show notifications first */}
              {notifications
                .filter(n => !n.isRead)
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .map((notification) => {
                // Get animation values for this notification or create default ones
                const anim = animatedNotifications[notification.id] || { 
                  opacity: new Animated.Value(1), 
                  translateY: new Animated.Value(0) 
                };
                
                return (
                  <Animated.View
                    key={notification.id}
                    style={{
                      opacity: anim.opacity,
                      transform: [{ translateY: anim.translateY }],
                      marginBottom: SPACING.sm,
                    }}
                  >
                    <TouchableOpacity 
                      style={[
                        styles.notificationCard, 
                        notification.type === 'error' && styles.notificationError,
                        notification.type === 'warning' && styles.notificationWarning,
                        notification.type === 'success' && styles.notificationSuccess,
                        notification.type === 'info' && styles.notificationInfo,
                      ]}
                      onPress={() => {
                        // Animate notification dismissal
                        Animated.parallel([
                          Animated.timing(anim.opacity, {
                            toValue: 0,
                            duration: 300,
                            useNativeDriver: true,
                            easing: Easing.out(Easing.ease)
                          }),
                          Animated.timing(anim.translateY, {
                            toValue: -100,
                            duration: 300,
                            useNativeDriver: true,
                            easing: Easing.out(Easing.ease)
                          })
                        ]).start(() => {
                          // Mark as read after animation completes
                          markNotificationAsRead(notification.id);
                        });
                        
                        // If it's a task notification, navigate to the task
                        if (notification.message.includes('Task "')) {
                          // Extract task ID from notification title
                          const taskIdMatch = notification.title.match(/: ([a-zA-Z0-9]+)$/);
                          if (taskIdMatch && taskIdMatch[1]) {
                            const taskId = taskIdMatch[1];
                            const task = tasks.find(t => t.id === taskId);
                            
                            if (task) {
                              // Show task details in a modal
                              Alert.alert(
                                `Task Details: ${task.title}`,
                                `Description: ${task.description}\nDue Date: ${task.dueDate.toLocaleDateString()}\nPriority: ${task.priority}\nType: ${task.type}`,
                                [
                                  { text: 'Mark Complete', onPress: () => updateTask(task.id, { status: 'completed', completedAt: new Date() }) },
                                  { text: 'Close', style: 'cancel' }
                                ]
                              );
                            }
                          }
                        }
                      }}
                    >
                      <View style={styles.notificationIcon}>
                        <Ionicons 
                          name={
                            notification.type === 'error' ? 'alert-circle' :
                            notification.type === 'warning' ? 'warning' :
                            notification.type === 'success' ? 'checkmark-circle' : 'information-circle'
                          } 
                          size={24} 
                          color={
                            notification.type === 'error' ? '#ef4444' :
                            notification.type === 'warning' ? '#f59e0b' :
                            notification.type === 'success' ? '#10b981' : '#3b82f6'
                          } 
                        />
                      </View>
                      <View style={styles.notificationContent}>
                        <Text style={styles.notificationMessage}>{notification.message}</Text>
                        <Text style={styles.notificationTime}>
                          {notification.createdAt ? 
                            new Date(notification.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) :
                            'Just now'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </Animated.View>
                );
              })}
              
              {/* Then show only today's and overdue tasks as actionable items */}
              {pendingTasks
                .filter(task => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  const taskDate = new Date(task.dueDate);
                  taskDate.setHours(0, 0, 0, 0);
                  return taskDate <= today;
                })
                .map((task) => (
                <View key={task.id} style={styles.taskNotificationCard}>
                  <View style={styles.taskNotificationHeader}>
                    <View style={styles.notificationIcon}>
                      <Text style={styles.typeIcon}>{getTypeIcon(task.type)}</Text>
                    </View>
                    <View style={styles.taskNotificationContent}>
                      <Text style={styles.taskNotificationTitle}>{task.title}</Text>
                      <Text style={styles.taskNotificationDescription}>{task.description}</Text>
                      <Text style={[
                        styles.taskNotificationDueDate,
                        new Date(task.dueDate) < new Date() ? styles.overdue : null
                      ]}>
                        Due: {formatDate(task.dueDate)}
                      </Text>
                    </View>
                    <View style={[
                      styles.priorityBadge, 
                      { backgroundColor: `${getPriorityColor(task.priority)}20` }
                    ]}>
                      <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
                        {task.priority.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.taskNotificationActions}>
                    <TouchableOpacity 
                      style={[styles.taskActionButton, styles.completeButton]}
                      onPress={() => {
                        // Add a success notification when completing a task
                        addNotification({
                          title: 'TASK COMPLETED',
                          message: `Task "${task.title}" has been marked as complete.`,
                          type: 'success',
                          isRead: false
                        });
                        
                        // Update the task status
                        updateTask(task.id, { 
                          status: 'completed', 
                          completedAt: new Date() 
                        });
                      }}
                    >
                      <Ionicons name="checkmark-circle" size={18} color="#ffffff" />
                      <Text style={styles.taskActionButtonText}>Complete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.taskActionButton, styles.deleteButton]}
                      onPress={() => handleDeleteTask(task.id)}
                    >
                      <Ionicons name="trash" size={18} color="#ffffff" />
                      <Text style={styles.taskActionButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
              
              {/* Show message when there's no activity */}
              {notifications.filter(n => !n.isRead).length === 0 && 
                pendingTasks.filter(task => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  const taskDate = new Date(task.dueDate);
                  taskDate.setHours(0, 0, 0, 0);
                  return taskDate <= today;
                }).length === 0 && (
                <View style={styles.emptyState}>
                  <Ionicons name="checkmark-circle" size={48} color={COLORS.success} />
                  <Text style={styles.emptyText}>All caught up!</Text>
                  <Text style={styles.emptySubtext}>No urgent tasks or notifications</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Quick Stats */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>Quick Overview</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Ionicons name="leaf" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.statNumber}>{activeCrops.length}</Text>
                <Text style={styles.statLabel}>Active Crops</Text>
              </View>
                
              <View style={styles.statCard}>
                <View style={styles.statIcon}>
                  <Ionicons name="list" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.statNumber}>{pendingTasks.length}</Text>
                <Text style={styles.statLabel}>Pending Tasks</Text>
              </View>
            </View>
          </View>

          {/* Business Metrics */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>Business Metrics</Text>
            
            {/* Debug Information - Remove in production */}
            {__DEV__ && (
              <View style={styles.debugSection}>
                <Text style={styles.debugTitle}>Debug Info:</Text>
                <Text style={styles.debugText}>Total crops: {crops.length}</Text>
                <Text style={styles.debugText}>Harvested crops: {crops.filter(crop => crop.status === 'harvested').length}</Text>
                <Text style={styles.debugText}>This week's harvested: {crops.filter(crop => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return crop.status === 'harvested' && 
                         crop.expectedHarvestDate && 
                         new Date(crop.expectedHarvestDate) >= weekAgo;
                }).length}</Text>
                <Text style={styles.debugText}>This month's harvested: {crops.filter(crop => {
                  const monthAgo = new Date();
                  monthAgo.setMonth(monthAgo.getMonth() - 1);
                  return crop.status === 'harvested' && 
                         crop.expectedHarvestDate && 
                         new Date(crop.expectedHarvestDate) >= monthAgo;
                }).length}</Text>
              </View>
            )}
            
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <Ionicons name="trending-up" size={20} color={COLORS.success} />
                  <Text style={styles.metricTitle}>This Week's Revenue</Text>
                </View>
                <Text style={styles.metricValue}>€{crops.filter(crop => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return crop.status === 'harvested' && 
                         crop.expectedHarvestDate && 
                         new Date(crop.expectedHarvestDate) >= weekAgo;
                }).reduce((total, crop) => total + ((crop.harvestedQuantity || crop.quantity || 0) * 0.15), 0).toFixed(2)}</Text>
                <Text style={styles.metricSubtext}>Based on this week's harvests</Text>
              </View>
              
              <View style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <Ionicons name="basket" size={20} color={COLORS.info} />
                  <Text style={styles.metricTitle}>This Month's Harvests</Text>
                </View>
                <Text style={styles.metricValue}>{crops.filter(crop => {
                  const monthAgo = new Date();
                  monthAgo.setMonth(monthAgo.getMonth() - 1);
                  return crop.status === 'harvested' && 
                         crop.expectedHarvestDate && 
                         new Date(crop.expectedHarvestDate) >= monthAgo;
                }).length}</Text>
                <Text style={styles.metricSubtext}>Completed this month</Text>
              </View>
              
              <View style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <Ionicons name="leaf" size={20} color={COLORS.primary} />
                  <Text style={styles.metricTitle}>Total Revenue</Text>
                </View>
                <Text style={styles.metricValue}>€{crops.filter(crop => crop.status === 'harvested').reduce((total, crop) => total + ((crop.harvestedQuantity || crop.quantity || 0) * 0.15), 0).toFixed(2)}</Text>
                <Text style={styles.metricSubtext}>All time revenue</Text>
              </View>
              
              <View style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <Ionicons name="people" size={20} color={COLORS.warning} />
                  <Text style={styles.metricTitle}>Active Customers</Text>
                </View>
                <Text style={styles.metricValue}>{Math.min(12, Math.max(1, Math.floor(crops.filter(crop => crop.status === 'harvested').length / 2)))}</Text>
                <Text style={styles.metricSubtext}>Estimated regular buyers</Text>
              </View>
            </View>
          </View>

          {/* Crop Status Breakdown */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>Crop Status Breakdown</Text>
            <View style={styles.statusBreakdown}>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: '#3b82f6' }]} />
                <Text style={styles.statusLabel}>Germination</Text>
                <Text style={styles.statusCount}>{crops.filter(crop => crop.status === 'germination').length}</Text>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: '#22c55e' }]} />
                <Text style={styles.statusLabel}>Growing</Text>
                <Text style={styles.statusCount}>{crops.filter(crop => crop.status === 'growing').length}</Text>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: '#f59e0b' }]} />
                <Text style={styles.statusLabel}>Ready</Text>
                <Text style={styles.statusCount}>{crops.filter(crop => crop.status === 'ready').length}</Text>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusDot, { backgroundColor: '#8b5cf6' }]} />
                <Text style={styles.statusLabel}>Harvested</Text>
                <Text style={styles.statusCount}>{crops.filter(crop => crop.status === 'harvested').length}</Text>
              </View>
            </View>
          </View>

          {/* Upcoming Harvests */}
          {crops.filter(crop => crop.status === 'ready' || crop.status === 'growing').length > 0 && (
            <View style={styles.section}>
              <Text style={commonStyles.sectionTitle}>Upcoming Harvests</Text>
              <View style={styles.harvestList}>
                {crops
                  .filter(crop => crop.status === 'ready' || crop.status === 'growing')
                  .sort((a, b) => {
                    const aDate = a.expectedHarvestDate ? new Date(a.expectedHarvestDate) : new Date();
                    const bDate = b.expectedHarvestDate ? new Date(b.expectedHarvestDate) : new Date();
                    return aDate.getTime() - bDate.getTime();
                  })
                  .slice(0, 3)
                  .map(crop => {
                    const harvestDate = crop.expectedHarvestDate ? new Date(crop.expectedHarvestDate) : new Date();
                    const daysUntilHarvest = Math.ceil((harvestDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                    
                    return (
                      <View key={crop.id} style={styles.harvestItem}>
                        <View style={styles.harvestInfo}>
                          <Text style={styles.harvestCropName}>{crop.name}</Text>
                          <Text style={styles.harvestTray}>Tray: {crop.trayId}</Text>
                        </View>
                        <View style={styles.harvestStatus}>
                          <Text style={[styles.harvestDays, { color: daysUntilHarvest <= 1 ? COLORS.error : daysUntilHarvest <= 3 ? COLORS.warning : COLORS.success }]}>
                            {daysUntilHarvest <= 0 ? 'Ready Now' : `${daysUntilHarvest} days`}
                          </Text>
                          <Text style={styles.harvestStatusText}>{crop.status}</Text>
                        </View>
                      </View>
                    );
                  })}
              </View>
            </View>
          )}

          {/* Weekly Summary */}
          <View style={styles.section}>
            <Text style={commonStyles.sectionTitle}>This Week's Summary</Text>
            <View style={styles.weeklySummary}>
              <View style={styles.summaryItem}>
                <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                <View style={styles.summaryText}>
                  <Text style={styles.summaryTitle}>Tasks Completed</Text>
                  <Text style={styles.summaryValue}>{completedTasks.filter(task => {
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return task.completedAt && new Date(task.completedAt) >= weekAgo;
                  }).length}</Text>
                </View>
              </View>
              
              <View style={styles.summaryItem}>
                <Ionicons name="leaf" size={24} color={COLORS.primary} />
                <View style={styles.summaryText}>
                  <Text style={styles.summaryTitle}>Crops Planted</Text>
                  <Text style={styles.summaryValue}>{crops.filter(crop => {
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return new Date(crop.plantedDate) >= weekAgo;
                  }).length}</Text>
                </View>
              </View>
              
              <View style={styles.summaryItem}>
                <Ionicons name="basket" size={24} color={COLORS.info} />
                <View style={styles.summaryText}>
                  <Text style={styles.summaryTitle}>Crops Harvested</Text>
                  <Text style={styles.summaryValue}>{crops.filter(crop => {
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return crop.status === 'harvested' && crop.expectedHarvestDate && new Date(crop.expectedHarvestDate) >= weekAgo;
                  }).length}</Text>
                </View>
              </View>
            </View>
          </View>


          {/* Recent Completed Tasks Section */}
          {completedTasks.length > 0 && (
          <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={commonStyles.sectionTitle}>Recently Completed</Text>
                <Text style={styles.completedCount}>{completedTasks.length} tasks</Text>
              </View>
              
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentCompletedContainer}>
                {completedTasks.slice(0, 5).map((task) => (
                  <View key={task.id} style={styles.completedTaskCard}>
                    <View style={styles.completedTaskIcon}>
                      <Text style={styles.typeIcon}>{getTypeIcon(task.type)}</Text>
                    </View>
                    <Text style={styles.completedTaskTitle} numberOfLines={1}>{task.title}</Text>
                    <Text style={styles.completedTaskDate}>
                      {task.completedAt ? new Date(task.completedAt).toLocaleDateString() : 'Completed'}
                    </Text>
              </View>
            ))}
              </ScrollView>
            </View>
            )}

          </View>
      </ScrollView>

      {/* Add Task Modal - Simplified */}
      <Modal
        visible={isAddTaskModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAddTaskModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Quick Task</Text>
              <TouchableOpacity onPress={() => setIsAddTaskModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={[commonStyles.input, styles.taskTitleInput]}
              value={newTask.title}
              onChangeText={(text) => setNewTask({...newTask, title: text})}
              placeholder="What needs to be done?"
              placeholderTextColor="#9ca3af"
            />

            <TextInput
              style={[commonStyles.input, styles.taskDescInput]}
              value={newTask.description}
              onChangeText={(text) => setNewTask({...newTask, description: text})}
              placeholder="Add details (optional)"
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={2}
            />

            <View style={styles.taskOptionsRow}>
              <View style={styles.dateInputContainer}>
                <Ionicons name="calendar-outline" size={18} color={COLORS.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.dateInput}
                  value={newTask.dueDate}
                  onChangeText={(text) => setNewTask({...newTask, dueDate: text})}
                  placeholder="Today"
                  placeholderTextColor="#9ca3af"
                  onFocus={() => {
                    // Set today's date when field is focused if empty
                    if (!newTask.dueDate) {
                      setNewTask({...newTask, dueDate: formatInputDate(new Date())});
                    }
                  }}
                />
              </View>
              
              <View style={styles.priorityButtons}>
                {(['low', 'medium', 'high'] as const).map((priority) => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.quickPriorityButton,
                      newTask.priority === priority && {
                        backgroundColor: 
                          priority === 'high' ? '#fee2e2' : 
                          priority === 'medium' ? '#fef3c7' : 
                          '#dcfce7'
                      }
                    ]}
                    onPress={() => setNewTask({...newTask, priority})}
                  >
                    <Text style={[
                      styles.quickPriorityText,
                      newTask.priority === priority && {
                        color: 
                          priority === 'high' ? '#dc2626' : 
                          priority === 'medium' ? '#d97706' : 
                          '#16a34a'
                      }
                    ]}>
                      {priority === 'high' ? '!' : priority === 'medium' ? '!!' : '!!!'}
                    </Text>
              </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddTask}
            >
              <Text style={styles.addButtonText}>Add Task</Text>
              </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Future Tasks Modal */}
      <Modal
        visible={isFutureTasksModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setIsFutureTasksModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.futureTasksModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Future Tasks</Text>
              <TouchableOpacity 
                onPress={() => setIsFutureTasksModalVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <FlatList
            data={pendingTasks.filter(task => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const taskDate = new Date(task.dueDate);
              taskDate.setHours(0, 0, 0, 0);
              return taskDate > today;
            })}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.futureTasksContent}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="calendar" size={48} color={COLORS.gray400} />
                <Text style={styles.emptyText}>No Future Tasks</Text>
                <Text style={styles.emptySubtext}>All tasks are due today or earlier</Text>
              </View>
            }
            renderItem={({ item: task }) => {
              const dueDate = new Date(task.dueDate);
              dueDate.setHours(0, 0, 0, 0);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              
              return (
                <View style={styles.taskCard}>
                  <View style={styles.taskHeader}>
                    <View style={styles.taskTypeIcon}>
                      <Ionicons 
                        name={getTaskTypeIcon(task.type)} 
                        size={24} 
                        color={getTaskTypeColor(task.type)} 
                      />
                    </View>
                    <View style={styles.taskInfo}>
                      <Text style={styles.taskTitle}>{task.title}</Text>
                      <Text style={styles.taskDescription}>{task.description}</Text>
                      <Text style={styles.taskDate}>
                        Due in {daysUntilDue} {daysUntilDue === 1 ? 'day' : 'days'} ({formatDate(task.dueDate)})
                      </Text>
                    </View>
                    <View style={[
                      styles.priorityBadge,
                      { backgroundColor: `${getPriorityColor(task.priority)}20` }
                    ]}>
                      <Text style={[styles.priorityText, { color: getPriorityColor(task.priority) }]}>
                        {task.priority.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.taskActions}>
                    <TouchableOpacity 
                      style={[styles.taskButton, styles.completeButton]}
                      onPress={() => {
                        // Batch state updates together
                        const taskTitle = task.title;
                        setTimeout(() => {
                          completeTask(task.id);
                          addNotification({
                            title: 'Task Completed',
                            message: `"${taskTitle}" has been marked as complete.`,
                            type: 'success',
                            isRead: false
                          });
                        }, 0);
                      }}
                    >
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.textInverse} />
                      <Text style={styles.taskButtonText}>Complete</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.taskButton, styles.deleteButton]}
                      onPress={() => {
                        Alert.alert(
                          'Delete Task',
                          'Are you sure you want to delete this task?',
                          [
                            { text: 'Cancel', style: 'cancel' },
                            { 
                              text: 'Delete', 
                              style: 'destructive',
                              onPress: () => {
                                const taskTitle = task.title;
                                setTimeout(() => {
                                  deleteTask(task.id);
                                  addNotification({
                                    title: 'Task Deleted',
                                    message: `"${taskTitle}" has been deleted.`,
                                    type: 'warning',
                                    isRead: false
                                  });
                                }, 0);
                              }
                            }
                          ]
                        );
                      }}
                    >
                      <Ionicons name="trash" size={20} color={COLORS.textInverse} />
                      <Text style={styles.taskButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
              );
            }}
          />
      </View>
        </View>
      </Modal>


    </SafeAreaView>
  );
}

export default DashboardScreen;

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  
  section: {
    marginBottom: SPACING.xl,
  },
  
  // Activity Feed (Notifications & Tasks)
  notificationsContainer: {
    marginBottom: SPACING.md,
  },
  
  taskButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  addTaskButton: {
    padding: SPACING.xs,
    marginRight: SPACING.sm,
  },

  futureTasksButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray100,
    padding: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },

  futureTasksCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },

  futureTasksModal: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    width: '90%',
    maxHeight: '60%',
    alignSelf: 'center',
    ...SHADOWS.lg,
  },

  closeButton: {
    padding: SPACING.sm,
  },

  futureTasksContent: {
    padding: SPACING.md,
  },
  taskActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
  },
  taskButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.xs,
  },
  completeButton: {
    backgroundColor: COLORS.success,
  },
  deleteButton: {
    backgroundColor: COLORS.error,
  },
  taskButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
  },

  priorityBadge: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  
  priorityText: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
  },

  
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.md,
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
  },
  
  notificationError: {
    borderLeftColor: '#ef4444',
  },
  
  notificationWarning: {
    borderLeftColor: '#f59e0b',
  },
  
  notificationSuccess: {
    borderLeftColor: '#10b981',
  },
  
  notificationInfo: {
    borderLeftColor: '#3b82f6',
  },
  
  notificationIcon: {
    marginRight: SPACING.md,
    alignSelf: 'center',
  },
  
  notificationContent: {
    flex: 1,
  },
  
  notificationMessage: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  
  notificationTime: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  
  // Task Notification Cards
  taskNotificationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
    ...SHADOWS.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  
  taskNotificationHeader: {
    flexDirection: 'row',
    padding: SPACING.md,
  },
  
  taskNotificationContent: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  
  taskNotificationTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  
  taskNotificationDescription: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  
  taskNotificationDueDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  
  overdue: {
    color: COLORS.error,
    fontWeight: '600',
  },
  
  taskNotificationActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
    padding: SPACING.xs,
  },
  
  taskActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    marginHorizontal: SPACING.xs,
  },
  
  taskActionButtonText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textInverse,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  
  // Recently Completed Tasks
  completedCount: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    backgroundColor: COLORS.gray100,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  
  recentCompletedContainer: {
    flexGrow: 0,
    marginTop: SPACING.sm,
  },
  
  completedTaskCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginRight: SPACING.md,
    width: 120,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  
  completedTaskIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  
  completedTaskTitle: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  
  completedTaskDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  subsectionTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginVertical: SPACING.md,
  },
  
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
  },
  
  statCard: {
    width: '50%',
    paddingHorizontal: SPACING.xs,
    marginBottom: SPACING.md,
  },
  
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
    alignSelf: 'center',
  },
  
  statNumber: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  
  statLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  
  
  statusBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
  },
  
  statusText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },

  // Task Stats
  taskStats: {
    flexDirection: 'row',
  },

  taskStatBadge: {
    backgroundColor: COLORS.gray100,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    marginLeft: SPACING.sm,
  },

  taskStatText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  
  // Tasks
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  
  addButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },

  taskCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  
  completedTask: {
    opacity: 0.7,
  },
  
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  
  taskTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  
  typeIcon: {
    fontSize: 20,
  },
  
  taskInfo: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  
  taskTitle: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  
  taskDescription: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  
  taskDate: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
  },
  

  
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  
  emptyText: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  
  emptySubtext: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textTertiary,
  },

  viewMoreButton: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },

  viewMoreText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },

  // Modal - Simplified
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  modalContent: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    margin: SPACING.lg,
    width: '90%',
    maxWidth: 400,
  },
  
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  
  modalTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  
  taskTitleInput: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '500',
    marginBottom: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  
  taskDescInput: {
    marginBottom: SPACING.md,
  },
  
  taskOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    flex: 1,
    marginRight: SPACING.md,
  },
  
  inputIcon: {
    marginRight: SPACING.xs,
  },
  
  dateInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textPrimary,
  },
  
  priorityButtons: {
    flexDirection: 'row',
  },
  
  quickPriorityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.xs,
    backgroundColor: COLORS.gray100,
  },
  
  quickPriorityText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },

  // New Dashboard Styles
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  metricCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.xs,
  },
  metricTitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  metricValue: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  metricSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  statusBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  statusItem: {
    alignItems: 'center',
    flex: 1,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: SPACING.xs,
  },
  statusLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  statusCount: {
    ...TYPOGRAPHY.h4,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
  },
  harvestList: {
    gap: SPACING.sm,
  },
  harvestItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  harvestInfo: {
    flex: 1,
  },
  harvestCropName: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  harvestTray: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  harvestStatus: {
    alignItems: 'flex-end',
  },
  harvestDays: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  harvestStatusText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textTransform: 'capitalize',
  },
  weeklySummary: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  summaryText: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  summaryTitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  summaryValue: {
    ...TYPOGRAPHY.h4,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
  },
  // Debug Styles
  debugSection: {
    backgroundColor: COLORS.gray100,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.md,
  },
  debugTitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  debugText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
});
