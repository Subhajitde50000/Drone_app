/**
 * AeroCommand Color Palette
 * Aviation-inspired color scheme for drone telemetry and mission control
 */

export const Colors = {
  // Primary - Sky Blue (drone/flight state)
  primary: {
    50: '#F0F8FF',
    100: '#E6F2FF',
    200: '#B3D9FF',
    300: '#80BFFF',
    400: '#4DA6FF',
    500: '#1A8CFF', // Primary blue
    600: '#1573E6',
    700: '#105ABD',
    800: '#0B4294',
    900: '#06226B',
  },

  // Secondary - Dark Gray (UI background, text)
  secondary: {
    50: '#F9F9FA',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280', // Secondary gray
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Accent - Orange (warnings, alerts, high priority)
  accent: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#F97316', // Accent orange
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A360A',
    900: '#7C2D12',
  },

  // Status Colors
  success: {
    light: '#D1FAE5',
    main: '#10B981', // Green
    dark: '#065F46',
  },

  warning: {
    light: '#FEF3C7',
    main: '#F59E0B', // Amber
    dark: '#92400E',
  },

  error: {
    light: '#FEE2E2',
    main: '#EF4444', // Red
    dark: '#7F1D1D',
  },

  info: {
    light: '#DBEAFE',
    main: '#3B82F6', // Blue
    dark: '#1E3A8A',
  },

  // Semantic Colors
  semantic: {
    background: '#FFFFFF',
    backgroundAlt: '#F9FAFB',
    surface: '#FFFFFF',
    surfaceAlt: '#F3F4F6',
    border: '#E5E7EB',
    borderStrong: '#D1D5DB',
    textPrimary: '#111827',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    textInverse: '#FFFFFF',
  },

  // Dark Mode
  dark: {
    background: '#111827',
    backgroundAlt: '#1F2937',
    surface: '#1F2937',
    surfaceAlt: '#374151',
    border: '#4B5563',
    borderStrong: '#6B7280',
    textPrimary: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textTertiary: '#9CA3AF',
    textInverse: '#111827',
  },

  // Special - Drone states
  drone: {
    connected: '#10B981', // Green - drone connected
    disconnected: '#6B7280', // Gray - drone offline
    armed: '#F97316', // Orange - drone armed/active
    error: '#EF4444', // Red - critical error
    battery: {
      high: '#10B981', // >70%
      medium: '#F59E0B', // 20-70%
      low: '#EF4444', // <20%
    },
  },
};

export type ColorKey = keyof typeof Colors;
export type ColorShade = keyof (typeof Colors)[ColorKey];
