# ⚡ Quick AAB Build Guide (Copy-Paste Commands)

## Just Copy and Paste These Commands

Open your terminal in the project folder and run these one by one:

### 1. Install EAS CLI
```bash
npm install -g eas-cli
```

### 2. Login to Expo
```bash
eas login
```
*(Follow the prompts - will open browser for login)*

### 3. Build AAB File
```bash
eas build --platform android --profile production
```

### 4. Wait for Build
- Takes 15-30 minutes
- You'll get email when done
- Or check status: `eas build:list`

### 5. Download AAB
- Check email for download link
- Or go to https://expo.dev → Your project → Builds

## That's It! 🎉

Your AAB file will be ready to upload to Google Play Console.

## If Something Goes Wrong

**"eas: command not found"**
→ Run: `npm install -g eas-cli` again

**"Not logged in"**
→ Run: `eas login` again

**Build failed?**
→ Check the error message
→ Make sure you're in the project folder
→ Check `app.json` is valid

