# Kindora Changelog

## v0.1.0 — Initial Release (Prompts 1–38)

### Core App & Onboarding
- Scaffolded responsive Android-first React + Vite + TypeScript + CSS project (`prompt-1`).
- Installed `lucide-react`, ESLint 9 flat config, and PWA manifest (`prompt-2`).
- Organized modular `assets`, `types`, `services`, `components`, and `pages` folders (`prompt-3`).
- Applied modern purple, white, and light-blue theme with `Plus Jakarta Sans` & `Inter` (`prompt-4`).
- Optimized touch targets (48px+), safe-area insets, and mobile breakpoints (`prompt-5`).
- Added animated Splash Screen, Welcome screen, Register screen, and Login screen with show/hide password and validation (`prompt-6`–`prompt-9`).

### Learning & Practice Features
- Built personalized Home Dashboard with greeting, progress bar, categories, lessons, and quick actions (`prompt-10`).
- Added Beginner/Intermediate/Advanced Polite Requests lessons (`prompt-11`).
- Added quick interactive guide for `Could`, `Would`, `Can`, and `May` (`prompt-12`).
- Added Formal vs Informal comparisons for College, Home, Workplace, and Daily Life (`prompt-13`).
- Added searchable, bookmarkable Useful Vocabulary section (`prompt-14`).
- Built interactive Sentence Generator with shuffle, copy, and favorite saving (`prompt-15`).
- Added Fill-in-the-Blank exercises and Multiple-Choice Quizzes with full answer review and retry wrong answers (`prompt-16`–`prompt-18`).

### Persistence, Navigation & Settings
- Added `localStorage` tracking for completed lessons, quiz scores, and learning progress (`prompt-19`).
- Added save/remove Favorite Sentences manager (`prompt-20`).
- Built Profile screen with user avatar initials, email, and stats (`prompt-21`).
- Added 5-tab Material 3 bottom navigation (`Home`, `Learn`, `Practice`, `Progress`, `Profile`) (`prompt-22`).
- Added Settings with Dark Mode, notification preferences, app info, and Logout (`prompt-23`).

### Android Packaging & Polish
- Installed and configured Capacitor Android (`com.kindora.app` / `kindora`) (`prompt-24`–`prompt-25`).
- Added comprehensive `README.md` (`prompt-26`) and GitHub Actions APK workflow on Node 24 (`prompt-27`–`prompt-29`).
- Fixed Android WebView scrolling (`overflow-x: clip`, fixed top bar, `touch-action: pan-y`) and added `ErrorBoundary` + `100vh` fallbacks (`prompt-30`–`prompt-31`).
- Added `DailyTipCard`, safe Reset Progress in Settings, `ToneComparison` rewrites, skip-to-content accessibility polish, `StreakMilestones` badges, and custom act logger (`prompt-32`–`prompt-37`).
