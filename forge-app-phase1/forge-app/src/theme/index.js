import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { semanticDark } from './semantic.dark';
import { semanticLight } from './semantic.light';
import { typography } from './typography';
import { spacing } from './spacing';
import { radii } from './radii';
import { getElevationStyle } from './elevation';
import { motion } from './motion';
import { useThemeStore } from '@/stores/themeStore';

const ThemeContext = createContext(null);

/**
 * Wraps the app once, at the root. Resolves the active theme (dark/light)
 * from themeStore.mode — 'system' defers to the OS color scheme — and
 * exposes the full token set (colors + typography + spacing + radii +
 * elevation + motion) via useTheme().
 */
export function ThemeProvider({ children }) {
  const mode = useThemeStore((state) => state.mode);
  const systemScheme = useColorScheme();

  const resolvedScheme = mode === 'system' ? (systemScheme ?? 'dark') : mode;
  const colors = resolvedScheme === 'light' ? semanticLight : semanticDark;

  const value = useMemo(
    () => ({
      scheme: resolvedScheme,
      colors,
      typography,
      spacing,
      radii,
      motion,
      elevation: (level) => getElevationStyle(level, colors),
    }),
    [resolvedScheme, colors]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
