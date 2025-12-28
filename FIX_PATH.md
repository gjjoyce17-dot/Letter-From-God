# Fix PATH to Use Node.js 23

## Quick Fix Steps

### Option 1: Update PATH Environment Variable (Recommended)

1. **Open Environment Variables:**
   - Press `Win + R`
   - Type: `sysdm.cpl`
   - Press Enter
   - Click **"Advanced"** tab
   - Click **"Environment Variables"** button

2. **Edit System PATH:**
   - Under **"System variables"**, find **"Path"**
   - Click **"Edit"**
   - Look for these two entries:
     - `C:\Program Files (x86)\node-v16.17.0-win-x64` (OLD - v16)
     - `C:\Program Files\nodejs` (NEW - v23)

3. **Fix the Order:**
   - Select `C:\Program Files\nodejs`
   - Click **"Move Up"** until it's at the TOP of the list
   - OR select `C:\Program Files (x86)\node-v16.17.0-win-x64` and click **"Delete"** to remove it
   - Click **OK** on all dialogs

4. **Close and Reopen Terminal:**
   - Close ALL terminal windows
   - Open a NEW terminal
   - Run: `node --version`
   - Should now show `v23.10.0` ✅

### Option 2: Uninstall Old Node.js 16 (Easier)

1. Go back to **Control Panel** → **Programs** → **Uninstall**
2. Find **"Node.js"** (the old v16 one)
3. Click **"Uninstall"**
4. Restart your terminal
5. Run: `node --version`
6. Should show `v23.10.0` ✅

---

## After Fixing

Once `node --version` shows v23.10.0, run:

```bash
cd c:\letter-from-god-app
rm -rf node_modules package-lock.json
npm install
npm start
```

Your app should now work! 🎉

