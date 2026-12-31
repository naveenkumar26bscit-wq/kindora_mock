import { useEffect, useState } from 'react'
import { BottomNavBar, SplashScreen, TopAppBar } from './components'
import {
  ActivityPage,
  ExplorePage,
  HomePage,
  LoginPage,
  ProfilePage,
  ProgressPage,
  RegisterPage,
  WelcomePage,
} from './pages'
import {
  DEFAULT_QUICK_ACTIONS,
  applyTheme,
  clearUserProfile,
  loadKindoraState,
  loadSettings,
  loadUserProfile,
  logKindnessAct,
  type UserProfile,
} from './services'
import type { KindoraAppState, QuickActionItem, TabId } from './types'
import './App.css'

type ScreenMode = 'welcome' | 'register' | 'login' | 'app'

export function App() {
  const [screen, setScreen] = useState<ScreenMode>('welcome')
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const [appState, setAppState] = useState<KindoraAppState>(() => loadKindoraState())
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => loadUserProfile())
  const [showSplash, setShowSplash] = useState(true)
  const [splashExiting, setSplashExiting] = useState(false)

  useEffect(() => {
    applyTheme(loadSettings().darkMode)
    const exitTimer = window.setTimeout(() => setSplashExiting(true), 1600)
    const hideTimer = window.setTimeout(() => setShowSplash(false), 2050)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [activeTab, screen])

  const handleLogAct = (customTitle?: string) => {
    setAppState((current) => logKindnessAct(current, customTitle))
  }

  const handleSelectAction = (item: QuickActionItem) => {
    setActiveTab(item.targetTab)
  }

  const enterHome = (profile?: UserProfile) => {
    if (profile) setUserProfile(profile)
    setActiveTab('home')
    setScreen('app')
  }

  const handleLogout = () => {
    clearUserProfile()
    setUserProfile(null)
    setActiveTab('home')
    setScreen('welcome')
  }

  return (
    <>
      {showSplash && <SplashScreen isExiting={splashExiting} />}

      {screen === 'welcome' && (
        <WelcomePage
          onGetStarted={() => setScreen('register')}
          onLogin={() => setScreen('login')}
        />
      )}

      {screen === 'register' && (
        <RegisterPage
          onBack={() => setScreen('welcome')}
          onGoToLogin={() => setScreen('login')}
          onRegistered={enterHome}
        />
      )}

      {screen === 'login' && (
        <LoginPage
          onBack={() => setScreen('welcome')}
          onGoToRegister={() => setScreen('register')}
          onLoggedIn={enterHome}
        />
      )}

      {screen === 'app' && (
        <div className="kd-shell">
          <a href="#main-content" className="kd-skip-link">
            Skip to main content
          </a>
          <TopAppBar streakCount={appState.streakCount} />

          <main id="main-content" className="kd-main" tabIndex={-1}>
            {activeTab === 'home' && (
              <HomePage
                userName={userProfile?.name}
                streakCount={appState.streakCount}
                quickActions={DEFAULT_QUICK_ACTIONS}
                onLogAct={handleLogAct}
                onSelectAction={handleSelectAction}
                onOpenExplore={() => setActiveTab('learn')}
              />
            )}

            {activeTab === 'learn' && <ExplorePage />}

            {activeTab === 'practice' && (
              <ActivityPage streakCount={appState.streakCount} entries={appState.entries} />
            )}

            {activeTab === 'progress' && (
              <ProgressPage streakCount={appState.streakCount} entries={appState.entries} />
            )}

            {activeTab === 'profile' && <ProfilePage onLogout={handleLogout} />}
          </main>

          <BottomNavBar activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>
      )}
    </>
  )
}

export default App
