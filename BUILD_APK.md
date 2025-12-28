# 📦 Building APK Files

## APK vs AAB - What's the Difference?

### APK (Android Package)
- **Use For:** Direct installation, testing, distribution outside Play Store
- **Size:** Larger (includes all device architectures)
- **Installation:** Can install directly on device
- **Play Store:** ❌ NOT accepted for production releases

### AAB (Android App Bundle)
- **Use For:** Google Play Store submission
- **Size:** Smaller (Google optimizes for each device)
- **Installation:** Only through Play Store
- **Play Store:** ✅ REQUIRED for production

## When to Use APK

1. **Testing** - Install on your device to test
2. **Direct Distribution** - Share with friends/family
3. **Beta Testing** - Internal testing track
4. **Non-Play Store** - Alternative app stores

## Building APK with EAS

### Option 1: Preview Profile (Recommended for Testing)

```bash
# Build APK for testing
eas build --platform android --profile preview
```

This creates an APK you can install directly on your device.

### Option 2: Production APK (Not Recommended)

You can modify `eas.json` to build APK instead of AAB:

```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "apk"  // Change from "aab" to "apk"
      }
    }
  }
}
```

**⚠️ Warning:** Play Store requires AAB, not APK. Only use this if you're NOT publishing to Play Store.

## Installing APK on Device

### Method 1: Direct Download
1. Download APK from EAS build link
2. Transfer to Android device
3. Enable "Install from Unknown Sources" in settings
4. Tap APK file to install

### Method 2: Using ADB
```bash
# Connect device via USB
adb install app.apk
```

### Method 3: Email/Cloud
1. Upload APK to Google Drive/Dropbox
2. Open link on Android device
3. Download and install

## Quick APK Build Commands

```bash
# 1. Install EAS CLI (if not already)
npm install -g eas-cli

# 2. Login
eas login

# 3. Build APK for testing
eas build --platform android --profile preview

# 4. Wait for build (15-30 minutes)
# 5. Download APK from link provided
# 6. Install on device
```

## Local APK Build (Advanced)

If you want to build APK locally without EAS:

```bash
# 1. Prebuild native code
npx expo prebuild

# 2. Build APK with Gradle
cd android
./gradlew assembleRelease

# APK will be in: android/app/build/outputs/apk/release/app-release.apk
```

**Note:** Requires Android Studio and Android SDK installed.

## Testing APK Before Play Store

1. **Build APK:**
   ```bash
   eas build --platform android --profile preview
   ```

2. **Install on Device:**
   - Download APK
   - Install and test thoroughly

3. **If Everything Works:**
   - Build AAB for Play Store:
   ```bash
   eas build --platform android --profile production
   ```

## Current EAS Configuration

Your `eas.json` is already set up correctly:
- **Preview:** Builds APK (for testing)
- **Production:** Builds AAB (for Play Store)

## Summary

- **For Testing:** Use `preview` profile → APK
- **For Play Store:** Use `production` profile → AAB
- **APK is fine for:** Testing, direct distribution, beta testing
- **AAB is required for:** Google Play Store production release

