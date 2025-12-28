# Fix PATH to Use Node.js 23

## The Problem
You have Node.js 23 installed, but your terminal is finding an old v16 installation first because of PATH order.

## Solution: Update PATH Environment Variable

### Step 1: Open Environment Variables
1. Press `Win + R` (Windows key + R)
2. Type: `sysdm.cpl`
3. Press Enter
4. Click the **"Advanced"** tab
5. Click **"Environment Variables"** button at the bottom

### Step 2: Edit System PATH
1. Under **"System variables"** (bottom section), find **"Path"**
2. Click **"Edit"**
3. You'll see a list of paths

### Step 3: Remove or Move the Old Node.js Path
Look for this path in the list:
- `C:\Program Files (x86)\node-v16.17.0-win-x64`

**Do one of these:**
- **Option A:** Select it and click **"Delete"** (recommended)
- **Option B:** Make sure `C:\Program Files\nodejs` is ABOVE it in the list (move it up)

### Step 4: Save and Restart
1. Click **OK** on all dialogs
2. **Close ALL terminal/command prompt windows**
3. Open a **NEW** terminal
4. Run: `node --version`
5. Should now show `v23.10.0` ✅

---

## Quick PowerShell Command (Alternative)

If you prefer, you can also run this in PowerShell (as Administrator):

```powershell
# Remove old Node.js path from system PATH
$oldPath = "C:\Program Files (x86)\node-v16.17.0-win-x64"
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$newPath = ($currentPath -split ';' | Where-Object { $_ -ne $oldPath }) -join ';'
[Environment]::SetEnvironmentVariable("Path", $newPath, "Machine")
```

Then restart your terminal.

