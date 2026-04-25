# Little Reader 📚

A kid-friendly reading app with multi-user profiles for children ages 6-12.

## Features

### Multi-User Profile System
- Support multiple child profiles on one device
- Each profile has isolated data (stories, exercises, progress)
- Profile selection on app launch
- Persistent active profile with AsyncStorage
- Avatar picker with emoji selection
- Color theme per profile

### Library 📚
- Story management (CRUD operations)
- Import stories from text files
- 5 pre-loaded sample stories
- Story completion tracking
- Word count display

### Reading Experience 📖
- Full-screen reading mode
- Large, kid-friendly fonts (20pt)
- Progress tracking per story
- Mark stories as completed
- Word count tracking

### Practice Exercises ✏️
- Exercise generation (mock AI, offline-first)
- Multiple exercise types:
  - Fill in the Blank
  - Word Matching
  - Pronunciation Practice
- Immediate feedback with celebrations
- Score tracking
- Cached per profile and story

### Progress Tracking 📊
- Dashboard with statistics
- Words read counter
- Stories completed counter
- Exercises completed counter
- Day streak tracking
- Achievement system with badges

### Offline-First Architecture
- All data stored locally with AsyncStorage
- Namespaced storage keys per profile
- No network dependency
- Fast and responsive UI

## Tech Stack

- **Framework**: Expo SDK 54+ with TypeScript
- **UI**: Nativewind (Tailwind for React Native)
- **Navigation**: React Navigation v7
- **Storage**: AsyncStorage with namespaced keys
- **State**: React Context + hooks
- **Architecture**: Clean architecture with feature isolation

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── AvatarPicker.tsx
│   └── ColorPicker.tsx
├── context/             # React Context providers
│   ├── ProfileContext.tsx
│   ├── StoriesContext.tsx
│   ├── ProgressContext.tsx
│   └── ExercisesContext.tsx
├── database/            # Storage layer
│   └── storage.ts
├── features/             # Feature modules
│   ├── profiles/
│   │   ├── ProfileSelectionScreen.tsx
│   │   ├── ProfileSetupScreen.tsx
│   │   ├── EditProfileScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── stories/
│   │   ├── LibraryScreen.tsx
│   │   ├── AddStoryScreen.tsx
│   │   └── ReadingContentScreen.tsx
│   ├── practice/
│   │   ├── PracticeScreen.tsx
│   │   └── ExercisePracticeScreen.tsx
│   └── progress/
│       └── ProgressScreen.tsx
├── navigation/          # Navigation setup
│   └── AppNavigator.tsx
├── types/                # TypeScript definitions
│   └── index.ts
└── data/                 # Sample data
    └── sampleStories.ts
```

## Storage Keys

All data is namespaced by profile to ensure isolation:

- `profiles` - List of all profiles
- `activeProfileId` - Currently active profile ID
- `stories:{profileId}` - Stories for a specific profile
- `exercises:{profileId}:{storyId}` - Exercises for a story
- `progress:{profileId}` - Progress data for a profile
- `achievements:{profileId}` - Achievements for a profile

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI

### Installation

```bash
# Navigate to project directory
cd LittleReader

# Install dependencies
npm install

# Start the app
npm start
```

### Running on Devices

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Or scan QR code with Expo Go app
```

## Future Enhancements

### Cloud Sync Ready
The architecture is designed to support:
- Backend API integration
- Profile sync across devices
- Progress backup

### Parent Dashboard
- PIN-protected settings
- View all profiles
- Manage time limits
- Review progress

### School Support
- Classroom management
- Teacher accounts
- Group assignments

### Enhanced Features
- Real AI exercise generation
- Audio playback for pronunciation
- Reading streaks with rewards
- Social features (read with friends)

## Architecture Principles

1. **Profile Isolation**: All data queries scoped to active profile
2. **Offline-First**: No network calls required
3. **Kid-Friendly UX**: Large touch targets, clear visuals
4. **Scalable**: Clean architecture ready for future features
5. **Type-Safe**: Full TypeScript with strict mode

## License

This project is proprietary and for educational purposes.

---

Made with ❤️ for young readers