# Firebase Notes App - Complete Developer Guide

## 📖 Table of Contents

1. [Project Overview](#project-overview)
2. [Quick Start](#quick-start)
3. [Feature Implementation](#feature-implementation)
4. [Troubleshooting](#troubleshooting)
5. [Testing Guidelines](#testing-guidelines)
6. [Best Practices](#best-practices)

---

## Project Overview

### What This App Does

The Firebase Notes App is a full-featured note-taking application that demonstrates modern React Native development with:
- **Authentication**: Email/password signup and login
- **Real-time Database**: Firestore for note storage and synchronization
- **Storage**: Firebase Storage for image uploads
- **State Management**: React Context and Custom Hooks
- **Theme Support**: Light and dark modes
- **User Profiles**: Customizable user profiles with pictures

### Technology Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React Native + Expo |
| Navigation | React Navigation |
| Backend/Database | Firebase (Auth, Firestore, Storage) |
| State Management | React Context + Hooks |
| Images | expo-image-picker |
| Date Formatting | moment.js |

---

## Quick Start

### 1. Prerequisites
```bash
# Install Node.js (v14+)
# Install Expo CLI
npm install -g expo-cli

# Clone/download project
cd firebase-notes-app
```

### 2. Setup Firebase
1. Go to [firebase.google.com](https://firebase.google.com)
2. Create a new project
3. Get your config from Project Settings
4. Update `services/firebase.js` with your credentials

### 3. Install & Run
```bash
# Install dependencies
npm install

# Start dev server
npm start

# Run on device/emulator
Press a (Android) or i (iOS)
```

### 4. Test Features
- Register with test email
- Create a note
- Upload an image
- Try dark mode
- View profile

---

## Feature Implementation

### 🔐 Authentication

**Files**: `services/authHooks.js`, `screens/LoginScreen.js`, `screens/RegisterScreen.js`

#### How It Works

1. User enters email and password
2. Form validates email format and password length (✓ 6+ chars)
3. `useAuth()` hook calls Firebase Auth
4. On success, user state updates in AuthContext
5. App redirects to Dashboard

#### Code Example

```javascript
import { useAuthContext } from '../context/AuthContext';

export const LoginScreen = () => {
  const { login, isLoading, error } = useAuthContext();
  
  const handleLogin = async () => {
    try {
      await login(email, password);
      // App automatically redirects via RootNavigator
    } catch (err) {
      // Error displayed to user
    }
  };
};
```

#### Key Security Features
- Passwords never stored locally
- Firebase handles encryption
- Automatic session management
- Auto-logout on app close

### 📝 CRUD Operations

**Files**: `services/notesHooks.js`, `screens/DashboardScreen.js`, `screens/AddEditNoteScreen.js`

#### Create (Add Note)

```javascript
const { addNote } = useNotes(userId);

// Add a note with optional image
const noteId = await addNote(
  "My Note Title",
  "Note content here",
  imageUrl // optional
);
```

**Database Impact**:
```
Firestore: /notes/{noteId}
├── userId: "user123"
├── title: "My Note Title"
├── content: "Note content here"
├── imageUrl: "https://..."
└── createdAt: Timestamp
```

#### Read (View Notes)

```javascript
const { notes, isLoading } = useNotes(userId);
// Real-time listener automatically updates notes array
```

**Query**: Firestore retrieves all notes where `userId == currentUser.uid`, ordered by `updatedAt` descending.

#### Update (Edit Note)

```javascript
const { updateNote } = useNotes(userId);

// Update note fields
await updateNote(noteId, {
  title: "Updated Title",
  content: "Updated content"
});
```

**Database Impact**: Fields updated, `updatedAt` timestamp refreshed.

#### Delete (Remove Note)

```javascript
const { deleteNote } = useNotes(userId);

// Delete a note
await deleteNote(noteId);
```

**Database Impact**: Document completely removed from Firestore.

### 🖼️ Image Upload

**Files**: `services/imageUploadHooks.js`

#### Flow

```
1. User taps "Add Image" → Opens ImagePicker
2. Select image from gallery
3. uploadNoteImage() called
4. Image compressed & uploaded to Firebase Storage
5. Gets download URL back
6. URL saved with note in Firestore
```

#### Code

```javascript
const { pickImage, uploadNoteImage } = useImageUpload();

// Step 1: Pick image
const imageUri = await pickImage();

// Step 2: Upload to Storage
const downloadUrl = await uploadNoteImage(noteId, imageUri);

// Step 3: Save URL with note
await updateNote(noteId, { imageUrl: downloadUrl });
```

#### Storage Path
```
gs://your-bucket/notes/note_{noteId}_{timestamp}.jpg
```

### 🌓 Dark Mode

**Files**: `context/ThemeContext.js`, `constants/theme.js`

#### How It Works

```javascript
const { theme, isDarkMode, toggleTheme } = useTheme();

// In component
<View style={{ backgroundColor: theme.colors.background }}>
  <Text style={{ color: theme.colors.text }}>Hello</Text>
</View>

// Toggle dark mode
<Button onPress={toggleTheme} title="Toggle Dark Mode" />
```

#### Theme Structure

```javascript
lightTheme = {
  colors: {
    primary: '#2E7D32',    // Green
    text: '#212121',       // Dark
    background: '#FFFFFF' // White
  }
}

darkTheme = {
  colors: {
    primary: '#66BB6A',    // Light Green
    text: '#FFFFFF',       // White
    background: '#121212'  // Dark
  }
}
```

All colors automatically switch when user toggles dark mode.

### 👤 User Profile

**Files**: `services/userProfileHooks.js`, `screens/ProfileScreen.js`

#### Profile Data

```javascript
{
  email: "user@example.com",
  displayName: "John Doe",
  photoURL: "gs://bucket/profiles/user123.jpg",
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

#### Operations

```javascript
const { getUserProfile, uploadProfileImage, updateUserProfile } = useUserProfile();

// Get user profile
const profile = await getUserProfile(userId);

// Upload new profile picture
const photoUrl = await uploadProfileImage(userId, imageUri);

// Update profile
await updateUserProfile(userId, { displayName: "New Name" });
```

---

## Troubleshooting

### Connection Issues

#### Problem: "Firebase is not initialized"
```
Error:  Firebase: No Firebase App '[DEFAULT]' has been created
```

**Solution**:
1. Check `services/firebase.js` has valid config
2. Verify internet connection
3. Confirm Firebase project exists

**Debug**:
```javascript
// In services/firebase.js
console.log('firebase.js loaded');
console.log('Firebase Config:', firebaseConfig);
```

#### Problem: Network Timeout
```
Error: Network request timeout
```

**Solution**:
1. Check internet connection
2. Verify Firebase project status
3. Try `npm start --clear`

### Authentication Issues

#### Problem: "Permission denied" on Sign Up
```
Error: Firebase: Error (auth/operation-not-allowed)
```

**Solution**:
1. Go to Firebase Console > Authentication > Sign-in method
2. Enable "Email/Password"

#### Problem: User Can't Login
```
Error: Firebase: Error (auth/user-not-found)
```

**Solution**:
- Verify email is correct
- Check user exists in Firebase Console
- Try resetting password (if implemented)

### Database Issues

#### Problem: Notes Don't Save
```
Error: Missing or insufficient permissions
```

**Solution**: Update Firestore Security Rules

```javascript
// Go to Firestore > Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{doc=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

#### Problem: Notes Not Updating in Real-time
```
- Create note in one tab
- Doesn't appear in another tab
```

**Solution**:
1. Check internet connection
2. Verify security rules allow read access
3. Check browser console for errors
4. Try manual refresh (pull to refresh)

### Image Upload Issues

#### Problem: "Permission denied" for Images
```
Error: Firebase Storage: User does not have permission
```

**Solution**: Update Storage Security Rules

```javascript
// Go to Storage > Rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /notes/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

#### Problem: Images Not Uploading
```
- Button clicked
- Nothing happens
```

**Solution**:
1. Grant camera/gallery permissions:
   - Open App > Settings > Permissions
   - Enable "Photos" or "Media Access"
2. Check Firebase Storage bucket exists
3. Verify storage rules are correct

#### Problem: Images Upload but Don't Display
```
- Upload succeeds
- Image URL blank in note
```

**Solution**:
```javascript
// In AddEditNoteScreen.js
// Make sure to save URL after upload
const downloadUrl = await uploadNoteImage(noteId, imageUri);
await updateNote(noteId, { imageUrl: downloadUrl });
```

### UI/Display Issues

#### Problem: Dark Mode Not Working
```
- Toggle doesn't change theme
```

**Solution**:
1. Verify ThemeProvider wraps app in App.js
2. Check if device has dark mode enabled
3. Toggle manually in Profile screen

#### Problem: Text Overlapping or Truncated
```
- Text appears cut off
- Layout broken
```

**Solution**:
- Check screen width with `Dimensions.get('window').width`
- Use `numberOfLines` for text truncation
- Add `flex: 1` to parent views

### Performance Issues

#### Problem: App Slow on Dashboard
```
- Lots of notes (100+)
- Dashboard lags
```

**Solution**:
1. Implement pagination:
```javascript
// Limit Firestore query
const q = query(
  collection(firestore, 'notes'),
  where('userId', '==', userId),
  orderBy('updatedAt', 'desc'),
  limit(20)  // Add this
);
```

2. Add lazy loading
3. Optimize image sizes

#### Problem: Memory Leak Warning
```
Warning: Can't perform a React state update on an unmounted component
```

**Solution**: Ensure listeners are cleaned up
```javascript
useEffect(() => {
  const unsubscribe = onSnapshot(...);
  return unsubscribe;  // Cleanup
}, []);
```

---

## Testing Guidelines

### Manual Testing Checklist

#### Authentication
- [ ] Register new account
- [ ] Try registering with existing email (should fail)
- [ ] Try password < 6 chars (should fail)
- [ ] Login with valid credentials
- [ ] Login with wrong password (should fail)
- [ ] Logout successfully
- [ ] Stay logged in after app restart

#### CRUD Operations
- [ ] Create note with only title
- [ ] Create note with only content
- [ ] Create note with title + content
- [ ] Create note with image (JPG, PNG)
- [ ] Edit note and see changes immediately
- [ ] Delete note and confirm removal
- [ ] See empty state when no notes exist

#### Images
- [ ] Upload image to note
- [ ] Image displays correctly
- [ ] Image persists after refresh
- [ ] Can replace image
- [ ] Can remove image
- [ ] Large images are compressed

#### Dark Mode
- [ ] Toggle dark mode in Profile
- [ ] All screens switch theme
- [ ] Colors update correctly
- [ ] Text remains readable
- [ ] Toggle multiple times (no bugs)

#### UI/UX
- [ ] Forms validate before submit
- [ ] Loading spinners show during operations
- [ ] Error messages display clearly
- [ ] Success messages appear
- [ ] Navigation works smoothly
- [ ] Buttons are tappable on various screen sizes

### Test Cases by Feature

#### Test Case 1: Complete User Journey
1. Launch app → see login screen ✓
2. Register account ✓
3. Create first note ✓
4. Upload image to note ✓
5. Edit note ✓
6. Delete note ✓
7. Change profile picture ✓
8. Toggle dark mode ✓
9. Logout ✓
10. Login again ✓

#### Test Case 2: Real-time Sync
1. Open app on Device A
2. Create note
3. Immediately check note appears
4. Modify note
5. Confirm change appears in real-time
6. Open Device B with same account
7. Both devices show same notes

#### Test Case 3: Error Recovery
1. Disable internet
2. Try to create note (should fail gracefully)
3. Show error message
4. Enable internet
5. Retry operation (should succeed)

### Automated Testing (Optional)

For production, add Jest tests:
```bash
npm install --save-dev jest @testing-library/react-native
```

Example test:
```javascript
test('should create a note', async () => {
  const { addNote } = renderHook(() => useNotes('user123'));
  await addNote('Test', 'Content');
  expect(addNote).toHaveBeenCalled();
});
```

---

## Best Practices

### Code Organization

✅ **DO**:
- Keep components focused (one responsibility)
- Use custom hooks for logic
- Keep theme consistent
- Clean up listeners

❌ **DON'T**:
- Put all logic in components
- Hardcode colors
- Forget cleanup functions
- Create multiple Firebase instances

### Performance

1. **Memoize Components**
```javascript
const NoteCard = React.memo(({ note }) => {
  return <View>...</View>;
});
```

2. **Optimize Images**
```javascript
// Compress before upload
quality: 0.8  // 80% quality
```

3. **Lazy Load Data**
```javascript
// Load only visible notes (implement pagination)
limit: 20
```

### Security

1. **Never Hardcode Credentials**
```javascript
// ❌ Wrong
const firebaseConfig = { apiKey: 'xxx' };

// ✅ Right
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY
};
```

2. **Validate User Input**
```javascript
if (!email.includes('@')) {
  setError('Invalid email');
}
```

3. **Use Security Rules**
```javascript
// Only users can access their own data
allow read, write: if request.auth.uid == userId;
```

### User Experience

1. **Show Loading States**
```javascript
{isLoading && <LoadingSpinner />}
```

2. **Clear Error Messages**
```javascript
"Invalid password. Must be at least 6 characters."
```

3. **Prevent Accidental Deletions**
```javascript
Alert.alert('Delete?', 'Are you sure?', [
  { text: 'Cancel' },
  { text: 'Delete', style: 'destructive' }
]);
```

### Code Style

```javascript
// Use descriptive names
const handleSaveNote = () => {  // ✓ Clear action

// Structure imports
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

// Use consistent formatting
const Component = ({ prop1, prop2 }) => {
  return <View>{/* content */}</View>;
};
```

---

## Additional Resources

### Official Documentation
- [Firebase](https://firebase.google.com/docs)
- [React Native](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo](https://docs.expo.dev/)

### Useful Links
- [Firebase Console](https://console.firebase.google.com/)
- [Expo Dashboard](https://expo.dev/)
- [React Hooks API](https://react.dev/reference/react)

### Community
- [Firebase Community](https://stackoverflow.com/questions/tagged/firebase)
- [React Native Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
- [GitHub Discussions](https://github.com/)

---

## Getting Help

### If Something Breaks

1. **Check Console**:
   - Open React Native console
   - Look for error messages
   - Search error text online

2. **Check Logs**:
   - Firebase Console logs
   - Device logs (Android Studio, Xcode)
   - Browser DevTools

3. **Try These Steps**:
   - Clear cache: `npm start --clear`
   - Restart Expo: `Ctrl+C` then `npm start`
   - Reinstall: `rm -rf node_modules && npm install`
   - Check internet connection

4. **Ask for Help**:
   - Check troubleshooting section
   - Review Quick Reference
   - Check Firebase status page

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready ✓
