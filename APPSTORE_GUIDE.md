# 📱 Publishing to Apple App Store - Complete Guide

This guide will walk you through publishing your "Letter From God" app to the Apple App Store.

## Prerequisites

1. **Apple Developer Account** ($99/year)
   - Sign up at: https://developer.apple.com/programs/
   - Complete enrollment and verification

2. **App Assets Ready**
   - App icon (1024x1024px PNG, no transparency)
   - Screenshots for all required device sizes
   - Privacy Policy URL (required)
   - App Store description and metadata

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

Update `app.json` with iOS-specific settings:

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
    "ios": {
      "bundleIdentifier": "com.letterfromgod.app",
      "buildNumber": "1",
      "supportsTablet": true,
      "infoPlist": {
        "NSUserTrackingUsageDescription": "This app does not track users.",
        "ITSAppUsesNonExemptEncryption": false
      }
    }
  }
}
```

### 1.4 Configure EAS Build

Create or update `eas.json`:

```json
{
  "build": {
    "production": {
      "ios": {
        "simulator": false
      }
    },
    "preview": {
      "ios": {
        "simulator": true
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-email@example.com",
        "ascAppId": "your-app-store-connect-app-id",
        "appleTeamId": "your-team-id"
      }
    }
  }
}
```

### 1.5 Build iOS App

For testing (simulator):
```bash
eas build --platform ios --profile preview
```

For production (App Store):
```bash
eas build --platform ios --profile production
```

**Note:** First build will ask you to:
- Create credentials (or use existing)
- Set up Apple Developer account
- Configure certificates and provisioning profiles

### 1.6 Download Your Build

- Builds take 15-30 minutes
- You'll get a download link when complete
- Download the `.ipa` file for App Store submission

## Step 2: Prepare App Store Listing

### 2.1 App Information

**App Name:** Letter From God  
**Subtitle:** (30 characters max)
```
Daily spiritual companion
```

**Description:** (4000 characters max)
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

**Keywords:** (100 characters max)
```
bible, devotion, prayer, faith, christian, spiritual, journal, affirmations, scripture, daily verse
```

**Support URL:** Your website or support email  
**Marketing URL:** (Optional) Your website

### 2.2 Graphics Required

1. **App Icon:** 1024x1024px PNG (no transparency, no rounded corners)
2. **Screenshots:** Required for all device sizes you support
   - iPhone 6.7" (iPhone 14 Pro Max): 1290x2796px
   - iPhone 6.5" (iPhone 11 Pro Max): 1242x2688px
   - iPhone 5.5" (iPhone 8 Plus): 1242x2208px
   - iPad Pro 12.9": 2048x2732px
   - Minimum 1 screenshot, maximum 10 per device size

3. **App Preview Video:** (Optional but recommended)
   - 15-30 seconds
   - Show key features

### 2.3 Privacy Policy

**Required!** You must have a privacy policy URL.

**Privacy Policy should include:**
- What data you collect (if any)
- How you use data
- Data storage (local device only)
- Third-party services (if any)
- User rights
- Contact information

**Example Privacy Policy Points:**
- "All data is stored locally on your device using AsyncStorage"
- "We do not collect, transmit, or share personal information"
- "No data is sent to external servers"
- "App does not use analytics or tracking"
- "All content is generated locally on your device"

## Step 3: Create App in App Store Connect

### 3.1 Access App Store Connect

1. Go to: https://appstoreconnect.apple.com
2. Sign in with your Apple Developer account
3. Click "My Apps" → "+" → "New App"

### 3.2 Fill App Information

1. **Platform:** iOS
2. **Name:** Letter From God
3. **Primary Language:** English
4. **Bundle ID:** Select your bundle identifier (com.letterfromgod.app)
5. **SKU:** A unique identifier (e.g., "letter-from-god-001")
6. **User Access:** Full Access

### 3.3 Complete App Information

1. **App Information:**
   - Category: Lifestyle or Books
   - Content Rights: You have rights to use all content
   - Age Rating: Complete questionnaire (usually 4+)

2. **Pricing and Availability:**
   - **Price:** Choose from pricing tiers:
     - Free
     - Paid: $0.99, $1.99, $2.99, $4.99, $9.99, etc.
     - You can change pricing anytime
   - **Availability:** All countries (or select specific)
   - **Note:** For paid apps, you'll need to complete tax and banking information

3. **App Privacy:**
   - Answer questions about data collection
   - Since your app stores data locally, select "No, we do not collect data"
   - Complete privacy questionnaire

## Step 4: Upload Your Build

### 4.1 Using EAS Submit (Recommended)

```bash
eas submit --platform ios --profile production
```

This will:
- Upload your build to App Store Connect
- Handle all the technical details automatically

### 4.2 Using Transporter App (Alternative)

1. Download "Transporter" from Mac App Store
2. Open the `.ipa` file
3. Sign in with your Apple ID
4. Click "Deliver"

### 4.3 Using Xcode (Alternative)

1. Open Xcode
2. Window → Organizer
3. Select your archive
4. Click "Distribute App"
5. Follow the wizard

## Step 5: Complete Store Listing

### 5.1 Add Screenshots

1. Go to your app in App Store Connect
2. Select version (1.0.0)
3. Scroll to "App Screenshots"
4. Upload screenshots for each required device size
5. Add captions if desired

### 5.2 Add App Preview (Optional)

1. Upload video files
2. Add captions/subtitles

### 5.3 Complete Description

1. Add app description
2. Add keywords
3. Add support URL
4. Add marketing URL (if applicable)
5. Add promotional text (optional, 170 characters)

### 5.4 App Review Information

Fill out:
- **Contact Information:** Your email and phone
- **Demo Account:** (If needed) Not required for your app
- **Notes:** Any additional information for reviewers

### 5.5 Version Information

- **What's New in This Version:** 
  ```
  Initial release of Letter From God
  - Daily spiritual companion
  - Bible-based content
  - Gratitude journaling
  - Faith commitments
  - Affirmations
  ```

## Step 6: Submit for Review

### 6.1 Final Checks

Before submitting:
- [ ] All required screenshots uploaded
- [ ] Privacy policy URL added
- [ ] App description complete
- [ ] Keywords added
- [ ] Age rating completed
- [ ] Build uploaded and processing complete
- [ ] Export compliance completed (if applicable)

### 6.2 Submit

1. Click "Submit for Review"
2. Answer any final questions
3. Submit

### 6.3 Review Process

- Review typically takes 24-48 hours
- You'll receive email notifications
- Check status in App Store Connect

**Possible Statuses:**
- **Waiting for Review:** In queue
- **In Review:** Being reviewed
- **Pending Developer Release:** Approved, waiting for you
- **Ready for Sale:** Live in App Store
- **Rejected:** Needs fixes (you'll get feedback)

## Step 7: After Approval

### 7.1 Release

- App goes live automatically (or set a release date)
- Monitor reviews and ratings
- Respond to user feedback

### 7.2 Updates

When updating:
1. Increment `version` in `app.json` (e.g., "1.0.1")
2. Increment `buildNumber` in `app.json` (e.g., "2")
3. Build new version: `eas build --platform ios --profile production`
4. Submit: `eas submit --platform ios --profile production`
5. Update "What's New" in App Store Connect

## Important Notes

### Version Management

- **Version:** User-facing version (e.g., 1.0.0, 1.0.1)
- **Build Number:** Must increment with each submission (1, 2, 3...)

### Testing Before Publishing

1. Build preview: `eas build --platform ios --profile preview`
2. Install on your device using TestFlight
3. Test all features thoroughly
4. Check for crashes or errors

### Common Issues

1. **Missing Privacy Policy:** Required for all apps
2. **Incorrect Bundle ID:** Must match your Apple Developer account
3. **Build Number:** Must increment with each submission
4. **Screenshots:** Must be provided for all supported device sizes
5. **Export Compliance:** May need to answer encryption questions

### Pricing Options

#### Free App
- No additional setup needed
- Users can download for free
- You can monetize with ads or in-app purchases later

#### Paid App
- Set price during app creation (e.g., $0.99, $2.99, $4.99)
- Requires tax and banking information setup
- Apple takes 30% commission (15% for subscriptions after first year)
- Payment processing handled by Apple

#### In-App Purchases (Recommended)
- Start as free app
- Add premium features via in-app purchases
- More flexible pricing strategy
- Can offer subscriptions or one-time purchases
- Better for recurring revenue

### Cost Breakdown

- **Apple Developer Account:** $99/year
- **EAS Build (Free tier):** 30 builds/month free
- **Merchant Account:** Free (if offering paid apps or in-app purchases)
- **Total:** $99/year

## Alternative: Manual Build (Advanced)

If you prefer not to use EAS:

1. Install Xcode
2. Run: `npx expo prebuild`
3. Open project in Xcode
4. Configure signing and certificates
5. Archive and upload

**Note:** EAS Build is recommended for easier setup.

## Support

- **Expo Docs:** https://docs.expo.dev/
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **App Store Connect Help:** https://help.apple.com/app-store-connect/
- **Apple Developer Support:** https://developer.apple.com/support/

---

**Good luck with your app launch! 🚀**

