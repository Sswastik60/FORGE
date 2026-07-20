// Semantic token map — light mode (Design Bible §2.2).
// A full parallel theme, not a stripped-down variant of dark mode.

import { colorPrimitives } from './primitives';

export const semanticLight = {
  background: {
    primary: colorPrimitives.graphite50,
    surface: colorPrimitives.white,
    elevated: colorPrimitives.white,
  },
  text: {
    primary: colorPrimitives.graphite950,
    secondary: colorPrimitives.graphite500,
    onEmber: colorPrimitives.white,
  },
  border: {
    default: colorPrimitives.graphite200,
  },
  action: {
    primary: colorPrimitives.ember500,
    primaryPressed: colorPrimitives.ember600,
  },
  feedback: {
    success: colorPrimitives.success500,
    warning: colorPrimitives.warning500,
    error: colorPrimitives.error500,
  },
  // Design Bible §6 — light mode uses traditional soft shadows for elevation.
  elevationStyle: 'shadow',
};
