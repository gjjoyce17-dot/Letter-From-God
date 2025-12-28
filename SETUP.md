# Setup Instructions

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed globally or via npx)

## Initial Setup

1. **Install Expo CLI globally** (optional, you can use npx):
```bash
npm install -g expo-cli
```

2. **Install project dependencies**:
```bash
cd letter-from-god-app
npm install
```

## Running the App

### Development Mode
```bash
npm start
```

This will:
- Start the Expo development server
- Show a QR code in the terminal
- Open Expo DevTools in your browser

### Run on Device/Emulator

**iOS Simulator** (Mac only):
```bash
npm run ios
```

**Android Emulator**:
```bash
npm run android
```

**Web Browser**:
```bash
npm run web
```

### Using Expo Go App

1. Install **Expo Go** on your iOS or Android device
2. Scan the QR code from the terminal
3. The app will load on your device

## Assets Required

You'll need to add the following assets to the `assets/` folder:

- `icon.png` - App icon (1024x1024px recommended)
- `splash.png` - Splash screen image
- `adaptive-icon.png` - Android adaptive icon (foreground)
- `favicon.png` - Web favicon

### Creating Placeholder Assets

If you don't have assets yet, you can create simple placeholders:

1. Create an `assets/` folder in the root directory
2. Use any image editor to create:
   - A simple icon with "LFG" or a cross symbol
   - A splash screen with the app name
   - Matching adaptive icon and favicon

The app will work without these assets, but they're required for production builds.

## Project Structure

```
letter-from-god-app/
├── App.js                    # Main entry point
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── babel.config.js           # Babel configuration
├── assets/                   # Images and icons (create this)
│   ├── icon.png
│   ├── splash.png
│   ├── adaptive-icon.png
│   └── favicon.png
├── src/
│   ├── screens/              # All screen components
│   └── services/             # Business logic and data
└── README.md
```

## Troubleshooting

### Metro Bundler Issues
If you encounter bundler errors:
```bash
npm start -- --reset-cache
```

### Node Modules Issues
If dependencies are corrupted:
```bash
rm -rf node_modules
npm install
```

### Expo CLI Not Found
Use npx instead:
```bash
npx expo start
```

## Next Steps

1. Add your app assets to the `assets/` folder
2. Customize colors and branding in `App.js` and screen components
3. Test on physical devices
4. Prepare for App Store/Play Store submission

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Or use EAS Build (recommended):
```bash
npm install -g eas-cli
eas build --platform ios
eas build --platform android
```

