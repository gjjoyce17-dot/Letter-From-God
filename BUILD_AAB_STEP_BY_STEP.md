# 🔨 How to Build AAB File - Complete Step-by-Step Guide

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js installed (check with: `node --version`)
- ✅ npm installed (check with: `npm --version`)
- ✅ Your app code ready in the project folder

## Step 1: Open Terminal/Command Prompt

### Windows:
- Press `Win + R`
- Type `cmd` or `powershell`
- Press Enter
- Navigate to your project folder:
  ```bash
  cd C:\letter-from-god-app
  ```

### Mac/Linux:
- Open Terminal
- Navigate to your project folder:
  ```bash
  cd ~/letter-from-god-app
  ```

## Step 2: Install EAS CLI

Type this command and press Enter:

```bash
npm install -g eas-cli
```

**Wait for it to finish** (may take 1-2 minutes)

**If you get permission errors:**
- Windows: Run Command Prompt as Administrator
- Mac/Linux: Use `sudo npm install -g eas-cli`

## Step 3: Login to Expo

Type this command:

```bash
eas login
```

**What happens:**
1. It will ask for your Expo account email
2. Enter your email and press Enter
3. It will open a browser window
4. Log in to Expo in the browser
5. Come back to terminal - it should say "Logged in"

**Don't have an Expo account?**
- Go to https://expo.dev/signup
- Create a free account
- Then run `eas login` again

## Step 4: Verify Your Project Setup

Make sure you're in the right folder and check files exist:

```bash
# Check you're in the right folder
dir          # Windows
ls           # Mac/Linux

# You should see: app.json, package.json, eas.json, etc.
```

## Step 5: Build the AAB File

This is the main command. Type it exactly:

```bash
eas build --platform android --profile production
```

**What happens:**
1. EAS will ask some questions:
   - **"Would you like to create a new project?"** → Type `y` and press Enter
   - **"What would you like to name your project?"** → Press Enter (uses default) or type a name
   - **"Would you like to use EAS Build?"** → Type `y` and press Enter

2. It will start uploading your code to Expo's servers
   - You'll see progress: "Uploading to EAS Build..."
   - This may take 2-5 minutes

3. Build will start:
   - You'll see: "Build started, it may take a few minutes to complete"
   - You'll get a build ID and URL
   - **Example:** `https://expo.dev/accounts/your-account/builds/build-id`

4. **Wait for build to complete:**
   - Takes 15-30 minutes
   - You can close the terminal (build continues on server)
   - You'll get an email when it's done

## Step 6: Download Your AAB File

### Option A: From Email
1. Check your email inbox
2. Look for email from Expo
3. Click the download link
4. Download the `.aab` file

### Option B: From Terminal
1. Go back to terminal
2. Run: `eas build:list`
3. Find your build (status: "finished")
4. Copy the download URL
5. Open in browser and download

### Option C: From Expo Dashboard
1. Go to https://expo.dev
2. Login to your account
3. Click on your project
4. Go to "Builds" section
5. Find your build
6. Click "Download" button

## Step 7: Verify Your AAB File

- ✅ File should end with `.aab`
- ✅ File size: Usually 15-50 MB
- ✅ File name: Something like `app-production-xxxxx.aab`

## Troubleshooting

### "Command not found: eas"
**Solution:** EAS CLI not installed properly
```bash
npm install -g eas-cli
```

### "Not logged in"
**Solution:** Login first
```bash
eas login
```

### "Build failed"
**Common causes:**
- Check `app.json` for errors
- Make sure all dependencies are in `package.json`
- Check build logs in Expo dashboard

### "Permission denied"
**Windows:** Run as Administrator
**Mac/Linux:** Use `sudo` or fix npm permissions

### Build is taking too long
- Normal! First build takes 20-30 minutes
- Subsequent builds are faster (10-15 minutes)
- You can check status: `eas build:list`

## Quick Reference Commands

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build AAB
eas build --platform android --profile production

# Check build status
eas build:list

# View build logs
eas build:view [build-id]
```

## What to Do After Building

1. ✅ Download the `.aab` file
2. ✅ Save it somewhere safe (like Downloads folder)
3. ✅ Go back to Google Play Console
4. ✅ Upload the AAB file to internal testing
5. ✅ Continue with the steps in NEXT_STEPS.md

## Expected Timeline

- **Install EAS:** 1-2 minutes
- **Login:** 1 minute
- **Upload code:** 2-5 minutes
- **Build process:** 15-30 minutes
- **Total:** ~20-40 minutes

## Need More Help?

- **Expo Docs:** https://docs.expo.dev/build/introduction/
- **EAS Build Status:** https://expo.dev/accounts/[your-account]/builds
- **Check your build:** Run `eas build:list` in terminal

---

**Ready? Start with Step 1 above!** 🚀

