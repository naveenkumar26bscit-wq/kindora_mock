<div align="center">

# Kindora

**A modern, responsive, Android-first companion for learning polite requests, mindful communication, and everyday kindness.**

Built with **React 19 · TypeScript · Vite · CSS · Capacitor Android**

</div>

---

## 1. App Description

**Kindora** is an Android-first mobile learning and habit-building application designed to help people communicate with warmth, confidence, and clarity in every part of daily life. Whether you are asking a professor for an extension, coordinating with a busy colleague, speaking politely with a stranger, or checking in on a friend, the way you phrase a request shapes the outcome of the conversation.

Kindora turns polite communication from an abstract soft skill into a calm, practical, bite-sized daily experience. Wrapped in a clean **purple, white, and light-blue** Material-inspired design system (with a full **Midnight Dark Mode** option), the app is built from the ground up for thumb-friendly Android phone ergonomics—featuring safe-area inset handling, 48px+ touch targets, fluid typography, smooth transitions, and full offline persistence using `localStorage`.

### Key Features

- **Onboarding & Authentication**
  - Animated **Splash Screen** with the Kindora logo, tagline, pulsing halo ring, and smooth loading bar.
  - **Welcome Screen** introducing Kindora’s core highlights with thumb-zone **Get Started** and **Log In** navigation.
  - **Registration & Login Screens** with full client-side validation, inline accessible error feedback, live password strength meter, and a **Show / Hide Password** toggle.
- **Personalized Home Dashboard**
  - Dynamic time-of-day greeting personalized with the learner's name.
  - Live **Overall Progress** hero card with streak counter, animated completion bar, and **Log Today's Act** quick logger.
  - **Learning Categories** (`Emotional Care`, `Mindful Habits`, `Community`, `Communication`), interactive **Today's Lessons** checklist, and quick-action cards.
- **Learn Hub**
  - **Interactive Sentence Generator**: Select a situation (`College`, `Home`, `Workplace`, `Daily Life`), request goal, politeness level (`Casual`, `Polite`, `Warm`, `Formal`), and optional softeners (`+ Please`, `+ When you have a moment`) to craft, shuffle, copy, and save custom polite requests.
  - **Polite Requests Lessons**: Structured **Beginner**, **Intermediate**, and **Advanced** expandable lesson cards featuring real-world scenarios, model phrases, practical tips, completion toggles, and favorite saving.
  - **Quick Modal Guide (`Could`, `Would`, `Can`, `May`)**: Simple explanations, tone badges, sentence patterns, everyday examples, and a quick `Casual → Formal` scale.
  - **Formal vs Informal Comparisons**: Side-by-side request comparisons for **College**, **Home**, **Workplace**, and **Daily Life** with guidance on when to use each tone.
  - **Useful Vocabulary**: Searchable, category-filtered phrase library (`Asking`, `Softening`, `Permission`, `Gratitude`) with meanings, example sentences, and persistent bookmarks.
- **Practice Hub**
  - **Fill-in-the-Blank Exercises**: 6 interactive missing-word challenges covering modal verbs and softeners with instant feedback, explanations, and best-score tracking.
  - **Multiple-Choice Quizzes**: 4-option (`A`–`D`) quizzes with live wrong-answer tracking, instant feedback, a full **Score Breakdown** (`Score %`, `Correct`, `Wrong`), per-question **Answer Review**, persisted **Best Score**, and two retry modes (**Retry Wrong Answers Only** and **Retake Full Quiz**).
- **Progress Tracking**
  - Dedicated **Progress** tab showing overall lesson completion percentage, active streak, lessons done, best quiz score, fill-in-the-blank best, recent quiz attempt history, and logged kindness acts.
- **Profile, Favorites & Settings**
  - **Profile Header** displaying user avatar initials, username, and email.
  - **Learning Statistics** 2×2 grid (`Completed Lessons`, `Best Quiz Score`, `Quiz Attempts`, `Saved Favorites`).
  - **Favorite Sentences Manager**: Save phrases from lessons or the sentence generator, add custom sentences, copy with one tap, or remove saved items anytime.
  - **Settings**: Instant **Dark Mode** switch, **Notification Preferences** (`Daily Reminder`, `Streak Alerts`, `Lesson Updates`), **App Information**, and **Log Out**.
- **Native Android Readiness**
  - Configured with **Capacitor Android** (`appId: com.kindora.app`, `appName: kindora`, `webDir: dist`) for packaging into a standalone Android APK.

---

## 2. Technical Flow

### User Navigation Flow

```mermaid
flowchart LR
    Splash["Splash Screen"] --> Welcome["Welcome Page"]
    Welcome -->|"Get Started"| Register["Register Page"]
    Welcome -->|"Log In"| Login["Login Page"]
    Register -->|"Valid Submit"| Shell["App Shell (5-Tab Bottom Nav)"]
    Login -->|"Valid Submit"| Shell

    Shell --> Home["Home (Dashboard)"]
    Shell --> Learn["Learn (Generator, Lessons, Modals, Formal/Informal, Vocab)"]
    Shell --> Practice["Practice (Fill-in-Blank & Quiz)"]
    Shell --> Progress["Progress (Stats, Quiz History, Acts)"]
    Shell --> Profile["Profile (Info, Favorites, Settings)"]
    Profile -->|"Log Out"| Welcome
```

