/**
 * Forge Design System — Colors
 * 
 * A premium dark-first color system inspired by high-end fitness apps.
 * All colors are semantic and named by purpose, not by hue.
 * 
 * Philosophy:
 * - Dark backgrounds reduce eye strain during gym use
 * - High contrast ensures readability in bright/dim environments
 * - Accent colors guide action and highlight achievements
 * - Neutral grays provide hierarchy without visual noise
 */

export const colors = {
  // === Backgrounds ===
  background: {
    primary: '#0A0A0F',      // Deepest background — app canvas
    secondary: '#12121A',    // Cards, sheets, elevated surfaces
    tertiary: '#1A1A24',     // Inputs, subtle containers
    elevated: '#22222E',     // Hover states, active selections
    overlay: 'rgba(0,0,0,0.7)', // Modals, bottom sheets backdrop
  },

  // === Text ===
  text: {
    primary: '#FFFFFF',      // Headings, primary content
    secondary: '#B8B8C8',    // Body text, descriptions
    tertiary: '#7A7A8C',     // Metadata, placeholders, disabled
    quaternary: '#4A4A5C',   // Subtle borders, dividers
    inverse: '#0A0A0F',      // Text on light/accent backgrounds
  },

  // === Brand / Accent ===
  brand: {
    primary: '#FF6B35',      // Forge orange — energy, action, CTA
    secondary: '#FF8F5C',    // Lighter orange — hover, highlights
    muted: 'rgba(255,107,53,0.15)', // Tinted backgrounds
  },

  // === Semantic Status ===
  status: {
    success: '#34D399',      // Completed, achieved, positive
    successMuted: 'rgba(52,211,153,0.15)',
    warning: '#FBBF24',      // Caution, pending
    warningMuted: 'rgba(251,191,36,0.15)',
    error: '#EF4444',        // Errors, deletions, failures
    errorMuted: 'rgba(239,68,68,0.15)',
    info: '#60A5FA',         // Information, tips
    infoMuted: 'rgba(96,165,250,0.15)',
  },

  // === Data Visualization ===
  chart: {
    1: '#FF6B35',  // Primary metric
    2: '#EF4444',  // Secondary / negative
    3: '#34D399',  // Positive / growth
    4: '#A78BFA',  // Tertiary
    5: '#6B7280',  // Baseline / reference
  },

  // === Borders & Dividers ===
  border: {
    default: '#2A2A3A',
    subtle: '#1E1E2A',
    active: '#FF6B35',
    error: '#EF4444',
  },

  // === Gradients (defined as arrays for LinearGradient) ===
  gradient: {
    brand: ['#FF6B35', '#FF8F5C'],
    dark: ['#12121A', '#0A0A0F'],
    success: ['#34D399', '#10B981'],
    overlay: ['rgba(10,10,15,0)', 'rgba(10,10,15,0.9)'],
  },
};

/**
 * Helper to get color with opacity
 * @param {string} hex - Hex color
 * @param {number} alpha - 0-1 opacity
 */
export const withAlpha = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};
