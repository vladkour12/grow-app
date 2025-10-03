import { Dimensions } from 'react-native';

// Get screen dimensions
export const { width, height } = Dimensions.get('window');

// Common utility functions used across screens

/**
 * Format a date to a readable string
 */
export const formatDate = (date: Date): string => {
  if (!date) return 'N/A';
  
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays <= 7) {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  }
};

/**
 * Format currency amount
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Calculate days between two dates
 */
export const calculateDaysBetween = (startDate: Date, endDate: Date): number => {
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Validate date string format (DD/MM/YYYY)
 */
export const validateDate = (dateString: string): { isValid: boolean; date?: Date; error?: string } => {
  if (!dateString || !dateString.includes('/')) {
    return { isValid: false, error: 'Invalid date format. Use DD/MM/YYYY' };
  }

  const parts = dateString.split('/');
  if (parts.length !== 3) {
    return { isValid: false, error: 'Invalid date format. Use DD/MM/YYYY' };
  }

  const [day, month, year] = parts.map(Number);
  
  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    return { isValid: false, error: 'Invalid date values' };
  }

  if (month < 1 || month > 12) {
    return { isValid: false, error: 'Month must be between 1 and 12' };
  }

  if (day < 1 || day > 31) {
    return { isValid: false, error: 'Day must be between 1 and 31' };
  }

  if (year < 2020 || year > 2030) {
    return { isValid: false, error: 'Year must be between 2020 and 2030' };
  }

  const date = new Date(year, month - 1, day);
  const today = new Date();
  
  if (date < today) {
    return { isValid: false, error: 'Date cannot be in the past' };
  }

  return { isValid: true, date };
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (part: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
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
