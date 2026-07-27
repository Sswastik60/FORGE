# Forge - Fitness App

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npx expo start

# 3. Scan QR code with Expo Go app
```

## Troubleshooting "Failed to download remote update"

### Solution 1: Use Tunnel Mode (Most Reliable)
```bash
npx expo start --tunnel
```
This creates a public URL that works across any network.

### Solution 2: Same Wi-Fi Network
- Ensure your phone and computer are on the **same Wi-Fi network**
- Disable VPN on both devices
- Check firewall settings (allow port 8081)

### Solution 3: Use Local IP
```bash
# Find your local IP
# macOS: ifconfig | grep "inet "
# Windows: ipconfig
# Then start with:
EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0 npx expo start --lan
```

### Solution 4: Clear Everything
```bash
npx expo start --clear
```

### Solution 5: Check Expo Go Version
- Make sure Expo Go is updated to the latest version
- The app requires Expo SDK 52

## Project Structure

```
src/
  app/           # Expo Router screens
  components/    # Reusable UI components
  constants/     # App constants (exercises, routes, etc.)
  stores/        # Zustand state management
  theme/         # Design system (colors, typography, spacing)
  utils/         # Utility functions
```

## Features

- Dark mode premium UI
- Exercise library (20 exercises)
- Workout builder & tracker
- Set/rep/weight logging
- Rest timer
- Workout history
- Nutrition tracking UI
- Offline support
