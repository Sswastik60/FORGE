// Semantic token map — dark mode (Design Bible §2.2).
// Dark mode is Forge's default theme. Components should only ever
// reference these semantic names, never a primitive color directly.

import { colorPrimitives } from './primitives';

export const semanticDark = {
  background: {
    primary: colorPrimitives.graphite950,
    surface: colorPrimitives.graphite900,
    elevated: colorPrimitives.graphite800,
  },
  text: {
    primary: colorPrimitives.white,
    secondary: colorPrimitives.graphite500,
    onEmber: colorPrimitives.white,
  },
  border: {
    default: colorPrimitives.graphite700,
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
  // Design Bible §6 — dark mode uses layered surfaces + borders instead of
  // shadows, since drop shadows barely register against near-black backgrounds.
  elevationStyle: 'layered',
};
