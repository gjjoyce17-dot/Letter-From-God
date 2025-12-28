# Expo SDK 54 Upgrade Guide

## ⚠️ Important: Node.js Version Requirement

**Expo SDK 54 requires Node.js version 20 or higher.**

You're currently running Node.js v16.17.0, which is incompatible with SDK 54.

## Steps to Upgrade

### 1. Upgrade Node.js

You need to upgrade Node.js to version 20 or higher:

**Option A: Using nvm (Node Version Manager) - Recommended**
```bash
# Install nvm if you don't have it
# Windows: Download from https://github.com/coreybutler/nvm-windows/releases

# Install Node.js 20
nvm install 20
nvm use 20

# Verify
node --version  # Should show v20.x.x or higher
```

**Option B: Direct Download**
- Visit https://nodejs.org/
- Download and install Node.js LTS (version 20 or higher)
- Restart your terminal/command prompt

### 2. After Upgrading Node.js

Once you have Node.js 20+, run:

```bash
# Clean install dependencies
rm -rf node_modules package-lock.json
npm install

# Fix any remaining dependency issues
npx expo install --fix
```

### 3. Verify the Upgrade

```bash
# Check Expo version
npx expo --version

# Start the app
npm start
```

## Alternative: Stay on SDK 49

If you prefer to keep Node.js 16, you can stay on SDK 49, but you'll need to:

1. **Downgrade Expo Go** (Android only - iOS doesn't support this)
   - Visit https://expo.dev/go
   - Download Expo Go version compatible with SDK 49

2. **Or use Expo Dev Client** instead of Expo Go
   - Build a custom development client that matches your SDK version

## Current Package Versions (SDK 54)

The package.json has been updated with SDK 54 compatible versions:
- `expo`: ~54.0.0
- `react-native`: 0.76.5
- `react`: 18.3.1
- `expo-clipboard`: ~8.0.0
- `expo-sharing`: ~14.0.0
- `@react-native-async-storage/async-storage`: ^2.1.0

## Troubleshooting

If you encounter issues after upgrading:

1. **Clear cache:**
   ```bash
   npm start -- --reset-cache
   ```

2. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Check for compatibility issues:**
   ```bash
   npx expo-doctor
   ```

## Need Help?

- Expo SDK Upgrade Guide: https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/
- Node.js Downloads: https://nodejs.org/

