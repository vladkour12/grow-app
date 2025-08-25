import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, Crop, Tray, Task, Order, Customer, RoomCondition, ChatMessage, Notification } from '../types';

// Utility function to safely parse dates
function safeParseDate(dateValue: any): Date | null {
  if (!dateValue) return null;
  if (dateValue instanceof Date && !isNaN(dateValue.getTime())) {
    return dateValue;
  }
  if (typeof dateValue === 'string' || typeof dateValue === 'number') {
    const parsed = new Date(dateValue);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return null;
}

// Utility function to generate unique IDs
function generateUniqueId(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  const unique = Math.random().toString(36).substr(2, 5);
  return `${timestamp}_${random}_${unique}`;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Force clear storage on development (set to false in production)
      _forceClearStorage: false,
      // Initial state
      crops: [],
      trays: [],
      tasks: [],
      orders: [],
      customers: [],
      roomConditions: [],
      chatMessages: [],
      notifications: [],

      // Crop actions
      addCrop: (cropData) => {
        const newCrop: Crop = {
          ...cropData,
          id: generateUniqueId(),
          createdAt: new Date(),
        };
        set((state) => ({ crops: [...state.crops, newCrop] }));
      },

      updateCrop: (id, updates) => {
        set((state) => ({
          crops: state.crops.map((crop) =>
            crop.id === id ? { ...crop, ...updates } : crop
          ),
        }));
      },

      updateCropProgress: () => {
        set((state) => ({
          crops: state.crops.map((crop) => {
            if (crop.status === 'growing') {
              const now = new Date();
              const plantedDate = new Date(crop.createdAt);
              const daysDiff = Math.floor((now.getTime() - plantedDate.getTime()) / (1000 * 60 * 60 * 24));
              
              return {
                ...crop,
                daysPlanted: Math.max(0, daysDiff)
              };
            }
            return crop;
          }),
        }));
      },

      deleteCrop: (id) => {
        set((state) => ({
          crops: state.crops.filter((crop) => crop.id !== id),
        }));
      },

      // Tray actions
      addTray: (trayData) => {
        const newTray: Tray = {
          ...trayData,
          id: generateUniqueId(),
          createdAt: new Date(),
        };
        set((state) => ({ trays: [...state.trays, newTray] }));
      },

      updateTray: (id, updates) => {
        set((state) => ({
          trays: state.trays.map((tray) =>
            tray.id === id ? { ...tray, ...updates } : tray
          ),
        }));
      },

      deleteTray: (id) => {
        set((state) => ({
          trays: state.trays.filter((tray) => tray.id !== id),
        }));
      },

      // Task actions
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: generateUniqueId(),
          createdAt: new Date(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      completeTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, status: 'completed' } : task
          ),
        }));
      },

      // Clear all data (useful for development/testing)
      clearAllData: () => {
        set({
          crops: [],
          trays: [],
          tasks: [],
          orders: [],
          customers: [],
          roomConditions: [],
          chatMessages: [],
          notifications: [],
        });
        // Also clear AsyncStorage
        AsyncStorage.removeItem('galway-sun-sprouts-storage');
      },

      // Order actions
      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: generateUniqueId(),
          orderDate: new Date(),
        };
        set((state) => ({ orders: [...state.orders, newOrder] }));
      },

      updateOrder: (id, updates) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, ...updates } : order
          ),
        }));
      },

      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        }));
      },

      // Customer actions
      addCustomer: (customerData) => {
        const newCustomer: Customer = {
          ...customerData,
          id: generateUniqueId(),
          createdAt: new Date(),
        };
        set((state) => ({ customers: [...state.customers, newCustomer] }));
      },

      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === id ? { ...customer, ...updates } : customer
          ),
        }));
      },

      deleteCustomer: (id) => {
        set((state) => ({
          customers: state.customers.filter((customer) => customer.id !== id),
        }));
      },

      // Room condition actions
      addRoomCondition: (conditionData) => {
        const newCondition: RoomCondition = {
          ...conditionData,
          id: generateUniqueId(),
          timestamp: new Date(),
        };
        set((state) => ({ roomConditions: [...state.roomConditions, newCondition] }));
      },

      // Chat message actions
      addChatMessage: (messageData) => {
        const newMessage: ChatMessage = {
          ...messageData,
          id: generateUniqueId(),
          timestamp: new Date(),
        };
        set((state) => ({ chatMessages: [...state.chatMessages, newMessage] }));
      },

      // Notification actions
      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: generateUniqueId(),
          timestamp: new Date(),
        };
        set((state) => ({ notifications: [...state.notifications, newNotification] }));
      },

      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, isRead: true } : notification
          ),
        }));
      },
    }),
    {
      name: 'galway-sun-sprouts-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Convert date strings back to Date objects after rehydration
          state.crops.forEach(crop => {
            crop.createdAt = safeParseDate(crop.createdAt) || new Date();
            crop.expectedHarvestDate = safeParseDate(crop.expectedHarvestDate) || new Date();
          });
          state.trays.forEach(tray => {
            tray.createdAt = safeParseDate(tray.createdAt) || new Date();
          });
          state.tasks.forEach(task => {
            task.createdAt = safeParseDate(task.createdAt) || new Date();
            task.dueDate = safeParseDate(task.dueDate) || new Date();
          });
          state.orders.forEach(order => {
            order.orderDate = safeParseDate(order.orderDate) || new Date();
            order.deliveryDate = safeParseDate(order.deliveryDate) || new Date();
          });
          state.customers.forEach(customer => {
            customer.createdAt = safeParseDate(customer.createdAt) || new Date();
          });
          state.roomConditions.forEach(condition => {
            condition.timestamp = safeParseDate(condition.timestamp) || new Date();
          });
          state.chatMessages.forEach(message => {
            message.timestamp = safeParseDate(message.timestamp) || new Date();
          });
          state.notifications.forEach(notification => {
            notification.timestamp = safeParseDate(notification.timestamp) || new Date();
          });
        }
      },
    }
  )
);
