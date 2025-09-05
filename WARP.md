# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Repository overview
- Type: Expo (React Native) app
- Package manager: npm (package-lock.json present)
- App name/slug: miAppDeProductos (app.json)
- SDK/runtime: expo ~53.0.22, react 19, react-native 0.79.6

Commands and workflows
- Install dependencies
  - npm ci (preferred with package-lock) or npm install
- Start development server (Metro via Expo)
  - npm start
- Platform targets (require appropriate local tooling/emulator)
  - Android: npm run android
  - iOS: npm run ios (macOS + Xcode required)
  - Web: npm run web
- Linting: not configured in this repo
- Tests: not configured in this repo (no test runner or scripts found)
- Builds: not configured via scripts/EAS in this repo

High-level architecture
- Entry point: App.js defines a single functional component using React Native primitives (View, Text, StyleSheet) and expo-status-bar. There is no navigation, state management, or module structure yet; all UI is rendered from App.js.
- Assets and config: app.json configures app metadata and platforms (name, slug, orientation=portrait, userInterfaceStyle=light). Android enables edge-to-edge UI; iOS supports tablets. Icons/splash are in ./assets (icon, adaptive-icon, splash-icon, favicon) and referenced by app.json. The Expo “new architecture” flag is enabled: newArchEnabled: true.
- Dependencies: minimal. expo and react-native provide runtime; expo-status-bar is used in App.js. @react-native-picker/picker is present but not yet used in App.js.

Notes for future changes
- If linting or testing are added (e.g., ESLint/Prettier and Jest/React Native Testing Library), update this file with the exact commands and how to run a single test.
- If configuring builds with EAS or local run commands (e.g., npx expo run:android / run:ios), add the chosen workflow and any required environment variables here.

