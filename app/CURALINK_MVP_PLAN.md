# CuraLink MVP - Complete Implementation Plan

## Project Structure

```
app/
├── app/
│   ├── index.tsx                    # Welcome/Auth Check
│   ├── landing.tsx                  # Landing Page ✓
│   ├── login.tsx                    # Login ✓
│   ├── onboarding/
│   │   ├── patient.tsx             # Patient Onboarding ✓
│   │   └── researcher.tsx          # Researcher Onboarding
│   ├── patient/
│   │   ├── dashboard.tsx           # Patient Dashboard
│   │   ├── experts.tsx             # Health Experts
│   │   ├── trials.tsx              # Clinical Trials
│   │   ├── publications.tsx        # Publications
│   │   ├── forums.tsx              # Forums
│   │   └── favorites.tsx           # Favorites
│   └── researcher/
│       ├── dashboard.tsx           # Researcher Dashboard
│       ├── collaborators.tsx       # Collaborators
│       ├── trials.tsx              # Manage Trials
│       ├── forums.tsx              # Forums
│       └── favorites.tsx           # Favorites
├── components/
│   ├── TrialCard.tsx
│   ├── ExpertCard.tsx
│   ├── PublicationCard.tsx
│   └── ForumPost.tsx
└── services/
    ├── api.ts                      # API Service ✓
    ├── trials.ts                   # Clinical Trials API
    ├── publications.ts             # Publications API
    └── experts.ts                  # Experts API
```

## Implementation Priority

### Phase 1: Core Authentication & Onboarding (DONE)
- [x] Landing Page
- [x] Login/Register
- [x] Patient Onboarding
- [ ] Researcher Onboarding

### Phase 2: Patient Flow (HIGH PRIORITY)
- [ ] Patient Dashboard
- [ ] Health Experts Search
- [ ] Clinical Trials Search
- [ ] Publications Browse
- [ ] Forums
- [ ] Favorites

### Phase 3: Researcher Flow
- [ ] Researcher Dashboard
- [ ] Collaborators Search
- [ ] Manage Clinical Trials
- [ ] Forums Management
- [ ] Favorites

### Phase 4: Advanced Features
- [ ] AI-Generated Summaries
- [ ] Meeting Requests
- [ ] Connection System
- [ ] Notifications

## Backend Integration Points

### Existing Backend APIs
1. **Users** - `/api/users`
   - POST `/` - Create user
   - POST `/login` - Login
   - GET `/:id` - Get user
   - PUT `/:id` - Update user

2. **Patient Profiles** - `/api/patient-profiles`
3. **Researcher Profiles** - `/api/researcher-profiles`
4. **Clinical Trials** - `/api/clinical-trials`
5. **Publications** - `/api/publications`
6. **Communities** - `/api/communities`
7. **Posts** - `/api/posts`
8. **Connections** - `/api/connections`
9. **Meeting Requests** - `/api/meeting-requests`
10. **Favorites** - `/api/favorites`

### External APIs Needed
1. **ClinicalTrials.gov API**
2. **PubMed API**
3. **ORCID API**
4. **ResearchGate API** (if available)
5. **Google Scholar** (scraping or API)

## Key Features Implementation

### 1. Patient Dashboard
- Personalized recommendations based on condition
- Latest clinical trials
- Recommended health experts
- Recent publications
- Quick actions (Search, Favorites, Forums)

### 2. Health Experts
- Search by specialty/condition
- Filter by location
- View profile (publications, expertise)
- Follow/Request Meeting
- Connection status

### 3. Clinical Trials
- Search by keywords
- Filter by phase, status, location
- AI-generated summaries
- Save to favorites
- Contact trial administrators

### 4. Publications
- Browse by condition/specialty
- AI-generated summaries
- Link to full papers
- Save to favorites
- Citation info

### 5. Forums
- Browse communities
- Post questions (patients)
- Reply to questions (researchers only)
- Upvote/downvote
- Follow threads

### 6. Favorites
- Saved trials
- Saved experts
- Saved publications
- Quick access dashboard

## UI/UX Guidelines

### Design Principles
1. **Clean & Minimal** - Like Duolingo
2. **Intuitive Navigation** - Clear hierarchy
3. **Consistent Colors**:
   - Blue (#2563EB) - Patients
   - Purple (#7C3AED) - Researchers
   - Green (#10B981) - Success/Actions
   - Red (#EF4444) - Alerts

### Typography
- Headers: Bold, 24-32px
- Body: Regular, 14-16px
- Captions: 12-14px

### Components
- Rounded corners (12-16px)
- Shadows for cards
- Smooth transitions
- Loading states
- Empty states

## Next Steps

1. **Fix Network Issue** - Enable mock mode or fix backend connection
2. **Complete Onboarding** - Researcher flow
3. **Build Patient Dashboard** - Core functionality
4. **Implement Search** - Trials, Experts, Publications
5. **Add Forums** - Community features
6. **Polish UI/UX** - Animations, transitions
7. **Testing** - End-to-end flows
8. **Deployment** - Expo build

## Development Notes

- Use mock data initially if backend connection fails
- Implement offline-first approach
- Add loading skeletons
- Handle errors gracefully
- Add analytics tracking
- Implement deep linking
- Add push notifications

## Timeline Estimate

- Phase 1: 2 days (DONE)
- Phase 2: 3-4 days
- Phase 3: 2-3 days
- Phase 4: 2-3 days
- Polish & Testing: 2 days

**Total: ~12-14 days for complete MVP**
