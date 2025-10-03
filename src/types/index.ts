export interface Crop {
  id: string;
  name: string;
  type: 'broccoli' | 'radish' | 'sunflower' | 'pea' | 'wheatgrass' | 'arugula' | 'pea-shoots' | 'basil' | 'beet' | 'kale' | 'mustard' | 'mizuna' | 'mung-bean' | 'lentils' | 'fenugreek' | 'buckwheat' | 'alfalfa' | 'adzuki-bean' | 'dill' | 'lemon-balm' | 'marigold' | 'melon' | 'popcorn' | 'red-amaranth' | 'sorrel' | 'turnip' | 'kohlrabi' | 'komatsuna' | 'lupine';
  status: 'germination' | 'growing' | 'ready' | 'harvested' | 'failed';
  plantedDate: Date;
  expectedHarvestDate?: Date;
  quantity: number; // seeded amount in grams
  harvestedQuantity?: number; // actual harvested amount in grams
  trayId: string;
  notes?: string;
  createdAt: Date;
}

export interface Tray {
  id: string;
  name: string;
  status: 'available' | 'active' | 'maintenance';
  location: string;
  capacity: number; // in grams
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: 'watering' | 'harvesting' | 'planting' | 'maintenance' | 'delivery';
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignedTo?: string;
  dueDate: Date;
  completedAt?: Date;
  createdAt: Date;
}

export interface OrderItem {
  cropType: Crop['type'];
  quantity: number; // in grams
  unitPrice: number; // price per 100g
}

export interface Order {
  id: string;
  customerName: string;
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  orderDate: Date;
  deliveryDate?: Date;
  deliveryAddress: string;
  notes?: string;
}

export interface Customer {
  id: string;
  name: string;
  type: 'restaurant' | 'cafe' | 'market' | 'retail';
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  notes?: string;
  createdAt: Date;
  lastOrderDate?: Date;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'grow-light' | 'fan' | 'heater' | 'humidifier' | 'thermometer' | 'tray';
  status: 'operational' | 'maintenance' | 'broken';
  location: string;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  notes?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  isRead: boolean;
  createdAt: Date;
}

export interface MicrogreenVariety {
  id: string;
  name: string;
  scientificName: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Medium-Difficult' | 'Intermediate' | 'Difficult';
  germinationTime: string;
  growingTime: string;
  totalTime: string;
  optimalTemp: string;
  optimalHumidity: string;
  lightNeeds: string;
  waterNeeds: string;
  notes: string;
  pricing?: {
    '500g': { price: number; trays: number; pricePerTray: number };
    '1kg': { price: number; trays: number; pricePerTray: number };
  };
  traySeeding?: {
    gramsPerTray: number; // grams needed for one 10x20 tray
    traysPer500g: number;
    traysPer1kg: number;
  };
}
