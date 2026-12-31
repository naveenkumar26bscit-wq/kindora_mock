import { useState, type ComponentType } from 'react'
import {
  BookOpen,
  Compass,
  HeartHandshake,
  Home,
  Sparkles,
  Target,
  User,
  Users,
} from 'lucide-react'
import './App.css'

type TabId = 'home' | 'explore' | 'activity' | 'profile'

interface IconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

interface NavItem {
  id: TabId
  label: string
  Icon: ComponentType<IconProps>
}

interface QuickAction {
  id: string
  Icon: ComponentType<IconProps>
  title: string
  sub: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'explore', label: 'Explore', Icon: Compass },
  { id: 'activity', label: 'Activity', Icon: Sparkles },
  { id: 'profile', label: 'Profile', Icon: User },
]

const QUICK_ACTIONS: QuickAction[] = [
  { id: 'checkin', Icon: HeartHandshake, title: 'Daily Check-In', sub: 'Log a mindful moment' },
  { id: 'circles', Icon: Users, title: 'Local Circles', sub: 'Connect nearby' },
  { id: 'goals', Icon: Target, title: 'Kindness Goals', sub: '3 active habits' },
  { id: 'journal', Icon: BookOpen, title: 'Reflections', sub: 'Private notes' },
]

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const [streakCount, setStreakCount] = useState<number>(1)

  return (
    <div className="kd-shell">
      <header className="kd-topbar">
        <div className="kd-brand">
          <div className="kd-brand-badge" aria-hidden="true">
            K
          </div>
          <h1 className="kd-brand-title">Kindora</h1>
        </div>
        <span className="kd-status-chip" aria-label="Current kindness streak">
          {streakCount}d streak
        </span>
      </header>

      <main className="kd-main">
        {activeTab === 'home' && (
          <>
            <section className="kd-hero" aria-labelledby="hero-title">
              <span className="kd-hero-eyebrow">Android-First Companion</span>
              <h2 id="hero-title" className="kd-hero-heading">
                Small acts of care, every single day.
              </h2>
              <p className="kd-hero-copy">
                Welcome to Kindora — built for thumb-friendly mobile flow, calm focus, and
                community connection.
              </p>
              <button
                type="button"
                className="kd-hero-cta"
                onClick={() => setStreakCount((count) => count + 1)}
              >
                Log Today&apos;s Act
              </button>
            </section>

            <h2 className="kd-section-title">Quick Actions</h2>
            <section className="kd-quick-grid" aria-label="Quick actions">
              {QUICK_ACTIONS.map(({ id, Icon, title, sub }) => (
                <button
                  key={id}
                  type="button"
                  className="kd-card"
                  onClick={() => setActiveTab('explore')}
                >
                  <span className="kd-card-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <span className="kd-card-title">{title}</span>
                  <span className="kd-card-sub">{sub}</span>
                </button>
              ))}
            </section>
          </>
        )}

        {activeTab === 'explore' && (
          <section className="kd-panel">
            <h2>Explore Kindora</h2>
            <p>
              Discover community circles, guided kindness prompts, and local initiatives tailored
              for mobile on-the-go participation.
            </p>
          </section>
        )}

        {activeTab === 'activity' && (
          <section className="kd-panel">
            <h2>Your Activity</h2>
            <p>
              You have logged {streakCount} {streakCount === 1 ? 'act' : 'acts'} of kindness in
              this session. Keep the momentum going!
            </p>
          </section>
        )}

        {activeTab === 'profile' && (
          <section className="kd-panel">
            <h2>Profile &amp; Preferences</h2>
            <p>
              Kindora v0.1.0 — Responsive Android-first shell built with React, TypeScript, Vite,
              and CSS.
            </p>
          </section>
        )}
      </main>

      <nav className="kd-bottom-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id
          return (
            <button
              key={id}
              type="button"
              className={`kd-nav-item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveTab(id)}
            >
              <span className="kd-nav-pill" aria-hidden="true">
                <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} />
              </span>
              <span>{label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default App
