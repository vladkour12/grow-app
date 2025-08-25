import { Dimensions } from 'react-native';

// Get screen dimensions
export const { width, height } = Dimensions.get('window');

// Date formatting utilities
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateFull = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Progress calculation utilities
export const calculateProgress = (current: number, total: number): number => {
  if (total <= 0) return 100;
  return Math.min(100, Math.max(0, (current / total) * 100));
};

// Germination stage utilities
export const getGerminationStage = (daysPlanted: number, daysToHarvest: number): string => {
  if (daysPlanted <= 2) return '🌱 Seeded';
  if (daysPlanted <= 4) return '🌿 Sprouted';
  if (daysPlanted <= daysToHarvest - 2) return '🌱 Growing';
  return '✅ Ready';
};

export const getGerminationProgress = (daysPlanted: number, daysToHarvest: number): number => {
  if (daysPlanted <= 2) return (daysPlanted / 2) * 100;
  if (daysPlanted <= 4) return 50 + ((daysPlanted - 2) / 2) * 25;
  if (daysPlanted <= daysToHarvest - 2) return 75 + ((daysPlanted - 4) / (daysToHarvest - 6)) * 20;
  return 100;
};

// Color utilities
export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'high': return '#ff6b6b';
    case 'medium': return '#ffa726';
    case 'low': return '#4CAF50';
    default: return '#4CAF50';
  }
};

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Business logic utilities
export const calculateExpectedHarvestDate = (daysToHarvest: number): Date => {
  return new Date(Date.now() + daysToHarvest * 24 * 60 * 60 * 1000);
};

export const getDaysRemaining = (expectedDate: Date): number => {
  const now = new Date();
  const diffTime = expectedDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// UI constants
export const UI_COLORS = {
  primary: '#4CAF50',
  secondary: '#555555',
  background: 'rgba(0,0,0,0.7)',
  card: 'rgba(255,255,255,0.1)',
  text: 'white',
  textSecondary: '#cccccc',
  border: '#555555',
  success: '#4CAF50',
  warning: '#ffa726',
  error: '#ff6b6b',
} as const;

export const UI_SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;
