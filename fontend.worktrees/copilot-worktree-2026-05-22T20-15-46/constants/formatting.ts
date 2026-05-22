/**
 * AeroCommand Formatting Utilities
 * Common helper functions for formatting values
 */

import { Colors } from './colors';

/**
 * Format battery percentage with color coding
 */
export const formatBattery = (percentage: number): { text: string; color: string } => {
  if (percentage >= 70) {
    return { text: `${percentage}%`, color: Colors.drone.battery.high };
  } else if (percentage >= 20) {
    return { text: `${percentage}%`, color: Colors.drone.battery.medium };
  } else {
    return { text: `${percentage}%`, color: Colors.drone.battery.low };
  }
};

/**
 * Format coordinates for display
 */
export const formatCoordinates = (lat: number, lon: number, decimals: number = 5): string => {
  return `${lat.toFixed(decimals)}, ${lon.toFixed(decimals)}`;
};

/**
 * Format distance in meters/kilometers
 */
export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(2)}km`;
};

/**
 * Format altitude in meters/feet
 */
export const formatAltitude = (meters: number, unit: 'metric' | 'imperial' = 'metric'): string => {
  if (unit === 'metric') {
    return `${Math.round(meters)}m`;
  }
  const feet = meters * 3.28084;
  return `${Math.round(feet)}ft`;
};

/**
 * Format time duration
 */
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
};

/**
 * Format speed in m/s or km/h
 */
export const formatSpeed = (mps: number, unit: 'metric' | 'imperial' = 'metric'): string => {
  if (unit === 'metric') {
    const kmh = mps * 3.6;
    return `${Math.round(kmh)}km/h`;
  }
  const mph = mps * 2.237;
  return `${Math.round(mph)}mph`;
};

/**
 * Validate drone name
 */
export const isValidDroneName = (name: string): boolean => {
  return /^[a-zA-Z0-9\-_]{3,32}$/.test(name);
};

/**
 * Validate MAC address format
 */
export const isValidMacAddress = (mac: string): boolean => {
  return /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(mac);
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};
