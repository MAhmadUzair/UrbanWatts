# Installation Guide - UrbanWatts

## Prerequisites Installation

### 1. Install Node.js (Required for Frontend)

Node.js is not currently installed on your system. Follow these steps:

**Option A: Download from Official Website (Recommended)**
1. Visit: https://nodejs.org/
2. Download the **LTS (Long Term Support)** version for Windows
3. Run the installer and follow the setup wizard
4. Make sure to check "Add to PATH" during installation
5. Restart your terminal/PowerShell after installation

**Option B: Using Chocolatey (if you have it)**
```powershell
choco install nodejs-lts
```

**Option C: Using Winget (Windows 10/11)**
```powershell
winget install OpenJS.NodeJS.LTS
```

**Verify Installation:**
After installing, restart your terminal and run:
```bash
node --version
npm --version
```

Both commands should return version numbers.

### 2. Python Setup (Already Done ✓)

You already have Python 3.12 installed and a virtual environment set up.

## Complete Setup Steps

### Step 1: Install Node.js
Follow the instructions above to install Node.js.

### Step 2: Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python scripts/generate_data.py
```

### Step 3: Frontend Setup (After Node.js is installed)

```bash
cd frontend
npm install
```

Create `.env.local` file in the `frontend` directory:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Troubleshooting

**If npm is still not recognized after installation:**
1. Close and reopen your terminal/PowerShell
2. Restart your computer if needed
3. Verify Node.js is in PATH:
   ```powershell
   $env:PATH -split ';' | Select-String nodejs
   ```
4. If not found, manually add Node.js to PATH:
   - Usually located at: `C:\Program Files\nodejs\`
   - Add to System Environment Variables

**Alternative: Use nvm-windows (Node Version Manager)**
If you prefer managing multiple Node.js versions:
1. Download from: https://github.com/coreybutler/nvm-windows/releases
2. Install nvm-windows
3. Install Node.js: `nvm install lts`
4. Use it: `nvm use lts`

