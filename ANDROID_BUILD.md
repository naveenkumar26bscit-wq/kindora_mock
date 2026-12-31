# Kindora Android Build Guide

## Current Verified Status
- **Typecheck** (`npm run typecheck`): Passing (0 errors)
- **Lint** (`npm run lint`): Passing (0 errors, 0 warnings)
- **Web Build** (`npm run build`): Passing (`dist/` generated)
- **Capacitor Sync** (`npx cap sync android`): Passing (`com.kindora.app` / `kindora`)
- **Debug APK Output Path**: `android/app/build/outputs/apk/debug/app-debug.apk`

## Environment Prerequisites for `gradlew assembleDebug`
To compile the debug APK locally on Windows:
1. Install **Android Studio** (or Android Command-Line Tools) with **Android SDK Platform 37** and **Build-Tools**.
2. Set `ANDROID_HOME` to your SDK folder (typically `%LOCALAPPDATA%\Android\Sdk`) or create `android/local.properties`:
   ```properties
   sdk.dir=C:\\Users\\<YourUser>\\AppData\\Local\\Android\\Sdk
   ```
3. Set `JAVA_HOME` (JDK 21 is recommended for Gradle 9.8.2).
4. Build and sync:
   ```powershell
   npm run build
   npx cap sync android
   cd android
   .\gradlew.bat assembleDebug
   ```
5. Verify the generated APK at:
   `android/app/build/outputs/apk/debug/app-debug.apk`
