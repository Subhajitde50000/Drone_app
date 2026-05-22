/**
 * AeroCommand Spacing & Layout System
 * 8px base unit for consistent spacing throughout the app
 */

export const Spacing = {
  base: 8,

  // Padding and margins
  xs: 4,     // 0.5x
  sm: 8,     // 1x
  md: 16,    // 2x
  lg: 24,    // 3x
  xl: 32,    // 4x
  '2xl': 40, // 5x
  '3xl': 48, // 6x
  '4xl': 56, // 7x
  '5xl': 64, // 8x

  // Common patterns
  screenPadding: 16,
  sectionGap: 24,
  elementGap: 12,
  tinyGap: 4,

  // Border radius
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },

  // Shadows (for elevation)
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 3,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};

export type ShadowVariant = keyof typeof Spacing.shadows;
