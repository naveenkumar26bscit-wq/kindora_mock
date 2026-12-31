import { useEffect, useState } from 'react'
import { BottomNavBar, SplashScreen, TopAppBar } from './components'
import {
  ActivityPage,
  ExplorePage,
  HomePage,
  LoginPage,
  ProfilePage,
  RegisterPage,
  WelcomePage,
} from './pages'
import { DEFAULT_QUICK_ACTIONS, loadKindoraState, logKindnessAct } from './services'
import type { KindoraAppState, QuickActionItem, TabId } from './types'
import './App.css'

type ScreenMode = 'welcome' | 'register' | 'login' | 'app'

export function App() {
  const [screen, setScreen] = useState<ScreenMode>('welcome')
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const [appState, setAppState] = useState<KindoraAppState>(() => loadKindoraState())
  const [showSplash, setShowSplash] = useState(true)
  const [splashExiting, setSplashExiting] = useState(false)

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setSplashExiting(true), 1600)
    const hideTimer = window.setTimeout(() => setShowSplash(false), 2050)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  const handleLogAct = () => {
    setAppState((current) => logKindnessAct(current))
  }

  const handleSelectAction = (item: QuickActionItem) => {
    setActiveTab(item.targetTab)
  }

  const enterHome = () => {
    setActiveTab('home')
    setScreen('app')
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
          <TopAppBar streakCount={appState.streakCount} />

          <main className="kd-main">
            {activeTab === 'home' && (
              <HomePage
                quickActions={DEFAULT_QUICK_ACTIONS}
                onLogAct={handleLogAct}
                onSelectAction={handleSelectAction}
              />
            )}

            {activeTab === 'explore' && <ExplorePage />}

            {activeTab === 'activity' && (
              <ActivityPage streakCount={appState.streakCount} entries={appState.entries} />
            )}

            {activeTab === 'profile' && <ProfilePage />}
          </main>

          <BottomNavBar activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>
      )}
    </>
  )
}

export default App
