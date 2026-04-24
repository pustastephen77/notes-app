# Firebase Notes App - Setup Guide

## Step-by-Step Setup Instructions

### Phase 1: Firebase Project Setup

#### 1.1 Create Firebase Project
1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "Firebase Notes App"
4. Disable Google Analytics (optional)
5. Click "Create project"

#### 1.2 Get Firebase Configuration
1. In Firebase console, click the gear icon > "Project Settings"
2. Scroll to "Your apps" section
3. Click on "Web" icon to create a web app
4. Enter app name: "Firebase Notes App Web"
5. Register the app
6. Copy the config object (you'll need this)

#### 1.3 Enable Authentication
1. Go to Authentication > Sign-in method
2. Click on "Email/Password"
3. Enable both switches
4. Click "Save"

#### 1.4 Create Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Start in "Test mode"
4. Select your preferred region
5. Click "Create"

#### 1.5 Create Storage Bucket
1. Go to Storage
2. Click "Get started"
3. Accept the default settings
4. Click "Create"
5. Done!

### Phase 2: Project Setup

#### 2.1 Install Dependencies
```bash
cd firebase-notes-app
npm install
```

#### 2.2 Configure Firebase
1. Open `services/firebase.js`
2. Replace the firebaseConfig with your credentials:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_MESSAGING_ID",
     appId: "YOUR_APP_ID"
   };
   ```

#### 2.3 Configure Firestore Security Rules
1. Go to Firestore Database > Rules
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User profiles - users can only access their own
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Notes - users can only access their own notes
    match /notes/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

3. Click "Publish"

#### 2.4 Configure Storage Security Rules
1. Go to Storage > Rules
2. Replace with these rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Profile pictures - users can only access their own
    match /profiles/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Note images - users can only access their own notes
    match /notes/{userId}/{allPaths=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

### Phase 3: Testing the App

#### 3.1 Start Development Server
```bash
npm start
# or
expo start
```

#### 3.2 Run on Android
1. Press `a` to open in Android emulator
   - Or install Android Studio and start an emulator first

#### 3.3 Run on iOS (Mac only)
1. Press `i` to open in iOS simulator

#### 3.4 Run on Physical Device
1. Install Expo Go app from App Store or Play Store
2. Scan the QR code shown in terminal
3. App will open in Expo Go

### Phase 4: Test Features

#### 4.1 Test Authentication
1. Register with email: `test@example.com`, password: `123456`
2. Successfully redirected to Dashboard
3. Log out from Profile screen
4. Login with same credentials

#### 4.2 Test CRUD Operations
1. Create a note with title "My First Note" and content
2. Go back to Dashboard - note should appear
3. Edit the note - update should appear
4. Delete the note - confirm deletion

#### 4.3 Test Image Upload
1. Create a new note
2. Tap "Add Image" button
3. Select an image from device
4. Image should preview
5. Create note
6. Image should display on note card

#### 4.4 Test Dark Mode
1. Go to Profile screen
2. Find "Dark Mode" toggle
3. Toggle ON/OFF
4. UI should switch themes

#### 4.5 Test Profile
1. Go to Profile screen
2. See user email and display name
3. Tap profile picture to upload new one
4. New picture should display

### Phase 5: Database Verification

#### 5.1 Verify Collections in Firestore
1. Go to Firebase Console > Firestore Database
2. You should see:
   - `users` collection with user documents
   - `notes` collection with note documents

#### 5.2 Verify Storage Buckets
1. Go to Firebase Console > Storage
2. You should see:
   - `profiles/` folder with user profile images
   - `notes/` folder with note images

## Troubleshooting

### Issue: "Firebase is not initialized"
**Solution**: 
- Check that `services/firebase.js` has correct config
- Ensure internet connection is active
- Verify Firebase project exists and is active

### Issue: "Permission denied" error when saving notes
**Solution**:
- Check Firestore Security Rules (Phase 2.3)
- Verify user is authenticated
- Clear app data and try again

### Issue: Images not uploading
**Solution**:
- Check Storage Security Rules (Phase 2.4)
- Verify device has camera/gallery permissions
- Check that storage bucket exists

### Issue: App crashes on startup
**Solution**:
- Clear Expo cache: `expo start --clear`
- Delete `node_modules` and reinstall: `npm install`
- Check console for error messages

### Issue: Real-time updates not working
**Solution**:
- Verify Firestore listeners are active
- Check app has internet connection
- Look for error messages in console

## Development Tips

### Debugging
1. Open Expo DevTools (press `d` in terminal)
2. Select "Debug remote JS"
3. Browser DevTools will open with console

### Testing Authentication
- Create multiple test accounts
- Test with invalid credentials
- Test network failures

### Testing CRUD
- Create notes with various content
- Test with and without images
- Test editing same note simultaneously on different devices

### Performance Tips
- Images are compressed to 80% quality
- Real-time listeners are cleaned up properly
- Pagination can be added for large note lists

## Next Steps

1. ✅ Complete all setup phases
2. ✅ Test all features thoroughly
3. 📱 Consider deploying to EAS (Expo Application Services)
4. 🚀 Add more features like search, tags, or sharing
5. 📊 Implement analytics

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Navigation Docs](https://reactnavigation.org/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)

---

For issues or questions, refer to the troubleshooting section or check the project README.
