import { useEffect, useState } from 'react'
import { BottomNavBar, SplashScreen, TopAppBar } from './components'
import { ActivityPage, ExplorePage, HomePage, ProfilePage } from './pages'
import { DEFAULT_QUICK_ACTIONS, loadKindoraState, logKindnessAct } from './services'
import type { KindoraAppState, QuickActionItem, TabId } from './types'
import './App.css'

export function App() {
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
    </>
  )
}

export default App
