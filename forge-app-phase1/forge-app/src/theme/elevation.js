// Elevation (Design Bible §6). Dark mode uses layered surfaces + a subtle
// border since drop shadows are visually ineffective against near-black
// backgrounds; light mode uses traditional soft shadows.
//
// Usage: getElevationStyle('card', semanticTokens) returns a style object
// ready to spread onto a View, resolved for whichever theme is active.

const shadowStyles = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2, // Android
  },
  raised: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  sheet: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

const layeredStyles = {
  card: { borderWidth: 1 },
  raised: { borderWidth: 1 },
  sheet: { borderWidth: 1, borderBottomWidth: 0 },
};

/**
 * @param {'card' | 'raised' | 'sheet'} level
 * @param {object} semanticTokens - the active theme's semantic token map
 * @returns {object} style object — spread onto the elevated View
 */
export function getElevationStyle(level, semanticTokens) {
  if (semanticTokens.elevationStyle === 'shadow') {
    return {
      backgroundColor: semanticTokens.background.elevated,
      ...shadowStyles[level],
    };
  }
  return {
    backgroundColor: semanticTokens.background.elevated,
    borderColor: semanticTokens.border.default,
    ...layeredStyles[level],
  };
}
