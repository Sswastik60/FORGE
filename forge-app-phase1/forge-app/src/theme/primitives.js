// Raw token values from the Forge Design Bible (§2.1).
// These are never referenced directly by components — only semantic.*.js
// and the other theme files below should import from here.

export const colorPrimitives = {
  ember50: '#FFF1E9',
  ember300: '#FF8A4C',
  ember500: '#FF5A1F',
  ember600: '#E8480F',
  ember700: '#C23A0A',

  steel400: '#7C8B9C',
  steel600: '#4C5A6B',

  success500: '#2FB673',
  warning500: '#F0A93C',
  error500: '#F0453C',

  graphite950: '#0B0C0E',
  graphite900: '#121316',
  graphite800: '#1B1D21',
  graphite700: '#2A2D33',
  graphite500: '#6B7078',
  graphite200: '#D8DADD',
  graphite100: '#EEEFF1',
  graphite50: '#F8F8F9',

  white: '#FFFFFF',
  black: '#000000',
};

// Design Bible §7.4 — set-type tag colors, theme-independent by design
// (used at 15% opacity as a tinted background, full opacity for text/border).
export const setTypeColors = {
  warmUp: colorPrimitives.steel400,
  working: null, // resolved to text.primary at the semantic layer — no tint
  failure: colorPrimitives.error500,
  dropSet: colorPrimitives.ember500,
};
