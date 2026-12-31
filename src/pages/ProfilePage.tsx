import { useState } from 'react'
import { FavoritesSection, InfoPanel } from '../components'
import { readStorage, writeStorage } from '../services'

interface Preferences {
  reminders: boolean
  haptics: boolean
  compactMode: boolean
}

const PREFS_KEY = 'kindora_prefs_v1'

const DEFAULT_PREFS: Preferences = {
  reminders: true,
  haptics: true,
  compactMode: false,
}

export function ProfilePage() {
  const [prefs, setPrefs] = useState<Preferences>(() =>
    readStorage<Preferences>(PREFS_KEY, DEFAULT_PREFS),
  )

  const togglePref = (key: keyof Preferences) => {
    setPrefs((current) => {
      const next = { ...current, [key]: !current[key] }
      writeStorage(PREFS_KEY, next)
      return next
    })
  }

  return (
    <div className="kd-stack">
      <InfoPanel
        title="Profile & Preferences"
        description="Customize your Android-first Kindora experience."
      >
        <div className="kd-entry-list">
          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={prefs.reminders}
            onClick={() => togglePref('reminders')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Daily Reminders</span>
              <span className="kd-list-card-sub">Gentle nudge to log one act</span>
            </div>
            <span className={`kd-pref-toggle ${prefs.reminders ? 'is-on' : ''}`} aria-hidden="true">
              <span className="kd-pref-thumb" />
            </span>
          </button>

          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={prefs.haptics}
            onClick={() => togglePref('haptics')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Touch Feedback</span>
              <span className="kd-list-card-sub">Responsive press animations</span>
            </div>
            <span className={`kd-pref-toggle ${prefs.haptics ? 'is-on' : ''}`} aria-hidden="true">
              <span className="kd-pref-thumb" />
            </span>
          </button>

          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={prefs.compactMode}
            onClick={() => togglePref('compactMode')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Compact Cards</span>
              <span className="kd-list-card-sub">Fit more on smaller screens</span>
            </div>
            <span className={`kd-pref-toggle ${prefs.compactMode ? 'is-on' : ''}`} aria-hidden="true">
              <span className="kd-pref-thumb" />
            </span>
          </button>
        </div>
      </InfoPanel>

      <FavoritesSection />

      <InfoPanel
        title="About Kindora"
        description="v0.1.0 — Responsive Android-first app built with React, TypeScript, Vite, and CSS."
      />
    </div>
  )
}
