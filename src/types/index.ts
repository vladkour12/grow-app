export interface Crop {
  id: string;
  name: string;
  type: 'microgreens' | 'herbs' | 'vegetables';
  quantity: number;
  daysPlanted: number;
  daysToHarvest: number;
  createdAt: Date;
  expectedHarvestDate: Date;
  status: 'growing' | 'ready' | 'harvested';
  // Germination tracking
  germinationStage: 'seeded' | 'sprouted' | 'growing' | 'ready';
  daysInGermination: number;
  daysInSprout: number;
  daysInGrowth: number;
}

export interface Tray {
  id: string;
  name: string;
  cropId: string;
  position: string;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export interface Order {
  id: string;
  customerName: string;
  items: Array<{
    cropId: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  orderDate: Date;
  deliveryDate: Date;
  status: 'pending' | 'confirmed' | 'delivered';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: Date;
}

export interface RoomCondition {
  id: string;
  temperature: number;
  humidity: number;
  lightLevel: number;
  timestamp: Date;
}

export interface ChatMessage {
  id: string;
  message: string;
  timestamp: Date;
  isUser: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  type: 'info' | 'warning' | 'error' | 'success';
}

export interface AppState {
  crops: Crop[];
  trays: Tray[];
  tasks: Task[];
  orders: Order[];
  customers: Customer[];
  roomConditions: RoomCondition[];
  chatMessages: ChatMessage[];
  notifications: Notification[];
  
  // Actions
  addCrop: (crop: Omit<Crop, 'id' | 'createdAt'>) => void;
  updateCrop: (id: string, updates: Partial<Crop>) => void;
  deleteCrop: (id: string) => void;
  
  addTray: (tray: Omit<Tray, 'id' | 'createdAt'>) => void;
  updateTray: (id: string, updates: Partial<Tray>) => void;
  deleteTray: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  
  addOrder: (order: Omit<Order, 'id' | 'orderDate'>) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
  
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  
  addRoomCondition: (condition: Omit<RoomCondition, 'id' | 'timestamp'>) => void;
  
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllData: () => void;
}

export interface MicrogreenVariety {
  id: string;
  name: string;
  scientificName: string;
  seedCategory: '🌱' | '🌿' | '🍃' | '🌸'; // Sprouting, Microgreens, Baby Leaves, Edible Flowers
  difficultyLevel: '⭐' | '⭐⭐' | '⭐⭐⭐'; // Easy, Medium, Difficult
  seedCountPerGram: number;
  trayDensity10x20: number; // grams for 10x20 tray
  sproutInLowTemp: boolean;
  soakingRequired: boolean;
  wateringNeeds: '💧' | '💧💧' | '💧💧💧'; // Rare, Moderate, High
  blackoutDays: number;
  underLightDays: number;
  totalGrowingTime: { min: number; max: number; unit: string };
  taste: string;
  stemColor: string;
  leavesColor: string;
  nutritionalBenefits: string[];
  optimalTemperature: { min: number; max: number; unit: string };
  optimalHumidity: { min: number; max: number; unit: string };
  lightRequirements: string;
  waterNeeds: string;
  difficulty: string;
  growingNotes: string[];
  commonUses: string[];
  imageUrl?: string;
}