### Application Architecture & Data Flow

```mermaid
flowchart TD
    UI["Pages & Reusable Components"] --> Data["Static Learning Data (src/data/)"]
    UI --> Services["App Services (src/services/)"]
    Services --> Storage["storageService (window.localStorage)"]
    Storage --> Disk["Client Persistence (Offline-Safe)"]
    Build["Vite Production Build (dist/)"] --> Cap["Capacitor Sync (npx cap sync android)"]
    Cap --> Android["Android Project (android/ — com.kindora.app)"]
    Android --> APK["Gradle assembleDebug → app-debug.apk"]
```

### Folder Structure

```text
kindora_mock/
├── android/                     # Native Capacitor Android project (com.kindora.app)
├── public/
│   └── manifest.webmanifest     # PWA / Android standalone manifest
├── src/
│   ├── assets/                  # Kindora SVG logo mark & asset exports
│   ├── components/              # Reusable UI components
│   │   ├── ActionCard.tsx
│   │   ├── BottomNavBar.tsx     # 5-tab Material 3 navigation bar
│   │   ├── ContextRequestsSection.tsx
│   │   ├── DailyTipCard.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── FavoritesSection.tsx
│   │   ├── FillBlankExercise.tsx
│   │   ├── InfoPanel.tsx
│   │   ├── PoliteModalsGuide.tsx
│   │   ├── PoliteQuiz.tsx
│   │   ├── PoliteRequestsSection.tsx
│   │   ├── SentenceGenerator.tsx
│   │   ├── SettingsSection.tsx
│   │   ├── SplashScreen.tsx
│   │   ├── StreakMilestones.tsx
│   │   ├── ToneComparison.tsx
│   │   ├── TopAppBar.tsx
│   │   └── VocabularySection.tsx
│   ├── data/                    # Structured lessons, modals, vocab, & quizzes
│   ├── pages/                   # Screen-level pages (Welcome, Auth, 5 Tabs)
│   ├── services/                # LocalStorage-backed domain services
│   │   ├── authService.ts       # User profile & session management
│   │   ├── favoritesService.ts  # Save/remove favorite polite sentences
│   │   ├── kindnessService.ts   # Streak & kindness activity logging
│   │   ├── progressService.ts   # Completed lessons & quiz attempt history
│   │   ├── settingsService.ts   # Dark mode & notification preferences
│   │   └── storageService.ts    # Safe JSON localStorage wrapper
│   ├── types/                   # Shared TypeScript interfaces & unions
│   ├── App.tsx                  # Screen & tab routing state
│   ├── App.css                  # Component & responsive Android layout styles
│   └── index.css                # Design tokens, typography, light/dark themes
├── ANDROID_BUILD.md             # Local Android SDK & APK build instructions
├── CHANGELOG.md                 # Release history (v0.1.0)
├── capacitor.config.ts          # Capacitor Android configuration
└── vite.config.ts               # Vite build configuration (base: './')
```

### Local Storage Persistence Keys

| Key | Service | Stored Data |
| --- | --- | --- |
| `kindora_user_v1` | `authService` | Registered/logged-in user `name`, `email`, and `createdAt` |
| `kindora_state_v1` | `kindnessService` | Active `streakCount` and recent logged kindness acts |
| `kindora_progress_v1` | `progressService` | `completedLessonIds`, `quizAttempts`, `bestQuizPercent`, `fillBlankBestPercent` |
| `kindora_favorites_v1` | `favoritesService` | Saved favorite polite request sentences with source & timestamp |
| `kindora_saved_vocab_v1` | `VocabularySection` | Bookmarked vocabulary phrase IDs |
| `kindora_settings_v1` | `settingsService` | `darkMode`, `dailyReminder`, `streakAlerts`, `lessonUpdates` |

---

## 3. End Users

Kindora is designed for a wide range of mobile-first learners who want practical, respectful communication skills in their pocket:

1. **College & University Students**
   - Asking professors for deadline extensions, clarifying complex topics, borrowing notes from classmates, and collaborating respectfully on group projects.
2. **Young Professionals & Workplace Teams**
   - Writing courteous follow-ups, requesting document reviews without creating pressure, asking for leave professionally, and inviting constructive feedback from mentors or peers.
3. **English & ESL Learners**
   - Understanding the real-world tone difference between **`Can`**, **`Could`**, **`Would`**, and **`May`**, practicing missing-word exercises, and building a searchable vocabulary list of ready-to-use polite phrases.
4. **Families, Friends & Everyday Communicators**
   - Handling everyday situations calmly—asking for help at home, requesting directions in public, speaking kindly with strangers, and building consistent daily gratitude and kindness habits.
5. **Educators & Soft-Skills Trainers**
   - Using Kindora's structured **Beginner → Intermediate → Advanced** lessons, formal vs. informal comparisons, and interactive quizzes as a lightweight mobile companion for communication workshops.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck, lint, and production build
npm run typecheck
npm run lint
npm run build

# Sync web build with Capacitor Android
npm run cap:sync
```

For building the Android debug APK (`android/app/build/outputs/apk/debug/app-debug.apk`), see [ANDROID_BUILD.md](./ANDROID_BUILD.md).
