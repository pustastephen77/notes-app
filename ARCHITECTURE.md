# Project Architecture & Workflow

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                       App.js                            │
│          (Root with all Providers)                      │
└────────────────┬────────────────────────────────────────┘
                 │
        ┌────────┴─────────┐
        │                  │
┌───────▼────────┐  ┌──────▼──────────┐
│ ThemeProvider  │  │  AuthProvider   │
├────────────────┤  ├─────────────────┤
│ Dark/Light     │  │ User Auth State │
└────────┬────────┘  └────────┬────────┘
         │                    │
         └────────┬───────────┘
                  │
          ┌───────▼───────┐
          │ RootNavigator │
          ├───────────────┤
          │ Auth Stack vs │
          │ App Stack     │
          └───────────────┘
```

## 🔄 Data Flow

### Authentication Flow
```
User Input → RegisterScreen/LoginScreen
    ↓
useAuth() Hook → Firebase Auth Service
    ↓
Auth State Updated → AuthContext
    ↓
Navigator Redirects → AppStack or AuthStack
```

### Notes CRUD Flow
```
User Action → Screen Component
    ↓
useNotes() Hook → Firestore Query/Write
    ↓
Real-time Listener Updates → Local State
    ↓
UI Re-renders with New Data
```

### Image Upload Flow
```
useImageUpload() Hook
    ↓
ImagePicker → Select Image
    ↓
Firebase Storage Upload
    ↓
Get Download URL
    ↓
Update Note/Profile with URL
```

## 🎯 Component Hierarchy

```
RootNavigator
├── AuthStack (Not Authenticated)
│   ├── LoginScreen
│   │   └── [Button, Input, ErrorMessage]
│   └── RegisterScreen
│       └── [Button, Input, ErrorMessage]
│
└── AppStack (Authenticated)
    └── BottomTabNavigator
        ├── NotesTab
        │   └── DashboardStack
        │       ├── DashboardScreen
        │       │   └── [NoteCard x N, Button]
        │       ├── AddEditNoteScreen
        │       │   └── [Input, Button, Image]
        │       └── NoteDetailScreen
        │           └── [Image, Text]
        │
        └── ProfileTab
            └── ProfileScreen
                └── [Image, Button, Toggle, Text]
```

## 💾 State Management Pattern

### Global State (Context)
- **AuthContext**: User authentication state
- **ThemeContext**: Current theme (light/dark)

### Local State (Hooks)
- Component-level state for forms, loading, errors
- Real-time listeners managed in custom hooks

### Server State (Firestore)
- Notes collection (user-scoped)
- Users collection (user profile)
- Real-time synchronization via listeners

## 📡 API/Service Layer

### Firebase Service
```
Services/
├── firebase.js (Configuration & Initialization)
├── authHooks.js (Authentication)
├── notesHooks.js (CRUD + Real-time)
├── userProfileHooks.js (Profile Management)
└── imageUploadHooks.js (Storage Operations)
```

### Hook Pattern
Each service exports custom React hooks that handle:
- Data fetching
- Loading states
- Error handling
- Real-time listeners (with cleanup)

## 🔐 Security Architecture

### Firebase Security Rules
```
Authentication
└── Email/Password via Firebase Auth

Database (Firestore)
├── /users/{userId} - Private user profiles
└── /notes/{noteId} - Private user notes

Storage
├── /profiles/{userId}/ - Profile images
└── /notes/{userId}/ - Note images
```

Each resource is scoped to authenticated user - users can only access their own data.

## 🎨 Theme System

### Theme Object Structure
```javascript
{
  colors: {
    primary, secondary, background, surface,
    text, textSecondary, error, border, success
  },
  spacing: {
    xs, sm, md, lg, xl
  },
  sizes: {
    borderRadius, buttonHeight, etc.
  }
}
```

### Theme Usage
```javascript
const { theme } = useTheme();
// Use theme.colors.primary, theme.spacing.md, etc.
```

## 📱 Screen State Management

### DashboardScreen
- Local: none (all from useNotes hook)
- Server: notes list (real-time)

### AddEditNoteScreen
- Local: title, content, imageUrl, loading, error
- Server: current note (if editing), uploaded images

### ProfileScreen
- Local: profile object, loading, error
- Server: user profile, profile image

### AuthScreens
- Local: email, password, form errors
- Server: user authentication

## 🔄 Data Synchronization

### Real-time Updates
- Firestore listeners active during dashboard view
- Listeners cleaned up when component unmounts
- Automatic UI updates via state changes

### Offline Support
- Firestore enables offline persistence
- Changes sync when connection restored
- Handled automatically by Firebase SDK

## 🎯 Key Architectural Decisions

1. **Custom Hooks over Redux**: Simpler for CRUD-heavy app
2. **Context for Global State**: Theme and Auth state only
3. **Real-time Listeners**: Built-in Firestore subscription
4. **Component Composition**: Reusable UI components
5. **Error Handling**: At hook level with Error states
6. **Theme System**: Centralized, context-driven styling

## 📊 Data Models

### User Profile
```typescript
{
  email: string
  displayName: string
  photoURL: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Note
```typescript
{
  userId: string (reference)
  title: string
  content: string
  imageUrl: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

## 🧪 Testing Strategy

### Authentication
- Valid/invalid credentials
- Network failures
- Token expiration

### CRUD Operations
- Create with/without image
- Update existing notes
- Delete confirmation
- Real-time sync verification

### UI/UX
- Form validation
- Error messages
- Loading states
- Dark mode switching

## 🚀 Performance Optimizations

1. **Image Compression**: 80% quality before upload
2. **Lazy Loading**: Notes loaded only when needed
3. **Listener Cleanup**: Proper unsubscribe on unmount
4. **Memoization**: Components memo'd where needed
5. **Efficient Queries**: User-scoped Firestore queries

## 📈 Scalability Considerations

### Current Limits
- Single user's notes (hundreds)
- Images up to storage quota
- Real-time sync for active sessions

### Future Improvements
- Pagination for large note lists
- Search/filter functionality
- Offline support enhancement
- Collaborative notes
- Note sharing
- Tags/categories

## 🔧 Development Workflow

### Adding New Feature
1. Create screen/component file
2. Add to navigation (if screen)
3. Create custom hook if needed
4. Subscribe to context/hooks
5. Test with real Firebase data
6. Verify on device

### Common Tasks
- Adding screen: Add to screens/, update navigation
- Adding hook: Create in services/, export from hook file
- Adding component: Create in components/, use in screens
- Styling: Use theme from useTheme() hook

---

**Architecture Version**: 1.0
**Created**: 2024
