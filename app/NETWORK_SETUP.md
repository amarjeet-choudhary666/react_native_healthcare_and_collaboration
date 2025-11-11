# Network Setup Guide - Fix "Network Request Failed"

## Problem
React Native app cannot connect to backend running on `localhost:3000`

## Solutions

### Option 1: Android Emulator (Recommended for Testing)
The app is already configured to use `10.0.2.2:3000` for Android emulator.

**Steps:**
1. Make sure backend is running: `cd backend && npm run dev`
2. Run app on Android emulator: `npm start` then press `a`
3. Click "Test Connection" button on login screen
4. Should see "Backend is running" message

### Option 2: Physical Device (WiFi Required)
You need to use your computer's IP address.

**Steps:**

1. **Find Your Computer's IP Address:**
   - Windows: Open CMD and run `ipconfig`
     - Look for "IPv4 Address" (e.g., 192.168.1.100)
   - Mac/Linux: Open Terminal and run `ifconfig` or `ip addr`
     - Look for your WiFi adapter IP

2. **Update API Configuration:**
   - Open `app/config/api.config.ts`
   - Change line 5:
     ```typescript
     const YOUR_COMPUTER_IP = '192.168.1.100'; // YOUR IP HERE!
     ```

3. **Make sure both devices are on same WiFi network**

4. **Restart the app:**
   ```bash
   npm start -- --clear
   ```

5. **Test connection:**
   - Click "Test Connection" button on login screen

### Option 3: iOS Simulator
Already configured to use `localhost:3000`

**Steps:**
1. Backend running: `cd backend && npm run dev`
2. Run app: `npm start` then press `i`
3. Click "Test Connection" button

## Verify Backend is Running

Open browser and go to: `http://localhost:3000/health`

Should see:
```json
{
  "status": "OK",
  "message": "CuraLink API is running"
}
```

## Common Issues

### 1. "Network request failed"
- Backend not running → Start it: `cd backend && npm run dev`
- Wrong IP address → Update `api.config.ts`
- Firewall blocking → Allow port 3000

### 2. "Cannot connect to server"
- Check if backend is on port 3000
- Verify IP address is correct
- Both devices on same WiFi

### 3. CORS Error
Already fixed! Backend now accepts all origins in development.

## Test the Connection

1. Open the app
2. On login screen, click "Test Connection" button
3. Should see success message

If it fails, check the console logs for the exact URL being used.

## Current Configuration

- **Android Emulator:** `http://10.0.2.2:3000`
- **iOS Simulator:** `http://localhost:3000`
- **Physical Device:** `http://YOUR_IP:3000` (update in config)

## Need Help?

Check the console logs:
- The app logs the API URL being used
- Look for "API Request:" in the logs
- Verify the URL is correct for your setup
