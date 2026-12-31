import { useEffect, useState } from 'react'
import { BottomNavBar, InfoPanel, SplashScreen, TopAppBar } from './components'
import { ActivityPage, ExplorePage, HomePage, ProfilePage, WelcomePage } from './pages'
import { DEFAULT_QUICK_ACTIONS, loadKindoraState, logKindnessAct } from './services'
import type { KindoraAppState, QuickActionItem, TabId } from './types'
import './App.css'

type ScreenMode = 'welcome' | 'login' | 'app'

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

  return (
    <>
      {showSplash && <SplashScreen isExiting={splashExiting} />}

      {screen === 'welcome' && (
        <WelcomePage
          onGetStarted={() => {
            setActiveTab('home')
            setScreen('app')
          }}
          onLogin={() => setScreen('login')}
        />
      )}

      {screen === 'login' && (
        <div className="kd-welcome">
          <div className="kd-stack">
            <InfoPanel
              title="Log In to Kindora"
              description="Authentication screen is ready for the next step. Continue to explore the app or return to welcome."
            />
            <button
              type="button"
              className="kd-btn kd-btn-primary kd-btn-block"
              onClick={() => {
                setActiveTab('home')
                setScreen('app')
              }}
            >
              Continue to Home
            </button>
            <button
              type="button"
              className="kd-btn kd-btn-secondary kd-btn-block"
              onClick={() => setScreen('welcome')}
            >
              Back to Welcome
            </button>
          </div>
        </div>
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
