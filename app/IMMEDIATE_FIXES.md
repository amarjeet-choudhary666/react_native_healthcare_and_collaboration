# Immediate Fixes - Get CuraLink Running

## Problem: Network Request Failed

The Android emulator cannot connect to `localhost:3000`. Here are 3 solutions:

### Solution 1: Enable Mock Mode (FASTEST)
Open `app/services/api.ts` and change line 7:
```typescript
const USE_MOCK_MODE = true; // Change from false to true
```

This will bypass the backend and use mock data for development.

### Solution 2: Use Your Computer's IP
1. Find your IP address:
   - Windows: `ipconfig` in CMD
   - Mac: `ifconfig` in Terminal
   
2. Update `app/config/api.config.ts` line 5:
   ```typescript
   const YOUR_COMPUTER_IP = '192.168.1.XXX'; // Your actual IP
   ```

3. Restart app: `npm start -- --clear`

### Solution 3: Fix Backend Binding
Make backend listen on all interfaces.

Open `backend/src/index.ts` and change:
```typescript
app.listen(process.env.PORT, () => {
```

To:
```typescript
app.listen(process.env.PORT, '0.0.0.0', () => {
```

Then restart backend: `cd backend && npm run dev`

## Current Status

### ✅ Completed
- Welcome/Splash Screen
- Landing Page
- Login/Register
- Patient Onboarding
- Patient Dashboard (with mock data)
- API Service with mock mode
- CORS fixed in backend

### 🚧 In Progress
- Network connectivity
- Backend integration

### 📋 To Do (for complete MVP)
1. Researcher Onboarding
2. Researcher Dashboard
3. Clinical Trials Search
4. Health Experts Search
5. Publications Browse
6. Forums
7. Favorites
8. Profile Management
9. Meeting Requests
10. Connection System

## Quick Test

1. **Enable Mock Mode** (Solution 1 above)
2. **Restart app**: `npm start -- --clear`
3. **Test flow**:
   - App opens → Welcome screen
   - Redirects to Landing page
   - Click "I am a Patient"
   - Fill onboarding (3 steps)
   - See Patient Dashboard

## File Structure Created

```
app/
├── app/
│   ├── index.tsx                 ✅ Welcome screen
│   ├── landing.tsx               ✅ Landing page
│   ├── login.tsx                 ✅ Login
│   ├── onboarding/
│   │   └── patient.tsx           ✅ Patient onboarding
│   └── patient/
│       └── dashboard.tsx         ✅ Patient dashboard
├── services/
│   └── api.ts                    ✅ API service with mock mode
├── config/
│   └── api.config.ts             ✅ API configuration
└── docs/
    ├── CURALINK_MVP_PLAN.md      ✅ Complete plan
    ├── API_INTEGRATION.md        ✅ API guide
    ├── NETWORK_SETUP.md          ✅ Network guide
    └── IMMEDIATE_FIXES.md        ✅ This file
```

## Next Development Steps

After fixing network issue:

1. **Create remaining patient screens** (2-3 hours each):
   - Clinical Trials Search
   - Health Experts Search
   - Publications
   - Forums
   - Favorites

2. **Create researcher flow** (1 day):
   - Researcher Onboarding
   - Researcher Dashboard
   - Collaborators
   - Manage Trials

3. **Integrate real APIs** (2-3 days):
   - ClinicalTrials.gov
   - PubMed
   - Backend APIs

4. **Polish UI/UX** (1-2 days):
   - Animations
   - Loading states
   - Error handling
   - Empty states

5. **Testing & Deployment** (1 day):
   - End-to-end testing
   - Build for Android/iOS
   - Deploy

## Estimated Timeline

- **Phase 1** (Current): Auth & Onboarding - ✅ DONE
- **Phase 2**: Patient Flow - 3-4 days
- **Phase 3**: Researcher Flow - 2-3 days
- **Phase 4**: Polish & Deploy - 2 days

**Total: ~8-10 days for complete MVP**

## Resources

- Backend API: `http://localhost:3000/api`
- Health check: `http://localhost:3000/health`
- Expo docs: https://docs.expo.dev
- React Native docs: https://reactnative.dev

## Support

If you encounter issues:
1. Check console logs
2. Click "Test Connection" button on login screen
3. Verify backend is running: `cd backend && npm run dev`
4. Check `NETWORK_SETUP.md` for detailed troubleshooting
