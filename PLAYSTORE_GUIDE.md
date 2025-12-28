# 📱 Publishing to Google Play Store - Complete Guide

This guide will walk you through publishing your "Letter From God" app to the Google Play Store.

## Prerequisites

1. **Google Play Developer Account** ($25 one-time fee)
   - Sign up at: https://play.google.com/console/signup
   - Complete account verification

2. **App Assets Ready**
   - App icon (512x512px PNG)
   - Feature graphic (1024x500px PNG)
   - Screenshots (at least 2, up to 8)
   - Privacy Policy URL (required)

## Step 1: Build Your App for Production

### 1.1 Install EAS CLI (Expo Application Services)

```bash
npm install -g eas-cli
```

### 1.2 Login to Expo

```bash
eas login
```

### 1.3 Configure Your App

Update `app.json`:

```json
{
  "expo": {
    "name": "Letter From God",
    "slug": "letter-from-god-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#8B7355"
    },
    "android": {
      "package": "com.letterfromgod.app",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#8B7355"
      },
      "permissions": []
    },
    "ios": {
      "bundleIdentifier": "com.letterfromgod.app",
      "buildNumber": "1.0.0"
    }
  }
}
```

### 1.4 Configure EAS Build

Create `eas.json`:

```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "apk"
      }
    },
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### 1.5 Build Android APK/AAB

For testing (APK):
```bash
eas build --platform android --profile preview
```

For production (AAB - required for Play Store):
```bash
eas build --platform android --profile production
```

**Note:** AAB (Android App Bundle) is required for Play Store. APK is for testing only.

### 1.6 Download Your Build

- Builds take 10-20 minutes
- You'll get a download link when complete
- Download the `.aab` file for Play Store

## Step 2: Prepare Store Listing

### 2.1 App Information

**App Name:** Letter From God  
**Short Description:** (80 characters max)
```
Daily spiritual companion with Bible-based encouragement, affirmations, and gratitude journaling.
```

**Full Description:** (4000 characters max)
```
Letter From God is your daily spiritual companion designed to strengthen your faith journey through Scripture-based content.

FEATURES:
• Personalized Letters From God - Receive daily encouragement and guidance
• Gratitude Journal - Reflect on God's blessings with guided prompts
• Faith Commitments - Make and track faith-based promises
• Bible-Based Affirmations - Find strength in Scripture for every area of life
• Daily Verse - Start each day with an inspiring Bible verse
• Share & Save - Share meaningful content with loved ones

Whether you're seeking peace, hope, strength, or guidance, Letter From God provides a safe space for spiritual reflection and growth. All content is rooted in Scripture and designed to encourage, uplift, and strengthen your relationship with God.

Perfect for daily devotionals, quiet time, or moments when you need encouragement. Let God's Word speak to your heart every day.
```

### 2.2 Graphics Required

1. **App Icon:** 512x512px PNG (no transparency)
2. **Feature Graphic:** 1024x500px PNG
3. **Screenshots:** 
   - Phone: 16:9 or 9:16 aspect ratio
   - Minimum 2, maximum 8
   - Recommended: 1080x1920px or 1920x1080px

### 2.3 Privacy Policy

**Required!** You must have a privacy policy URL.

Options:
1. Create a simple page on your website
2. Use a free service like: https://www.privacypolicygenerator.info/
3. Host on GitHub Pages (free)

**Privacy Policy should include:**
- What data you collect (if any)
- How you use data
- Data storage (local device only)
- Third-party services (if any)
- User rights

**Example Privacy Policy Points:**
- "All data is stored locally on your device"
- "We do not collect personal information"
- "No data is transmitted to external servers"
- "App uses AsyncStorage for local data persistence"

## Step 3: Create App in Play Console

### 3.1 Create New App

1. Go to: https://play.google.com/console
2. Click "Create app"
3. Fill in:
   - **App name:** Letter From God
   - **Default language:** English
   - **App or game:** App
   - **Free or paid:** Choose "Paid" if you want to charge for the app
   - **Declarations:** Check all applicable boxes

**Note:** You can start as "Free" and change to "Paid" later, or set it as "Paid" from the start. For paid apps, you'll need to set up a merchant account.

### 3.2 Complete Store Listing

1. **Main store listing:**
   - Upload app icon
   - Upload feature graphic
   - Add screenshots
   - Write short & full description
   - Add privacy policy URL
   - Select app category: "Lifestyle" or "Books & Reference"

2. **Content rating:**
   - Complete questionnaire
   - Get rating (usually "Everyone")

3. **Target audience:**
   - Select age groups
   - Answer content questions

## Step 4: Upload Your App

### 4.1 Production Track

1. Go to "Production" in left menu
2. Click "Create new release"
3. Upload your `.aab` file
4. Add release notes:
   ```
   Initial release of Letter From God
   - Daily spiritual companion
   - Bible-based content
   - Gratitude journaling
   - Faith commitments
   - Affirmations
   ```

### 4.2 Review Information

Fill out:
- **Contact details:** Your email
- **Data safety:** Answer questions about data collection
- **App access:** Declare any restricted content

## Step 5: Submit for Review

1. Review all sections (green checkmarks)
2. Click "Submit for review"
3. Review typically takes 1-3 days
4. You'll receive email notifications

## Step 6: After Approval

- App goes live automatically (or set a release date)
- Monitor reviews and ratings
- Update app as needed

## Important Notes

### Version Updates

When updating:
1. Increment `version` in `app.json` (e.g., "1.0.1")
2. Increment `versionCode` in `app.json` (e.g., 2)
3. Build new AAB: `eas build --platform android --profile production`
4. Upload to Play Console
5. Add release notes

### Testing Before Publishing

1. Build preview APK: `eas build --platform android --profile preview`
2. Install on your device
3. Test all features thoroughly
4. Check for crashes or errors

### Common Issues

1. **Missing Privacy Policy:** Required for all apps
2. **Incorrect Package Name:** Must match `app.json`
3. **Version Code:** Must increment with each release
4. **Permissions:** Only request what you need

## Pricing Options

### Free App
- No additional setup needed
- Users can download for free
- You can monetize with ads or in-app purchases later

### Paid App
- Set price during app creation (e.g., $0.99, $2.99, $4.99)
- Requires Google Play merchant account setup
- Google takes 15-30% commission (15% for first $1M revenue, 30% after)
- Payment processing handled by Google

### In-App Purchases (Recommended)
- Start as free app
- Add premium features via in-app purchases
- More flexible pricing strategy
- Can offer subscriptions or one-time purchases

## Cost Breakdown

- **Google Play Developer Account:** $25 (one-time)
- **EAS Build (Free tier):** 30 builds/month free
- **Merchant Account:** Free (if offering paid apps or in-app purchases)
- **Total:** $25 one-time fee

## Alternative: Manual Build (Advanced)

If you prefer not to use EAS:

1. Install Android Studio
2. Run: `npx expo prebuild`
3. Open in Android Studio
4. Build → Generate Signed Bundle/APK
5. Follow Android Studio build process

**Note:** EAS Build is recommended for easier setup.

## Support

- **Expo Docs:** https://docs.expo.dev/
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Play Console Help:** https://support.google.com/googleplay/android-developer

---

**Good luck with your app launch! 🚀**

