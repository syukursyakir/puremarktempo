# PureMark - Expo React Native

This is the **Expo React Native** version of PureMark UI.

## ⚠️ Important: This Must Be Run Locally

The Tempo platform only supports React web apps. To run this Expo project:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Expo CLI globally (if not already installed):**
   ```bash
   npm install -g expo-cli
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Press `a` for Android emulator
   - Press `i` for iOS simulator

## Features

- ✅ Bottom tab navigation (Dashboard, Scan, History, Profile)
- ✅ Camera integration for scanning ingredient lists
- ✅ Image picker for uploading photos
- ✅ Mock ingredient analysis with verdict badges
- ✅ Scan history with filtering
- ✅ User preferences (Halal, Kosher, allergens)
- ✅ Native UI components (no web dependencies)

## Dependencies

This project uses:
- **Expo** - React Native framework
- **React Navigation** - Navigation system
- **expo-camera** - Camera access
- **expo-image-picker** - Photo library access
- **lucide-react-native** - Icon library
- **date-fns** - Date formatting

## Permissions

The app requests:
- **Camera** - For scanning ingredient lists
- **Photo Library** - For uploading existing photos

These permissions are configured in `app.json` and requested at runtime.

## Project Structure

```
├── App.tsx                 # Main navigation setup
├── src/
│   ├── screens/           # All screen components
│   │   ├── Dashboard.tsx
│   │   ├── ScanScreen.tsx
│   │   ├── ResultsScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── types.ts           # TypeScript types
│   └── mockData.ts        # Static data for prototype
├── app.json               # Expo configuration
└── package.json           # Dependencies
```

## Notes

- This is a **UI prototype** - no backend integration
- All data is hardcoded in `mockData.ts`
- Scan functionality is simulated
- Uses native styling (no Tailwind CSS)
- Follows the same design system as the web version
