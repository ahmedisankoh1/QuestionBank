# Setup Guide - Installing Node.js

## Problem
You're getting `npm: command not found` because Node.js (which includes npm) is not installed on your system.

## Solution: Install Node.js

### Option 1: Download from Official Website (Recommended)

1. **Visit the Node.js website:**
   - Go to: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended for most users)

2. **Run the installer:**
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - **Important:** Make sure to check the box that says "Add to PATH" during installation
   - Click "Next" through the installation steps
   - Click "Install" and wait for it to complete

3. **Restart your terminal:**
   - Close your current terminal/command prompt
   - Open a new terminal window
   - This ensures the PATH changes take effect

4. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```
   Both commands should show version numbers (e.g., `v20.10.0` and `10.2.3`)

### Option 2: Using Chocolatey (If you have it installed)

If you have Chocolatey package manager installed:
```bash
choco install nodejs
```

### Option 3: Using Winget (Windows Package Manager)

If you have Windows 11 or Windows 10 with winget:
```bash
winget install OpenJS.NodeJS.LTS
```

## After Installation

Once Node.js is installed, you can proceed with the project setup:

1. **Install project dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   - Navigate to: http://localhost:3000

## Troubleshooting

### If npm still not found after installation:

1. **Check if Node.js is in PATH:**
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Go to "Advanced" tab → "Environment Variables"
   - Under "System variables", find "Path" and click "Edit"
   - Look for entries like:
     - `C:\Program Files\nodejs\`
     - `C:\Users\YourUsername\AppData\Roaming\npm`
   - If missing, add them manually

2. **Restart your computer** (sometimes required for PATH changes)

3. **Verify installation location:**
   - Check if Node.js is installed at: `C:\Program Files\nodejs\`
   - If it's there, the PATH might not be updated

## Need Help?

- Node.js Documentation: https://nodejs.org/en/docs/
- Node.js Downloads: https://nodejs.org/en/download/

