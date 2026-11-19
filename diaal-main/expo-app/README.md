# DILAAL — Expo React Native App

Mobile client (Expo / React Native) for the DILAAL marketplace.

## Prerequisites
- Node.js 18+
- npm
- Expo Go (for quick device testing) and/or Android Studio + Android SDK for local builds

## Setup
```bash
cd expo-app
npm install
```

## Development
```bash
npm start          # Expo dev server (Expo Go)
npm run start:dev  # dev client
npm run android    # launch on Android
npm run ios        # launch on iOS
npm run web        # web preview
npm run typecheck
npm test           # run unit tests
```

## Environment & Integrations
- Configure Supabase and API endpoints via the app's environment/config (`src/lib/supabase.ts`, `src/lib/apiBase.ts`, and any `.env`/EAS secrets as applicable).
- **Push notifications:** require Expo project/EAS setup, platform credentials, and a backend push sender.
- **Calls/real-time features:** may require additional native config/credentials depending on provider.
- **Maps/location:** require platform permissions and any provider keys used by the map implementation.

## Building APK/AAB
- **EAS Build (recommended):** `eas build -p android --profile preview` (APK) or `production` (AAB). Requires `eas-cli` and Expo account.
- **Local Gradle build (prebuilt `android/` present):**
  ```bash
  cd android
  ./gradlew assembleDebug    # debug APK
  ./gradlew assembleRelease  # release APK (signing config required for store-ready builds)
  ```
  Outputs under `android/app/build/outputs/apk/`.

## Release Notes
- Do not commit large binaries (APKs/AABs) to Git; use GitHub Releases or artifact storage. See root `.gitattributes` and `RELEASES.md` if using Git LFS.
- Ensure Play Store assets, privacy policy URL, and data safety declarations match actual app behavior.
