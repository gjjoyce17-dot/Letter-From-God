# Quick Start Guide - Fix Node.js Issue

## The Problem
Your app won't start because Expo SDK 54 requires Node.js 20+, but you have Node.js 16.

## Solution: Upgrade Node.js

### Step 1: Install Node.js 20 (Choose One Method)

**Method A: Direct Download (Easiest)**
1. Go to https://nodejs.org/
2. Download the **LTS version** (should be v20.x or v22.x)
3. Run the installer
4. **Restart your terminal/command prompt** (IMPORTANT!)

**Method B: Using nvm-windows (Better for managing versions)**
1. Download nvm-windows: https://github.com/coreybutler/nvm-windows/releases
   - Download `nvm-setup.exe`
2. Install it
3. Open a **NEW** terminal/command prompt
4. Run:
   ```bash
   nvm install 20.18.0
   nvm use 20.18.0
   ```

### Step 2: Verify Node.js Version

After installing, open a **NEW terminal** and check:
```bash
node --version
```

You should see `v20.x.x` or `v22.x.x` (NOT v16.x.x)

### Step 3: Clean Install Dependencies

In your project folder:
```bash
cd c:\letter-from-god-app
rm -rf node_modules package-lock.json
npm install
```

### Step 4: Start the App

```bash
npm start
```

You should now see:
- ✅ Expo DevTools opening in browser
- ✅ QR code in terminal
- ✅ Metro bundler starting

### Step 5: Run on Your Phone

1. Open **Expo Go** app on your phone
2. Scan the QR code from the terminal
3. App should load! 🎉

---

## Alternative: Stay on Node.js 16 (Not Recommended)

If you can't upgrade Node.js right now, we can downgrade to SDK 49, but you'll need an older version of Expo Go (Android only - iOS doesn't support this).

Let me know if you want to do this instead!

