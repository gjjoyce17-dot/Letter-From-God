# 📱 APK vs AAB - Complete Guide

## Quick Answer

**For Google Play Store:** You need **AAB** (Android App Bundle)  
**For Testing/Direct Install:** You can use **APK**

## Detailed Comparison

| Feature | APK | AAB |
|---------|-----|-----|
| **Play Store** | ❌ Not accepted | ✅ Required |
| **Direct Install** | ✅ Yes | ❌ No |
| **File Size** | Larger | Smaller |
| **Device Optimization** | All architectures included | Google optimizes per device |
| **Use Case** | Testing, direct distribution | Play Store only |
| **Build Command** | `--profile preview` | `--profile production` |

## Your Current Setup

Your `eas.json` is configured correctly:

```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "aab"  // ✅ Correct for Play Store
      }
    },
    "preview": {
      "android": {
        "buildType": "apk"  // ✅ Perfect for testing
      }
    }
  }
}
```

## When to Build What

### Build APK When:
- ✅ Testing on your device
- ✅ Sharing with friends/family
- ✅ Beta testing with testers
- ✅ Distributing outside Play Store
- ✅ Internal testing track

### Build AAB When:
- ✅ Submitting to Google Play Store
- ✅ Production release
- ✅ Public distribution via Play Store

## Build Commands

### Build APK (Testing)
```bash
eas build --platform android --profile preview
```
**Result:** `app-preview.apk` (can install directly)

### Build AAB (Play Store)
```bash
eas build --platform android --profile production
```
**Result:** `app-production.aab` (for Play Store upload)

## Installation

### APK Installation
1. Download APK file
2. Enable "Install from Unknown Sources" on Android
3. Tap APK file → Install
4. Done!

### AAB Installation
- ❌ Cannot install directly
- ✅ Must upload to Play Store
- ✅ Google converts to APK for each device
- ✅ Users download optimized APK from Play Store

## File Sizes

**APK Example:**
- Includes: arm64, armv7, x86, x86_64
- Size: ~25-50 MB (all architectures)

**AAB Example:**
- Base + split APKs
- Size: ~15-30 MB (Google optimizes)
- User downloads: ~10-20 MB (only their architecture)

## Recommendation

1. **First:** Build APK for testing
   ```bash
   eas build --platform android --profile preview
   ```
   Test thoroughly on your device

2. **Then:** Build AAB for Play Store
   ```bash
   eas build --platform android --profile production
   ```
   Upload to Play Console

## FAQ

**Q: Can I use APK for Play Store?**  
A: No, Play Store requires AAB since August 2021.

**Q: Can I test AAB before uploading?**  
A: No, but you can test the APK from preview build - it's the same code.

**Q: Which should I build first?**  
A: Build APK first to test, then build AAB for Play Store.

**Q: Can I build both?**  
A: Yes! Build APK for testing, AAB for Play Store.

## Summary

- **APK** = For testing and direct installation
- **AAB** = For Google Play Store (required)
- Your setup is correct - use `preview` for APK, `production` for AAB

