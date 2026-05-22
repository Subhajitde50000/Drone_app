/**
 * AeroCommand Typography System
 * Clear, hierarchical font system for mission-critical applications
 */

export const Typography = {
  // Font families
  fonts: {
    primary: 'System', // Default system font (most readable)
    mono: 'Courier New', // For telemetry values and coordinates
  },

  // Font sizes (in points for React Native)
  sizes: {
    xs: 11,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 28,
    '5xl': 32,
    '6xl': 36,
  },

  // Font weights
  weights: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Predefined text styles
  variants: {
    // Headings
    h1: {
      size: 36,
      weight: '700',
      lineHeight: 1.2,
    },
    h2: {
      size: 28,
      weight: '700',
      lineHeight: 1.3,
    },
    h3: {
      size: 24,
      weight: '600',
      lineHeight: 1.3,
    },
    h4: {
      size: 20,
      weight: '600',
      lineHeight: 1.4,
    },

    // Body text
    bodyLarge: {
      size: 16,
      weight: '400',
      lineHeight: 1.5,
    },
    body: {
      size: 14,
      weight: '400',
      lineHeight: 1.5,
    },
    bodySmall: {
      size: 12,
      weight: '400',
      lineHeight: 1.5,
    },

    // Labels and captions
    label: {
      size: 14,
      weight: '500',
      lineHeight: 1.4,
    },
    labelSmall: {
      size: 12,
      weight: '500',
      lineHeight: 1.4,
    },
    caption: {
      size: 12,
      weight: '400',
      lineHeight: 1.4,
    },

    // Monospace (for telemetry, coordinates)
    mono: {
      size: 12,
      weight: '400',
      lineHeight: 1.5,
      fontFamily: 'monospace',
    },
    monoBold: {
      size: 12,
      weight: '600',
      lineHeight: 1.5,
      fontFamily: 'monospace',
    },

    // Button text
    button: {
      size: 14,
      weight: '600',
      lineHeight: 1.4,
    },
  },
};

export type TypographyVariant = keyof typeof Typography.variants;
