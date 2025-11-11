# API Integration Guide

## Backend Setup

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on `http://localhost:3000`

2. **Verify backend is running:**
   - Open browser: `http://localhost:3000/health`
   - Should see: `{"status":"OK","message":"CuraLink API is running"}`

## Frontend Configuration

### API Endpoints Integrated

#### Authentication
- **POST** `/api/users/login` - Login user
- **POST** `/api/users` - Register new user
- **POST** `/api/users/logout` - Logout user
- **GET** `/api/users/:id` - Get user by ID
- **PUT** `/api/users/:id` - Update user

### API Service Location
`app/services/api.ts` - Contains all API methods

### Usage Example

```typescript
import { apiService } from '@/services/api';

// Login
const response = await apiService.login('email@test.com', 'password123');

// Register
await apiService.register({
  email: 'new@test.com',
  password: 'password123',
  name: 'John Doe',
  role: 'PATIENT'
});

// Logout
await apiService.logout();
```

## Testing the App

### 1. Create a Test Account
- Open the app
- Click "Sign Up"
- Fill in:
  - Name: Test User
  - Email: test@example.com
  - Password: password123
- Click "Sign Up"

### 2. Login
- Use the credentials you just created
- Or use "Use Demo Account" button (if account exists)

### 3. Features
- **Welcome Screen**: Checks authentication status
- **Login/Signup**: Real API integration
- **Home Screen**: Shows user name, logout button
- **Persistent Auth**: Uses AsyncStorage for tokens

## Important Notes

### For Android Emulator
If using Android emulator, change API base URL in `app/services/api.ts`:
```typescript
const API_BASE_URL = 'http://10.0.2.2:3000/api';
```

### For Physical Device
Use your computer's IP address:
```typescript
const API_BASE_URL = 'http://192.168.x.x:3000/api';
```

### CORS Configuration
Backend already configured to accept requests from:
- `http://localhost:5173`
- `http://localhost:5174`

Add your mobile device IP if needed in `backend/src/app.ts`:
```typescript
app.use(cors({
    origin: ["http://localhost:5174", "http://192.168.x.x:8081"],
    credentials: true
}))
```

## Stored Data

The app stores these items in AsyncStorage:
- `accessToken` - JWT access token
- `refreshToken` - JWT refresh token
- `userId` - User ID
- `userName` - User's name
- `userRole` - User role (PATIENT/RESEARCHER/ADMIN)

## Error Handling

All API calls are wrapped in try-catch blocks and show user-friendly alerts on errors.

## Next Steps

You can now integrate other backend endpoints:
- Patient Profiles
- Researcher Profiles
- Clinical Trials
- Publications
- Communities
- Posts & Replies
- Connections
- Meeting Requests

Just add methods to `apiService` in `app/services/api.ts`!
