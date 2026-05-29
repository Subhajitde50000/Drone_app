# AeroCommand Frontend

This is the mobile frontend for the AeroCommand drone app, built with Expo and file-based routing. The app groups flight operations into core, advanced, and module-specific screens with a tabbed navigation flow.

## Features

- Core operations: connection status, safety checks, flight sessions, telemetry, and map view.
- Advanced workflows: fire prediction, multi-drone coordination, photogrammetry, offline sync, and reporting.
- Modules by domain: agriculture, fire response, and rescue tools, each with dedicated screens.
- Shared UI components: cards, collapsible panels, themed views, and screen scaffolding.
- Cross-platform support: Android, iOS, and web via Expo.

## Usage

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the development server

   ```bash
   npx expo start
   ```

3. Open the app

- Expo Go (quick preview on a device)
- Android emulator
- iOS simulator
- Development build

## Requirements

- Node.js 18+ (recommended)
- npm 9+
- Android Studio (for Android emulator) or a physical device with Expo Go

## Scripts

- `npm run start`: start the Expo dev server
- `npm run android`: open on Android
- `npm run ios`: open on iOS (macOS only)
- `npm run web`: open in the browser
- `npm run lint`: run Expo lint
- `npm run reset-project`: reset the starter content

## Project structure

- app/: file-based routes and screens
  - (tabs)/: main tab routes
  - advanced/: advanced features
  - core/: core operations
  - modules/: domain modules
- components/: shared UI pieces
- constants/: app theming and constants
- hooks/: theme and platform hooks

## Navigation overview

The main app flow is a tab layout with these tabs:

- Home: landing screen and quick entry points
- Modules: domain tools (agro, fire, rescue)
- Core: connection, safety, telemetry, and map
- Advanced: specialized workflows and analytics

## Theming and UI

- Theme tokens live in `constants/theme.ts` and are read by `use-color-scheme`.
- Reusable UI blocks are in `components/ui/` (cards, sections, collapsible panels).
- Screen scaffolding is in `components/ui/screen.tsx` and `components/ui/section.tsx`.

## Configuration

- Expo config is in `app.json`.
- New architecture is enabled (`newArchEnabled: true`).
- Web output is configured as `static`.
- Splash screen assets are configured via `expo-splash-screen` plugin.

## Assets

- App icons, splash, and web favicon live in `assets/images/`.
- Update images in `app.json` when changing icons or splash assets.

## Common errors and fixes

1. "expo: command not found"
   - Fix: use `npx expo start` or install the CLI globally with `npm install -g expo-cli`.

2. "Metro bundler failed" or cache-related errors
   - Fix: clear caches and restart.
   ```bash
   npx expo start -c
   ```

3. "Cannot find module" after pulling changes
   - Fix: remove and reinstall dependencies.
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. Android emulator not detected
   - Fix: ensure Android Studio and the emulator are running, then retry `npx expo start`.

5. iOS simulator not available on Windows
   - Fix: use an Android emulator or Expo Go on a physical iOS device.

6. "Unable to resolve module" when importing from `@/`
   - Fix: ensure the path alias is configured in `babel.config.js` and `tsconfig.json`.
   - Restart the dev server after changes: `npx expo start -c`.

7. "Reanimated is not configured" or animation errors
   - Fix: confirm `react-native-reanimated` is installed and the Babel plugin is enabled.
   - Clear caches: `npx expo start -c`.

## Reset the project

If you want to remove the starter example and start clean:

```bash
npm run reset-project
```

## References

- Expo documentation: https://docs.expo.dev/
- File-based routing: https://docs.expo.dev/router/introduction/
