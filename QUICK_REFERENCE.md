# Project Quick Reference Guide

## 📂 Key File Locations

### Configuration
- **Firebase Config**: `services/firebase.js` - Configure your Firebase credentials here
- **Theme Config**: `constants/theme.js` - Light/dark theme colors and spacing

### Services & Hooks
- **Auth Hooks**: `services/authHooks.js` - User authentication (login, register, logout)
- **Notes Hooks**: `services/notesHooks.js` - CRUD operations for notes
- **User Profile Hooks**: `services/userProfileHooks.js` - User profile management
- **Image Upload Hooks**: `services/imageUploadHooks.js` - Image upload to Firebase Storage

### Context Providers
- **Auth Context**: `context/AuthContext.js` - Provides authentication state
- **Theme Context**: `context/ThemeContext.js` - Provides theme and dark mode toggle

### Screens
- `screens/LoginScreen.js` - User login interface
- `screens/RegisterScreen.js` - New user registration
- `screens/DashboardScreen.js` - Main notes list view
- `screens/AddEditNoteScreen.js` - Create/edit note interface
- `screens/NoteDetailScreen.js` - Full note view
- `screens/ProfileScreen.js` - User profile and settings

### Components
- `components/Button.js` - Reusable button with loading and variant support
- `components/Input.js` - Text input with label, error display
- `components/NoteCard.js` - Note card with image preview
- `components/LoadingSpinner.js` - Loading indicator
- `components/ErrorMessage.js` - Error alert component

### Navigation
- `navigation/RootNavigator.js` - App navigation structure
- `App.js` - Main entry point with all providers

## 🗄️ Firestore Collections

### users
```
users/{userId}
├── email: string
├── displayName: string
├── photoURL: string | null
├── createdAt: timestamp
└── updatedAt: timestamp
```

### notes
```
notes/{noteId}
├── userId: string (owner's ID)
├── title: string
├── content: string
├── imageUrl: string | null
├── createdAt: timestamp
└── updatedAt: timestamp
```

## 📁 Firebase Storage Paths

### Profile Pictures
```
gs://bucket/profiles/{userId}.jpg
```

### Note Images
```
gs://bucket/notes/note_{noteId}_{timestamp}.jpg
```

## 🔑 Key Functions & Hooks

### Authentication (useAuth)
```javascript
const { user, isLoading, error, register, login, logout } = useAuth();
```

### Notes Management (useNotes)
```javascript
const { notes, isLoading, error, addNote, updateNote, deleteNote } = useNotes(userId);
```

### User Profile (useUserProfile)
```javascript
const { 
  isLoading, 
  error, 
  createUserProfile, 
  getUserProfile, 
  updateUserProfile, 
  uploadProfileImage 
} = useUserProfile();
```

### Image Upload (useImageUpload)
```javascript
const { isUploading, error, pickImage, uploadNoteImage } = useImageUpload();
```

### Theme (useTheme)
```javascript
const { theme, isDarkMode, toggleTheme } = useTheme();
```

## 🎨 Color Palette

### Light Theme
- Primary: #2E7D32 (Green)
- Secondary: #1976D2 (Blue)
- Background: #FFFFFF (White)
- Surface: #F5F5F5 (Light Gray)
- Text: #212121 (Dark Gray)
- Error: #D32F2F (Red)

### Dark Theme
- Primary: #66BB6A (Light Green)
- Secondary: #64B5F6 (Light Blue)
- Background: #121212 (Dark)
- Surface: #1E1E1E (Dark Gray)
- Text: #FFFFFF (White)
- Error: #EF5350 (Light Red)

## 📱 Screen Navigation

```
Auth Stack
├── Login
└── Register

App Stack (Authenticated)
├── Notes Tab
│   ├── Dashboard
│   ├── Add/Edit Note
│   └── Note Detail
└── Profile Tab
    └── Profile (+ Settings)
```

## ⚙️ Setup Checklist

- [ ] Create Firebase project
- [ ] Get Firebase credentials
- [ ] Update `services/firebase.js` with credentials
- [ ] Enable Email/Password Auth in Firebase
- [ ] Create Firestore database
- [ ] Create Storage bucket
- [ ] Configure Firestore Security Rules
- [ ] Configure Storage Security Rules
- [ ] Run `npm install`
- [ ] Start Expo: `npm start`
- [ ] Test authentication
- [ ] Test CRUD operations
- [ ] Test image upload
- [ ] Test dark mode
- [ ] Test on physical device

## 🐛 Common Issues & Solutions

| Issue | File | Solution |
|-------|------|----------|
| Firebase not initialized | `services/firebase.js` | Check config values |
| Permission denied on notes | `Firestore Rules` | Verify userId matches |
| Images not uploading | `Storage Rules` | Check bucket path |
| Real-time updates fail | `services/notesHooks.js` | Check internet connection |
| Dark mode not switching | `context/ThemeContext.js` | Check device settings |

## 📚 Important Imports

```javascript
// For every screen/component that needs theme
import { useTheme } from '../context/ThemeContext';

// For authentication
import { useAuthContext } from '../context/AuthContext';

// For specific functionality
import { useAuth } from '../services/authHooks';
import { useNotes } from '../services/notesHooks';
import { useUserProfile } from '../services/userProfileHooks';
import { useImageUpload } from '../services/imageUploadHooks';
```

## 🚀 Deployment (Optional)

For production deployment:
1. Build with EAS: `eas build`
2. Use environment variables
3. Update Firebase Security Rules for production
4. Set up error logging
5. Enable authentication method restrictions

---

**Last Updated**: 2024
**Project Version**: 1.0.0
