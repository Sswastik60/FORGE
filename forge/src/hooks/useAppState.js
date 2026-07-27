import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

/**
 * useAppState Hook
 * 
 * Detects when app goes to background/foreground.
 * Critical for rest timer accuracy when user switches apps.
 * 
 * Returns:
 * - appState: 'active' | 'inactive' | 'background'
 * - isActive: boolean
 * - timestamp: last state change timestamp
 */
export const useAppState = () => {
  const [appState, setAppState] = useState(AppState.currentState);
  const [timestamp, setTimestamp] = useState(Date.now());
  const appStateRef = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      appStateRef.current = nextAppState;
      setAppState(nextAppState);
      setTimestamp(Date.now());
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return {
    appState,
    isActive: appState === 'active',
    isBackground: appState === 'background',
    timestamp,
  };
};
