# ⚡ Quick Publish Guide - Google Play Store

## 🎯 Step-by-Step (30 minutes setup + build time)

### Phase 1: Preparation (10 minutes)

1. **Verify app.json** ✅
   - Package name: `com.letterfromgod.app`
   - Version: `1.0.0`
   - Version code: `1`

2. **Create Required Assets** (if missing)
   - [ ] 512x512px icon (can resize from existing icon.png)
   - [ ] 1024x500px feature graphic
   - [ ] 2-8 screenshots

3. **Prepare Store Listing**
   - [ ] App title: "Letter From God"
   - [ ] Short description (80 chars)
   - [ ] Full description (4000 chars)
   - [ ] Privacy Policy URL (create on GitHub Pages or similar)

### Phase 2: Build (15-30 minutes)

**Option A: Build APK for Testing First (Recommended)**
```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login
eas login

# 3. Build APK for testing
eas build --platform android --profile preview
```

**Test the APK on your device first!**

**Option B: Build AAB for Play Store**
```bash
# Build production AAB (required for Play Store)
eas build --platform android --profile production
```

**Note:** 
- APK = For testing (can install directly)
- AAB = For Play Store (required for submission)

**Wait for build to complete** (check email or Expo dashboard)

### Phase 3: Upload (15 minutes)

1. **Go to Google Play Console**
   - https://play.google.com/console
   - Create account ($25 one-time fee)

2. **Create New App**
   - Fill in app details
   - Upload AAB file
   - Add screenshots and graphics
   - Complete content rating

3. **Submit for Review**
   - Review takes 1-7 days
   - You'll get email notifications

## 📝 Store Listing Template

### Short Description (80 chars max)
```
Daily devotion app with personalized letters, gratitude journal, and Bible affirmations
```

### Full Description (4000 chars max)
```
Letter From God - Your Daily Spiritual Companion

Find encouragement, reflection, and hope through Scripture-based content designed to strengthen your faith journey every day.

✨ Features:

📜 Letter From God
Receive personalized letters of encouragement based on Scripture, customized with your name.

💝 Gratitude Journal
Reflect on God's blessings with daily prompts. Save and review your journal entries to see how God has been working in your life.

✨ Faith Commitments
Make faith-based promises to God. Each commitment includes supporting Bible verses to guide your journey.

⭐ Bible-Based Affirmations
Receive affirmations for different areas of life - finance, family, relationships, career, health, and more. Each affirmation is rooted in biblical truth.

📖 Daily Verse
Start each day with a Bible verse to inspire and encourage you.

💾 Save Favorites
Bookmark your favorite letters, affirmations, and verses for easy access.

All content is based on Scripture and designed to encourage, not to replace personal Bible study and prayer.

Download now and begin your daily spiritual journey!
```

### Privacy Policy Template
Create a simple privacy policy stating:
- App doesn't collect personal data
- All data stored locally on device
- No third-party tracking
- No data sharing

Host it on:
- GitHub Pages (free)
- Your website
- Google Sites (free)

## ✅ Pre-Submission Checklist

- [ ] AAB file downloaded
- [ ] App tested on device
- [ ] 512x512px icon ready
- [ ] 1024x500px feature graphic ready
- [ ] 2-8 screenshots ready
- [ ] Store listing written
- [ ] Privacy policy created and hosted
- [ ] Google Play Developer account created ($25 paid)
- [ ] Content rating completed
- [ ] Data safety form completed

## 🚨 Common Issues

**Build fails?**
- Check app.json syntax
- Ensure all dependencies installed
- Check Expo SDK version

**Upload rejected?**
- Privacy policy required
- Content rating incomplete
- Screenshots missing
- App crashes during testing

**Need help?**
- Check PLAYSTORE_GUIDE.md for detailed instructions
- Expo docs: https://docs.expo.dev/build/introduction/
- Google Play Console help: https://support.google.com/googleplay/android-developer

