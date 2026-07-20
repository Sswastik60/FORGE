// Type scale (Design Bible §3). Single typeface — Manrope — loaded via
// @expo-google-fonts/manrope and registered in app/_layout.js.
//
// `numeric` is mandatory anywhere a number changes live (set logging, rest
// timer) — tabular figures prevent digits from shifting width mid-update.

export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
};

export const typography = {
  display: { fontSize: 34, lineHeight: 40, fontFamily: fontFamily.extraBold },
  h1: { fontSize: 28, lineHeight: 34, fontFamily: fontFamily.bold },
  h2: { fontSize: 22, lineHeight: 28, fontFamily: fontFamily.bold },
  h3: { fontSize: 18, lineHeight: 24, fontFamily: fontFamily.semiBold },
  bodyLg: { fontSize: 16, lineHeight: 24, fontFamily: fontFamily.regular },
  bodyMd: { fontSize: 14, lineHeight: 20, fontFamily: fontFamily.regular },
  bodySm: { fontSize: 13, lineHeight: 18, fontFamily: fontFamily.medium },
  caption: { fontSize: 12, lineHeight: 16, fontFamily: fontFamily.regular },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontFamily: fontFamily.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Applied on top of a sized variant above, e.g. { ...typography.h1, ...typography.numeric }
  numeric: {
    fontFamily: fontFamily.bold,
    fontVariant: ['tabular-nums'],
  },
};
