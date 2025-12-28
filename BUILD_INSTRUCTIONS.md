# 🚀 Build Instructions for Google Play Store

## Quick Start

### 1. Install EAS CLI
```bash
npm install -g eas-cli
```

### 2. Login to Expo Account
```bash
eas login
```
If you don't have an account, create one at https://expo.dev

### 3. Configure EAS (First Time Only)
```bash
eas build:configure
```
This will update your `eas.json` if needed.

### 4. Build Production AAB (Android App Bundle)
```bash
eas build --platform android --profile production
```

**This will:**
- Build your app in the cloud
- Create an AAB file (required for Play Store)
- Take 15-30 minutes
- Provide a download link when complete

### 5. Download the AAB File
- Check your email or Expo dashboard
- Download the `.aab` file
- Save it for Play Store upload

## Build Profiles Explained

### Production Profile
- **Build Type:** AAB (Android App Bundle)
- **Use For:** Play Store submission
- **Command:** `eas build --platform android --profile production`

### Preview Profile
- **Build Type:** APK
- **Use For:** Testing on devices
- **Command:** `eas build --platform android --profile preview`

## Troubleshooting

### Build Fails
1. Check `app.json` for errors
2. Ensure all dependencies are in `package.json`
3. Check Expo SDK version compatibility
4. Review build logs in Expo dashboard

### Need to Update Version
1. Update `version` in `app.json` (e.g., "1.0.1")
2. Increment `versionCode` in `app.json` (e.g., 2)
3. Rebuild: `eas build --platform android --profile production`

### Testing Before Submission
1. Build preview APK: `eas build --platform android --profile preview`
2. Install on device: `adb install app.apk`
3. Test all features thoroughly
4. Then build production AAB

## Next Steps After Build

1. ✅ Download AAB file
2. ✅ Test on device (if possible)
3. ✅ Prepare store listing assets
4. ✅ Write app description
5. ✅ Create privacy policy
6. ✅ Upload to Play Console

## Cost

- **EAS Build:** Free tier includes builds
- **Google Play:** $25 one-time developer fee
- **Total:** $25 (one-time)

