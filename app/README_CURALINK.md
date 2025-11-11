# CuraLink MVP - React Native App

## 🎯 Project Overview

CuraLink is an AI-powered platform connecting patients and researchers to discover clinical trials, medical publications, and health experts.

## ✅ Current Implementation Status

### Completed Features
- ✅ Welcome/Splash Screen with animations
- ✅ Beautiful Landing Page
- ✅ Login/Register with backend integration
- ✅ Patient Onboarding (3-step process)
- ✅ Patient Dashboard with personalized content
- ✅ API Service with mock mode
- ✅ Network configuration for all platforms
- ✅ CORS fixed in backend

### In Development
- 🚧 Clinical Trials Search
- 🚧 Health Experts Directory
- 🚧 Publications Browser
- 🚧 Forums
- 🚧 Researcher Flow

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd app
npm install
```

### 2. Start the App
```bash
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- `w` for Web

### 3. Test the Flow

**Current Working Flow:**
1. App opens → Welcome screen (2s loading)
2. Redirects to Landing page
3. Click "I am a Patient or Caregiver"
4. Complete 3-step onboarding:
   - Step 1: Name, Email, Password
   - Step 2: Medical Condition
   - Step 3: Location (optional)
5. See Patient Dashboard with:
   - Quick actions
   - Recommended trials
   - Health experts
   - Recent publications

## 🔧 Configuration

### Mock Mode (Currently Enabled)
The app uses mock data by default. To connect to real backend:

1. Open `app/services/api.ts`
2. Change line 7:
   ```typescript
   const USE_MOCK_MODE = false;
   ```

3. Make sure backend is running:
   ```bash
   cd backend
   npm run dev
   ```

### Network Configuration

**Android Emulator:** Uses `http://10.0.2.2:3000`
**iOS Simulator:** Uses `http://localhost:3000`
**Physical Device:** Update IP in `app/config/api.config.ts`

## 📱 App Structure

```
app/
├── app/
│   ├── index.tsx                    # Welcome/Auth Check
│   ├── landing.tsx                  # Landing Page
│   ├── login.tsx                    # Login/Register
│   ├── onboarding/
│   │   ├── patient.tsx             # Patient Onboarding (3 steps)
│   │   └── researcher.tsx          # Researcher Onboarding (TODO)
│   ├── patient/
│   │   ├── dashboard.tsx           # Patient Dashboard
│   │   ├── trials.tsx              # Clinical Trials (TODO)
│   │   ├── experts.tsx             # Health Experts (TODO)
│   │   ├── publications.tsx        # Publications (TODO)
│   │   ├── forums.tsx              # Forums (TODO)
│   │   └── favorites.tsx           # Favorites (TODO)
│   └── researcher/
│       ├── dashboard.tsx           # Researcher Dashboard (TODO)
│       ├── collaborators.tsx       # Collaborators (TODO)
│       ├── trials.tsx              # Manage Trials (TODO)
│       └── forums.tsx              # Forums (TODO)
├── services/
│   └── api.ts                      # API Service
├── config/
│   └── api.config.ts               # API Configuration
└── components/                      # Reusable Components (TODO)
```

## 🎨 Design System

### Colors
- **Primary Blue:** `#2563EB` - Patients
- **Primary Purple:** `#7C3AED` - Researchers
- **Success Green:** `#10B981`
- **Error Red:** `#EF4444`
- **Gray Scale:** `#F9FAFB` to `#111827`

### Typography
- **Headers:** Bold, 24-32px
- **Body:** Regular, 14-16px
- **Captions:** 12-14px

### Components
- Rounded corners: 12-20px
- Shadows for elevation
- Smooth transitions
- Loading states
- Empty states

## 🔌 Backend Integration

### API Endpoints
Base URL: `http://localhost:3000/api`

#### Users
- `POST /users` - Register
- `POST /users/login` - Login
- `GET /users/:id` - Get user
- `PUT /users/:id` - Update user

#### Patient Profiles
- `POST /patient-profiles` - Create profile
- `GET /patient-profiles/:id` - Get profile
- `PUT /patient-profiles/:id` - Update profile

#### Clinical Trials
- `GET /clinical-trials` - List trials
- `POST /clinical-trials` - Create trial
- `GET /clinical-trials/:id` - Get trial

#### Publications
- `GET /publications` - List publications
- `POST /publications` - Add publication

#### Forums
- `GET /communities` - List communities
- `POST /posts` - Create post
- `POST /replies` - Reply to post

### External APIs (To Integrate)
- ClinicalTrials.gov API
- PubMed API
- ORCID API
- ResearchGate API

## 📋 Development Roadmap

### Phase 1: Core Features (Current)
- [x] Authentication
- [x] Onboarding
- [x] Patient Dashboard
- [ ] Clinical Trials Search
- [ ] Health Experts Directory
- [ ] Publications Browser

### Phase 2: Community Features
- [ ] Forums
- [ ] Favorites
- [ ] Meeting Requests
- [ ] Connections

### Phase 3: Researcher Features
- [ ] Researcher Onboarding
- [ ] Researcher Dashboard
- [ ] Collaborators
- [ ] Manage Trials

### Phase 4: Advanced Features
- [ ] AI-Generated Summaries
- [ ] Push Notifications
- [ ] Deep Linking
- [ ] Offline Support
- [ ] Analytics

## 🐛 Troubleshooting

### Network Request Failed
1. Enable mock mode in `services/api.ts`
2. Or check `NETWORK_SETUP.md` for detailed fixes

### App Crashes
1. Clear cache: `npm start -- --clear`
2. Reinstall: `rm -rf node_modules && npm install`

### Backend Not Connecting
1. Verify backend is running: `cd backend && npm run dev`
2. Check health endpoint: `http://localhost:3000/health`
3. Update IP in `config/api.config.ts`

## 📚 Documentation

- `IMMEDIATE_FIXES.md` - Quick fixes for common issues
- `NETWORK_SETUP.md` - Network configuration guide
- `API_INTEGRATION.md` - Backend integration guide
- `CURALINK_MVP_PLAN.md` - Complete implementation plan

## 🎯 Next Steps

1. **Complete Patient Flow:**
   - Clinical Trials Search with filters
   - Health Experts with profiles
   - Publications with AI summaries
   - Forums with Q&A

2. **Build Researcher Flow:**
   - Researcher onboarding
   - Dashboard
   - Collaborators search
   - Trial management

3. **Integrate External APIs:**
   - ClinicalTrials.gov
   - PubMed
   - ORCID

4. **Polish & Deploy:**
   - Animations
   - Error handling
   - Testing
   - Build & deploy

## 🏆 Hackathon Submission

### Demo Video Checklist
- [ ] Show landing page
- [ ] Patient onboarding flow
- [ ] Patient dashboard
- [ ] Search functionality
- [ ] Researcher flow
- [ ] Key features

### Deployment
- [ ] Build Android APK
- [ ] Build iOS IPA
- [ ] Deploy web version
- [ ] Submit links

## 📞 Support

For issues or questions:
1. Check documentation files
2. Review console logs
3. Test with mock mode enabled
4. Verify backend is running

## 🎉 Credits

Built with:
- React Native
- Expo
- NativeWind (Tailwind CSS)
- TypeScript
- AsyncStorage

---

**Status:** MVP in development
**Last Updated:** 2024
**Version:** 1.0.0
