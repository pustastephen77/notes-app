# Firebase Notes App - React Native

A complete notes application built with React Native and Expo, integrated with Firebase for authentication, database, and storage. Features include user authentication, CRUD operations, image uploads, dark mode, and user profiles.

## 📋 Features

### Core Features
- **User Authentication**: Register and login with email/password
- **CRUD Operations**: Create, read, update, and delete notes
- **Real-time Updates**: Live note synchronization using Firestore
- **Responsive UI**: Clean and simple interface with proper spacing

### Bonus Features
- **Image Upload**: Upload and display images with notes (Firebase Storage)
- **Dark Mode**: Toggle between light and dark themes
- **User Profiles**: User profile management with profile pictures
- **Real-time Database**: Firestore for scalable data management

## 🛠️ Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: React Navigation (Stack & Bottom Tab Navigation)
- **Database**: Firebase Firestore
- **Storage**: Firebase Cloud Storage
- **Authentication**: Firebase Auth
- **State Management**: React Context & Custom Hooks
- **Image Picking**: expo-image-picker
- **Date Formatting**: moment.js

## 📁 Project Structure

```
firebase-notes-app/
├── App.js                          # Main app entry point
├── package.json                    # Project dependencies
├── app.json                        # Expo configuration
│
├── services/
│   ├── firebase.js                # Firebase configuration & initialization
│   ├── authHooks.js               # Authentication custom hooks
│   ├── notesHooks.js              # Notes CRUD operations hooks
│   ├── userProfileHooks.js        # User profile operations hooks
│   └── imageUploadHooks.js        # Image upload hooks
│
├── screens/
│   ├── LoginScreen.js             # User login screen
│   ├── RegisterScreen.js          # User registration screen
│   ├── DashboardScreen.js         # Main notes list screen
│   ├── AddEditNoteScreen.js       # Create/edit notes screen
│   ├── NoteDetailScreen.js        # View full note screen
│   └── ProfileScreen.js           # User profile screen
│
├── components/
│   ├── Button.js                  # Reusable button component
│   ├── Input.js                   # Reusable text input component
│   ├── NoteCard.js                # Note card component
│   ├── LoadingSpinner.js          # Loading spinner component
│   └── ErrorMessage.js            # Error message component
│
├── context/
│   ├── AuthContext.js             # Authentication context provider
│   └── ThemeContext.js            # Theme context provider (dark mode)
│
├── constants/
│   └── theme.js                   # Light and dark theme configurations
│
└── navigation/
    └── RootNavigator.js           # Navigation configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- A Firebase project

### Installation

1. **Clone or download the project**
   ```bash
   cd firebase-notes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Firebase Credentials**

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select an existing one
   - Go to Project Settings
   - Copy your Firebase config object
   - Open `services/firebase.js` and replace the placeholder config:

   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

4. **Enable Firebase Services**

   In Firebase Console:
   - **Authentication**: Enable Email/Password provider
   - **Firestore**: Create a database in your region
   - **Storage**: Create a storage bucket

5. **Configure Firestore Security Rules** (for development)

   Go to Firestore > Rules and set:

   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth.uid == userId;
       }
       match /notes/{document=**} {
         allow read, write: if request.auth.uid == resource.data.userId;
         allow create: if request.auth.uid == request.resource.data.userId;
       }
     }
   }
   ```

### Running the App

1. **Start the Expo development server**
   ```bash
   npm start
   # or
   expo start
   ```

2. **Run on Android or iOS**
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Or scan the QR code with Expo Go app on your device

## 📱 Screens

### 1. Login Screen
- Email and password input
- Form validation
- Link to registration
- Error handling

### 2. Register Screen
- Email, password, and display name input
- Password confirmation
- Form validation
- Automatic user profile creation

### 3. Dashboard Screen
- List of all user notes
- Add button to create new notes
- Quick edit and delete buttons
- Pull-to-refresh functionality
- Empty state message

### 4. Add/Edit Note Screen
- Title and content input
- Image picker and upload
- Image preview with remove option
- Form validation
- Unsaved changes confirmation

### 5. Note Detail Screen
- Full note view
- Note image display
- Creation and update timestamps
- Edit button
- Back navigation

### 6. Profile Screen
- User profile picture (with upload option)
- Display name
- Email
- Dark mode toggle
- Sign out button

## 🔧 Usage Examples

### Creating a Note
1. Tap the "+" button on the Dashboard
2. Enter title and content
3. Optionally, add an image
4. Tap "Create Note"

### Editing a Note
1. Tap the edit icon (✎) on any note card
2. Modify the content
3. Tap "Update Note"

### Deleting a Note
1. Tap the delete icon (✕) on any note card
2. Confirm deletion

### Changing Profile Picture
1. Go to Profile tab
2. Tap on the profile picture
3. Select an image from your device
4. Image will be uploaded automatically

### Toggling Dark Mode
1. Go to Profile tab
2. Toggle the "Dark Mode" switch

## 🔐 Firebase Security

- Users can only access their own notes
- User profiles are private
- Images are stored in Firebase Storage with user-specific paths
- Real-time database uses Firestore with Timestamp objects

## 📦 Dependencies

```json
{
  "expo": "~50.0.0",
  "react": "18.2.0",
  "react-native": "0.73.6",
  "firebase": "^10.12.0",
  "react-navigation": "^6.1.10",
  "react-navigation-bottom-tabs": "^6.5.0",
  "react-navigation-native": "^6.1.9",
  "expo-image-picker": "~14.7.1",
  "moment": "^2.29.4"
}
```

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify Firebase config in `services/firebase.js`
- Check internet connection
- Ensure Firebase project is active

### Image Upload Fails
- Check camera/media permissions in app settings
- Ensure Firebase Storage is enabled
- Verify storage bucket path is correct

### Real-time Updates Not Working
- Check Firestore Security Rules
- Verify user is authenticated
- Check browser console for errors

### Dark Mode Not Working
- Ensure device dark mode setting is enabled
- Toggle dark mode in Profile screen

## 📚 Learning Objectives Achieved

✅ Integrate Firebase into a mobile app
✅ Implement user authentication (Login/Register)
✅ Perform CRUD operations using Firebase Database (Firestore)
✅ Handle real-time data updates
✅ Deploy and test a working mobile app
✅ Use functional components with React Hooks throughout
✅ Proper code organization and structure

## 🎨 UI/UX Highlights

- Clean, minimalist design
- Consistent color scheme
- Dark mode support
- Responsive layouts
- Intuitive navigation
- Clear error messages
- Loading states

## 📝 Notes

- Timestamps are automatically managed by Firebase
- Images are compressed for optimal storage
- All API calls are handled through custom hooks
- Real-time listeners are properly cleaned up

## 🤝 Support

For issues or questions:
1. Check Firebase Console logs
2. Verify all configuration steps
3. Review Security Rules
4. Check console output for error messages

## 📄 License

This project is for educational purposes.

---

**Happy coding! 🚀**
