import { create } from 'zustand';
import { 
  Crop, 
  Tray, 
  Task, 
  Order, 
  Customer, 
  Equipment, 
  Notification 
} from '../types';

interface AppState {
  // Crops and Trays
  crops: Crop[];
  trays: Tray[];
  
  // Tasks and Operations
  tasks: Task[];
  
  // Business Data
  orders: Order[];
  customers: Customer[];
  equipment: Equipment[];
  
  // Real-time Data
  notifications: Notification[];
  
  // Actions
  addCrop: (crop: Omit<Crop, 'id' | 'createdAt'>) => void;
  updateCrop: (id: string, updates: Partial<Crop>) => void;
  deleteCrop: (id: string) => void;
  
  addTray: (tray: Omit<Tray, 'id'>) => void;
  updateTray: (id: string, updates: Partial<Tray>) => void;
  deleteTray: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  completeTask: (taskId: string) => void;
  
  // Automated Task Management
  generateTasksForCrop: (cropId: string) => void;
  generateTasksForNewCrop: (crop: Crop) => void;
  generateTasksForStatusChange: (crop: Crop, newStatus: Crop['status']) => void;
  createRecurringTask: (baseTask: Omit<Task, 'id' | 'createdAt'>, intervalDays: number, occurrences: number) => void;
  createOrUpdateWateringTask: (crop: Crop, phase: 'germination' | 'growing', dueDate: Date) => void;
  
  addOrder: (order: Omit<Order, 'id'>) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
  
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  
  
  
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  
  // Computed values
  getActiveCrops: () => Crop[];
  getCropsByTray: (trayId: string) => Crop[];
  getTasksByType: (type: Task['type']) => Task[];
  getPendingTasks: () => Task[];
  getOrdersByStatus: (status: Order['status']) => Order[];
}

