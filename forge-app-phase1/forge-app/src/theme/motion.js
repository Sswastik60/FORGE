// Motion tokens (Design Bible §9). Use with react-native-reanimated's
// withTiming/Easing helpers rather than raw numbers, so every animation in
// the app pulls from this shared vocabulary.

export const motion = {
  duration: {
    fast: 150, // micro-interactions: button press, checkbox, chip select
    base: 250, // element transitions, skeleton shimmer cycle, card expand
    slow: 400, // screen transitions, bottom sheet present/dismiss
  },
  // Easing curve names map to react-native-reanimated's Easing helpers at
  // the call site, e.g. Easing.out(Easing.ease) for 'easeOut'.
  easing: {
    easeOut: 'easeOut',
    easeInOut: 'easeInOut',
  },
};
