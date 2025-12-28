# Fix Node.js Version Issue

## The Problem
You have multiple Node.js installations, and your terminal is using the old v16 version instead of the newer one.

## Solution: Use nvm-windows (Node Version Manager)

### Step 1: Uninstall Current Node.js (Optional but Recommended)
1. Go to **Control Panel** → **Programs** → **Uninstall a program**
2. Find **Node.js** and uninstall it
3. This will clean up the installation

### Step 2: Install nvm-windows
1. Download nvm-windows from: https://github.com/coreybutler/nvm-windows/releases
2. Download **nvm-setup.exe** (the installer)
3. Run the installer
4. **Restart your computer** (important!)

### Step 3: After Restart - Install Node.js 20
Open a **NEW** command prompt (as Administrator if possible) and run:

```bash
nvm install 20.18.0
nvm use 20.18.0
```

### Step 4: Verify
```bash
node --version
```
Should show `v20.18.0`

### Step 5: Set as Default
```bash
nvm alias default 20.18.0
```

---

## Alternative: Manual PATH Fix

If you don't want to use nvm, you can manually fix the PATH:

1. Find where Node.js 20 is installed (usually `C:\Program Files\nodejs\`)
2. Go to **System Properties** → **Environment Variables**
3. Edit the **Path** variable
4. Move the Node.js 20 path to the top of the list
5. Remove or move down the Node.js 16 path
6. Restart terminal

---

## Quick Check: See All Node.js Installations

Run this in PowerShell to see all Node.js installations:
```powershell
Get-Command node | Select-Object -ExpandProperty Source
```