export const useStore = create<AppState>((set, get) => ({
      // Initial state
      crops: [],
      trays: [],
      tasks: [],
      orders: [],
      customers: [],
  equipment: [],
      chatMessages: [],
      notifications: [],

  // Actions
      addCrop: (cropData) => {
    const id = Math.random().toString(36).substr(2, 9);
    set((state) => ({
      crops: [...state.crops, {
          ...cropData,
        id,
          createdAt: new Date(),
      }]
    }));
    return id;
      },

  updateCrop: (id, updates) => set((state) => ({
    crops: state.crops.map(crop => 
            crop.id === id ? { ...crop, ...updates } : crop
    )
  })),
  
  deleteCrop: (id) => set((state) => ({
    crops: state.crops.filter(crop => crop.id !== id)
  })),
  
  addTray: (trayData) => set((state) => ({
    trays: [...state.trays, {
      ...trayData,
      id: Math.random().toString(36).substr(2, 9),
    }]
  })),
  
  updateTray: (id, updates) => set((state) => ({
    trays: state.trays.map(tray => 
      tray.id === id ? { ...tray, ...updates } : tray
    )
  })),
  
  deleteTray: (id) => set((state) => ({
    trays: state.trays.filter(tray => tray.id !== id)
  })),
  
  addTask: (taskData) => {
    // Ensure dueDate is a Date object
    const dueDate = taskData.dueDate instanceof Date ? taskData.dueDate : new Date(taskData.dueDate);
    dueDate.setHours(0, 0, 0, 0);

        set((state) => ({
      tasks: [...state.tasks, {
        ...taskData,
        dueDate, // Use normalized date
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      }]
        }));
      },

  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    )
  })),
  
  deleteTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== taskId)
  })),
  
  completeTask: (taskId) => {
    // Batch the state update
    const updates = (state: AppState) => {
      const updatedTasks = state.tasks.map(task => 
        task.id === taskId 
          ? { ...task, status: 'completed' as const, completedAt: new Date() }
          : task
      );
      return { tasks: updatedTasks };
    };
    set(updates);
  },
  
  // Automated Task Management
  generateTasksForCrop: (cropId) => {
    const state = get();
    const crop = state.crops.find(c => c.id === cropId);
    if (!crop) return;
    
    // Generate appropriate tasks based on current crop status
    if (crop.status === 'germination') {
      get().generateTasksForStatusChange(crop, 'germination');
    } else if (crop.status === 'growing') {
      get().generateTasksForStatusChange(crop, 'growing');
    } else if (crop.status === 'ready') {
      get().generateTasksForStatusChange(crop, 'ready');
    }
  },
  
  generateTasksForNewCrop: (crop) => {
    // Extract germination time from notes if available
    let germinationDays = 3; // default
    if (crop.notes) {
      const germinationMatch = crop.notes.match(/Germination: (\d+)-?(\d+)? days/);
      if (germinationMatch) {
        // If range is provided, use the higher number
        germinationDays = parseInt(germinationMatch[2] || germinationMatch[1]);
      }
    }
    
    // Create planting task (already completed since crop is just added)
    const plantingTask = {
      title: `Plant ${crop.name}`,
      description: `Plant ${crop.quantity}g of ${crop.name} in tray ${crop.trayId}`,
      type: 'planting' as const,
      status: 'completed' as const,
      priority: 'medium' as const,
      dueDate: new Date(),
      completedAt: new Date(),
    };
    get().addTask(plantingTask);
    
    // Create check germination task
    const checkGerminationDate = new Date(crop.plantedDate);
    checkGerminationDate.setDate(checkGerminationDate.getDate() + germinationDays);
    
    const checkGerminationTask = {
      title: `Check germination of ${crop.name}`,
      description: `Verify germination progress of ${crop.name} in tray ${crop.trayId} and move to growing phase if ready`,
      type: 'maintenance' as const,
      status: 'pending' as const,
      priority: 'medium' as const,
      dueDate: checkGerminationDate,
    };
    get().addTask(checkGerminationTask);
    
    // Create watering tasks (recurring every 2 days during germination)
    get().createRecurringTask(
      {
        title: `Water ${crop.name} (germination)`,
        description: `Water ${crop.name} in tray ${crop.trayId} during germination phase`,
        type: 'watering' as const,
        status: 'pending' as const,
        priority: 'high' as const,
        dueDate: new Date(crop.plantedDate.getTime() + 24 * 60 * 60 * 1000), // Next day
      },
      2, // Every 2 days
      Math.ceil(germinationDays / 2) // Number of occurrences during germination
    );
  },
  
  generateTasksForStatusChange: (crop, newStatus) => {
    // Extract growing time from notes if available
    let growingDays = 7; // default
    let totalDays = 10; // default
    
    if (crop.notes) {
      const growingMatch = crop.notes.match(/Growing: (\d+)-?(\d+)? days/);
      if (growingMatch) {
        // If range is provided, use the higher number
        growingDays = parseInt(growingMatch[2] || growingMatch[1]);
      }
      
      const totalMatch = crop.notes.match(/Total: (\d+)-?(\d+)? days/);
      if (totalMatch) {
        // If range is provided, use the higher number
        totalDays = parseInt(totalMatch[2] || totalMatch[1]);
      }
    }
    
    if (newStatus === 'germination') {
      // Already handled by generateTasksForNewCrop
      get().addNotification({
        title: `GERMINATION: ${crop.name}`,
        message: `${crop.name} has started germination in tray ${crop.trayId}. Keep environment dark and moist.`,
        type: 'info',
        isRead: false
      });
    } 
    else if (newStatus === 'growing') {
      // Create check harvest readiness task
      const harvestReadinessDate = new Date(crop.plantedDate);
      harvestReadinessDate.setDate(harvestReadinessDate.getDate() + totalDays - 1); // Check day before expected harvest
      
      const checkHarvestTask = {
        title: `Check if ${crop.name} is ready to harvest`,
        description: `Verify if ${crop.name} in tray ${crop.trayId} is ready to be harvested`,
        type: 'maintenance' as const,
        status: 'pending' as const,
        priority: 'high' as const,
        dueDate: harvestReadinessDate,
      };
      get().addTask(checkHarvestTask);
      
      // Create watering tasks (recurring every 1-2 days during growing)
      get().createRecurringTask(
        {
          title: `Water ${crop.name} (growing)`,
          description: `Water ${crop.name} in tray ${crop.trayId} during growing phase`,
          type: 'watering' as const,
          status: 'pending' as const,
          priority: 'high' as const,
          dueDate: new Date(), // Today
        },
        1, // Every day
        growingDays // Number of occurrences during growing phase
      );

      // Add notification for growing phase
      get().addNotification({
        title: `GROWING: ${crop.name}`,
        message: `${crop.name} has entered growing phase. Ensure proper lighting and check daily watering schedule.`,
        type: 'info',
        isRead: false
      });

      // Add notification for expected harvest
      get().addNotification({
        title: `SCHEDULE: ${crop.name}`,
        message: `${crop.name} is expected to be ready for harvest in ${totalDays} days.`,
        type: 'info',
        isRead: false
      });
    } 
    else if (newStatus === 'ready') {
      // Create harvest task
      const harvestTask = {
        title: `Harvest ${crop.name}`,
        description: `Harvest ${crop.name} from tray ${crop.trayId}`,
        type: 'harvesting' as const,
        status: 'pending' as const,
        priority: 'high' as const,
        dueDate: new Date(), // Today
      };
      get().addTask(harvestTask);

      // Add urgent notification
      get().addNotification({
        title: `READY TO HARVEST: ${crop.name}`,
        message: `${crop.name} in tray ${crop.trayId} is ready to harvest! Harvest within 24 hours for optimal quality.`,
        type: 'warning',
        isRead: false
      });
    }
    else if (newStatus === 'harvested') {
      // Create clean tray task
      const cleanTrayTask = {
        title: `Clean tray ${crop.trayId} after ${crop.name}`,
        description: `Clean and sanitize tray ${crop.trayId} after harvesting ${crop.name}`,
        type: 'maintenance' as const,
        status: 'pending' as const,
        priority: 'medium' as const,
        dueDate: new Date(), // Today
      };
      get().addTask(cleanTrayTask);
      
      // Mark any pending tasks for this crop as completed
      const state = get();
      const pendingTasks = state.tasks.filter(task => 
        task.status === 'pending' && 
        (task.title.includes(crop.name) || task.description.includes(crop.name))
      );
      
      pendingTasks.forEach(task => {
        get().completeTask(task.id);
      });

      // Add success notification
      get().addNotification({
        title: `HARVESTED: ${crop.name}`,
        message: `${crop.name} has been successfully harvested! Clean tray ${crop.trayId} and prepare for next cycle.`,
        type: 'success',
        isRead: false
      });
    }
    else if (newStatus === 'failed') {
      // Mark any pending tasks for this crop as completed
      const state = get();
      const pendingTasks = state.tasks.filter(task => 
        task.status === 'pending' && 
        (task.title.includes(crop.name) || task.description.includes(crop.name))
      );
      
      pendingTasks.forEach(task => {
        get().completeTask(task.id);
      });

      // Add failure notification
      get().addNotification({
        title: `CROP FAILURE: ${crop.name}`,
        message: `${crop.name} in tray ${crop.trayId} has failed. Please document the cause and clean the tray.`,
        type: 'error',
        isRead: false
      });
    }
  },
  
  createRecurringTask: (baseTask, intervalDays, occurrences) => {
    // Special handling for watering tasks - consolidate them by day
    if (baseTask.type === 'watering') {
      const phase = baseTask.title.includes('germination') ? 'germination' : 'growing';
      const crop = baseTask.description.match(/Water (.*?) in tray/)?.[1];
      
      if (crop) {
        const cropObj = get().crops.find(c => c.name === crop);
        if (cropObj) {
          // Create consolidated watering tasks for each day
          for (let i = 0; i < occurrences; i++) {
            const taskDueDate = new Date(baseTask.dueDate);
            taskDueDate.setDate(taskDueDate.getDate() + (i * intervalDays));
            
            // Reset time to beginning of day for proper grouping
            taskDueDate.setHours(0, 0, 0, 0);
            
            get().createOrUpdateWateringTask(cropObj, phase, taskDueDate);
          }
          return;
        }
      }
    }
    
    // Normal handling for non-watering tasks
    for (let i = 0; i < occurrences; i++) {
      const taskDueDate = new Date(baseTask.dueDate);
      taskDueDate.setDate(taskDueDate.getDate() + (i * intervalDays));
      
      const task = {
        ...baseTask,
        title: i === 0 ? baseTask.title : `${baseTask.title} (${i + 1})`,
        dueDate: taskDueDate,
      };
      
      get().addTask(task);
    }
  },
  
  createOrUpdateWateringTask: (crop, phase, dueDate) => {
    const state = get();
    const dateStr = dueDate.toISOString().split('T')[0]; // YYYY-MM-DD format
    
    // Look for an existing watering task for this date
    const existingTask = state.tasks.find(task => 
      task.type === 'watering' && 
      task.status === 'pending' &&
      task.dueDate.toISOString().split('T')[0] === dateStr
    );
    
    if (existingTask) {
      // Update existing task to include this crop
      const cropName = crop.name;
      
      if (!existingTask.description.includes(cropName)) {
        // Add this crop to the task
        const updatedTitle = existingTask.title.includes('Daily Watering') 
          ? existingTask.title 
          : 'Daily Watering Tasks';
          
        const updatedDescription = existingTask.description + `\n- ${cropName} (${phase})`;
        
        state.updateTask(existingTask.id, {
          title: updatedTitle,
          description: updatedDescription
        });
      }
    } else {
      // Create a new consolidated watering task for this date
      const task = {
        title: 'Daily Watering Tasks',
        description: `Water the following crops:\n- ${crop.name} (${phase})`,
        type: 'watering' as const,
        status: 'pending' as const,
        priority: 'high' as const,
        dueDate: dueDate,
      };
      
      state.addTask(task);
    }
  },
  
  addOrder: (orderData) => set((state) => ({
    orders: [...state.orders, {
          ...orderData,
      id: Math.random().toString(36).substr(2, 9),
    }]
  })),
  
  updateOrder: (id, updates) => set((state) => ({
    orders: state.orders.map(order => 
            order.id === id ? { ...order, ...updates } : order
    )
  })),
  
  deleteOrder: (id) => set((state) => ({
    orders: state.orders.filter(order => order.id !== id)
  })),
  
  addCustomer: (customerData) => set((state) => ({
    customers: [...state.customers, {
          ...customerData,
      id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
    }]
  })),

  updateCustomer: (id, updates) => set((state) => ({
    customers: state.customers.map(customer => 
            customer.id === id ? { ...customer, ...updates } : customer
    )
  })),
  
  deleteCustomer: (id) => set((state) => ({
    customers: state.customers.filter(customer => customer.id !== id)
  })),
  
  updateEquipment: (id, updates) => set((state) => ({
    equipment: state.equipment.map(item => 
      item.id === id ? { ...item, ...updates } : item
    )
  })),
  
  

      addNotification: (notificationData) => {
    // Batch the state update
    const updates = (state: AppState) => {
      const newNotification = {
          ...notificationData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      };
      return { notifications: [...state.notifications, newNotification] };
    };
    set(updates);
  },
  
  markNotificationAsRead: (id) => set((state) => ({
    notifications: state.notifications.map(notification => 
            notification.id === id ? { ...notification, isRead: true } : notification
    )
  })),
  
  // Computed values
  getActiveCrops: () => get().crops.filter(crop => crop.status === 'growing'),
  getCropsByTray: (trayId) => get().crops.filter(crop => crop.trayId === trayId),
  getTasksByType: (type) => get().tasks.filter(task => task.type === type),
  getPendingTasks: () => get().tasks
    .filter(task => task.status === 'pending')
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime()),
  getOrdersByStatus: (status) => get().orders.filter(order => order.status === status),
  
}));
