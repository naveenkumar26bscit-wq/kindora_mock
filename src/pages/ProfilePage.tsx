import { useState } from 'react'
import { Award, BookOpenCheck, Heart, Mail, Target } from 'lucide-react'
import { FavoritesSection, InfoPanel } from '../components'
import { POLITE_LESSONS } from '../data'
import {
  loadFavorites,
  loadProgress,
  loadUserProfile,
  readStorage,
  writeStorage,
} from '../services'

interface Preferences {
  reminders: boolean
  haptics: boolean
  compactMode: boolean
}

const PREFS_KEY = 'kindora_prefs_v1'
const TOTAL_TRACKED_LESSONS = POLITE_LESSONS.length + 3

const DEFAULT_PREFS: Preferences = {
  reminders: true,
  haptics: true,
  compactMode: false,
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'K'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function ProfilePage() {
  const [prefs, setPrefs] = useState<Preferences>(() =>
    readStorage<Preferences>(PREFS_KEY, DEFAULT_PREFS),
  )

  const user = loadUserProfile()
  const progress = loadProgress()
  const favoritesCount = loadFavorites().length

  const displayName = user?.name || 'Kindora Learner'
  const displayEmail = user?.email || 'No email saved yet'
  const completedCount = progress.completedLessonIds.length
  const overallPercent = Math.min(
    100,
    Math.round((completedCount / TOTAL_TRACKED_LESSONS) * 100),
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
      <section className="kd-profile-card" aria-label="User profile">
        <div className="kd-profile-avatar" aria-hidden="true">
          {getInitials(displayName)}
        </div>
        <div className="kd-profile-meta">
          <h2 className="kd-profile-name">{displayName}</h2>
          <p className="kd-profile-email">
            <Mail size={14} aria-hidden="true" />
            <span>{displayEmail}</span>
          </p>
        </div>
      </section>

      <section className="kd-stat-grid" aria-label="Learning statistics">
        <div className="kd-stat-card">
          <span className="kd-stat-icon" aria-hidden="true">
            <BookOpenCheck size={18} />
          </span>
          <span className="kd-stat-value">{completedCount}</span>
          <span className="kd-stat-label">Completed Lessons</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon is-blue" aria-hidden="true">
            <Award size={18} />
          </span>
          <span className="kd-stat-value">{progress.bestQuizPercent}%</span>
          <span className="kd-stat-label">Best Quiz Score</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon is-blue" aria-hidden="true">
            <Target size={18} />
          </span>
          <span className="kd-stat-value">{progress.quizAttempts.length}</span>
          <span className="kd-stat-label">Quiz Attempts</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon" aria-hidden="true">
            <Heart size={18} />
          </span>
          <span className="kd-stat-value">{favoritesCount}</span>
          <span className="kd-stat-label">Saved Favorites</span>
        </div>
      </section>

      <section className="kd-panel kd-stack" aria-label="Overall learning progress">
        <div className="kd-hero-top">
          <h3 className="kd-profile-section-title">Overall Progress</h3>
          <span className="kd-pill-tag">{overallPercent}%</span>
        </div>
        <div
          className="kd-ex-progress"
          role="progressbar"
          aria-valuenow={overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall lesson progress"
        >
          <div className="kd-ex-progress-fill" style={{ width: `${overallPercent}%` }} />
        </div>
        <p className="kd-card-sub">
          {completedCount} of {TOTAL_TRACKED_LESSONS} lessons completed • Fill-in-the-blank best:{' '}
          {progress.fillBlankBestPercent}%
        </p>
      </section>

      <FavoritesSection />

      <InfoPanel
        title="Preferences"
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

      <InfoPanel
        title="About Kindora"
        description="v0.1.0 — Responsive Android-first app built with React, TypeScript, Vite, and CSS."
      />
    </div>
  )
}
