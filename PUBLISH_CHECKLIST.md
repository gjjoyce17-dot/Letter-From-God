# 📋 Google Play Store Publishing Checklist

## ✅ Pre-Build Requirements

### 1. App Configuration
- [x] `app.json` configured with package name
- [x] Version number set (1.0.0)
- [x] Version code set (1)
- [x] App icon configured
- [x] Splash screen configured
- [x] EAS build configuration ready

### 2. Required Assets

#### App Icon
- [ ] **512x512px PNG** - High-res icon for Play Store
- [x] Adaptive icon (1024x1024px) - Already in assets/
- [x] Regular icon (1024x1024px) - Already in assets/

#### Graphics
- [ ] **Feature Graphic** - 1024x500px PNG (required)
- [ ] **Screenshots** - At least 2, up to 8 screenshots
  - Phone: 16:9 or 9:16 aspect ratio
  - Minimum: 320px, Maximum: 3840px
  - Recommended: 1080x1920px (portrait) or 1920x1080px (landscape)

#### Optional Graphics
- [ ] TV Banner (1280x720px) - If supporting Android TV
- [ ] Tablet Screenshots - If targeting tablets

### 3. Store Listing Content

- [ ] **App Title** (30 characters max): "Letter From God"
- [ ] **Short Description** (80 characters max)
- [ ] **Full Description** (4000 characters max)
- [ ] **App Category**: Lifestyle / Health & Fitness / Books & Reference
- [ ] **Content Rating**: Complete questionnaire
- [ ] **Privacy Policy URL** (REQUIRED)
- [ ] **Contact Email**
- [ ] **Website** (optional)

### 4. Legal & Compliance

- [ ] **Privacy Policy** - Must be hosted online (GitHub Pages, etc.)
- [ ] **Data Safety** - Complete data safety form
- [ ] **Target Audience** - Age rating
- [ ] **Content Rating** - Complete questionnaire

## 🔨 Build Steps

### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
```

### Step 2: Login to Expo
```bash
eas login
```

### Step 3: Build Production AAB
```bash
eas build --platform android --profile production
```

**Note:** This will take 15-30 minutes. You'll get a download link.

### Step 4: Download and Test
- Download the AAB file
- Test on a device using internal testing track first

## 📤 Upload to Play Store

1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app
3. Fill in store listing
4. Upload AAB file
5. Complete content rating
6. Set pricing (Free or Paid)
7. Submit for review

## ⚠️ Important Notes

- **AAB (Android App Bundle)** is required, not APK
- First submission takes 1-7 days for review
- Updates typically review in 1-3 days
- Privacy Policy is MANDATORY
- App must comply with Google Play policies

