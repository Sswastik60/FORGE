/**
 * Forge Design System — Typography
 * 
 * Scale based on 16px base (t2) with a 1.125 ratio.
 * All sizes use the system font stack for native rendering.
 * 
 * Weights: 400 (regular), 500 (medium), 700 (bold)
 * Letter spacing: 0 or slightly positive for readability
 */

export const typography = {
  // === Display ===
  display: {
    xl: { fontSize: 48, lineHeight: 52, fontWeight: '700', letterSpacing: -0.5 },
    lg: { fontSize: 40, lineHeight: 44, fontWeight: '700', letterSpacing: -0.5 },
    md: { fontSize: 32, lineHeight: 36, fontWeight: '700', letterSpacing: -0.3 },
    sm: { fontSize: 28, lineHeight: 32, fontWeight: '700', letterSpacing: -0.2 },
  },

  // === Headings ===
  heading: {
    xl: { fontSize: 24, lineHeight: 30, fontWeight: '700', letterSpacing: -0.2 },
    lg: { fontSize: 20, lineHeight: 26, fontWeight: '700', letterSpacing: -0.1 },
    md: { fontSize: 18, lineHeight: 24, fontWeight: '600', letterSpacing: 0 },
    sm: { fontSize: 16, lineHeight: 22, fontWeight: '600', letterSpacing: 0 },
    xs: { fontSize: 14, lineHeight: 20, fontWeight: '600', letterSpacing: 0 },
  },

  // === Body ===
  body: {
    lg: { fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: 0 },
    md: { fontSize: 14, lineHeight: 20, fontWeight: '400', letterSpacing: 0 },
    sm: { fontSize: 13, lineHeight: 18, fontWeight: '400', letterSpacing: 0 },
    xs: { fontSize: 12, lineHeight: 16, fontWeight: '400', letterSpacing: 0.2 },
  },

  // === Labels / Captions ===
  label: {
    lg: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0.3 },
    md: { fontSize: 12, lineHeight: 16, fontWeight: '500', letterSpacing: 0.4 },
    sm: { fontSize: 11, lineHeight: 14, fontWeight: '500', letterSpacing: 0.5 },
  },

  // === Special ===
  numeric: {
    xl: { fontSize: 48, lineHeight: 52, fontWeight: '700', letterSpacing: -1 },
    lg: { fontSize: 36, lineHeight: 40, fontWeight: '700', letterSpacing: -0.8 },
    md: { fontSize: 28, lineHeight: 32, fontWeight: '700', letterSpacing: -0.5 },
    sm: { fontSize: 20, lineHeight: 24, fontWeight: '600', letterSpacing: -0.3 },
    xs: { fontSize: 16, lineHeight: 20, fontWeight: '600', letterSpacing: -0.2 },
  },
};

/**
 * Font family — uses system fonts for native feel
 * iOS: SF Pro, Android: Roboto
 */
export const fontFamily = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  mono: 'Courier',
};
