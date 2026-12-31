import { useState } from 'react'
import { Bell, Info, LogOut, Moon, RotateCcw, Sun } from 'lucide-react'
import {
  applyTheme,
  loadSettings,
  resetProgress,
  saveSettings,
  type KindoraSettings,
} from '../services'

interface SettingsSectionProps {
  onLogout: () => void
}

export function SettingsSection({ onLogout }: SettingsSectionProps) {
  const [settings, setSettings] = useState<KindoraSettings>(() => loadSettings())
  const [resetDone, setResetDone] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const handleConfirmReset = () => {
    resetProgress()
    setConfirmReset(false)
    setResetDone(true)
    window.setTimeout(() => setResetDone(false), 2400)
  }

  const updateSetting = (key: keyof KindoraSettings) => {
    setSettings((current) => {
      const next = { ...current, [key]: !current[key] }
      saveSettings(next)
      if (key === 'darkMode') {
        applyTheme(next.darkMode)
      }
      return next
    })
  }

  return (
    <section className="kd-panel kd-stack" aria-labelledby="settings-heading">
      <h2 id="settings-heading" className="kd-profile-section-title">
        Settings
      </h2>

      <div className="kd-stack">
        <button
          type="button"
          className="kd-pref-row"
          role="switch"
          aria-checked={settings.darkMode}
          onClick={() => updateSetting('darkMode')}
        >
          <div className="kd-list-card-meta">
            <span className="kd-list-card-title kd-inline-icon">
              {settings.darkMode ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
              <span>Dark Mode</span>
            </span>
            <span className="kd-list-card-sub">
              {settings.darkMode ? 'Midnight purple theme active' : 'Light purple & blue theme'}
            </span>
          </div>
          <span className={`kd-pref-toggle ${settings.darkMode ? 'is-on' : ''}`} aria-hidden="true">
            <span className="kd-pref-thumb" />
          </span>
        </button>

        <div className="kd-settings-group">
          <span className="kd-gen-label kd-inline-icon">
            <Bell size={14} aria-hidden="true" />
            <span>Notification Preferences</span>
          </span>

          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={settings.dailyReminder}
            onClick={() => updateSetting('dailyReminder')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Daily Reminder</span>
              <span className="kd-list-card-sub">Gentle nudge to log a polite request</span>
            </div>
            <span
              className={`kd-pref-toggle ${settings.dailyReminder ? 'is-on' : ''}`}
              aria-hidden="true"
            >
              <span className="kd-pref-thumb" />
            </span>
          </button>

          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={settings.streakAlerts}
            onClick={() => updateSetting('streakAlerts')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Streak Alerts</span>
              <span className="kd-list-card-sub">Keep your kindness streak active</span>
            </div>
            <span
              className={`kd-pref-toggle ${settings.streakAlerts ? 'is-on' : ''}`}
              aria-hidden="true"
            >
              <span className="kd-pref-thumb" />
            </span>
          </button>

          <button
            type="button"
            className="kd-pref-row"
            role="switch"
            aria-checked={settings.lessonUpdates}
            onClick={() => updateSetting('lessonUpdates')}
          >
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">Lesson Updates</span>
              <span className="kd-list-card-sub">Alerts for new polite phrases &amp; quizzes</span>
            </div>
            <span
              className={`kd-pref-toggle ${settings.lessonUpdates ? 'is-on' : ''}`}
              aria-hidden="true"
            >
              <span className="kd-pref-thumb" />
            </span>
          </button>
        </div>

        <div className="kd-settings-group">
          <span className="kd-gen-label kd-inline-icon">
            <Info size={14} aria-hidden="true" />
            <span>App Information</span>
          </span>
          <div className="kd-info-row">
            <span>App Name</span>
            <strong>Kindora</strong>
          </div>
          <div className="kd-info-row">
            <span>Version</span>
            <strong>0.1.0</strong>
          </div>
          <div className="kd-info-row">
            <span>Platform</span>
            <strong>Android-First</strong>
          </div>
        </div>

        {confirmReset ? (
          <div className="kd-info-row">
            <span>Clear all lesson &amp; quiz progress?</span>
            <div className="kd-fav-actions">
              <button
                type="button"
                className="kd-link-subtle"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
              <button type="button" className="kd-link-subtle" onClick={handleConfirmReset}>
                Confirm
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="kd-btn kd-btn-secondary kd-btn-block"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{resetDone ? 'Progress Reset!' : 'Reset Learning Progress'}</span>
          </button>
        )}

        <button type="button" className="kd-btn kd-btn-danger kd-btn-block" onClick={onLogout}>
          <LogOut size={18} aria-hidden="true" />
          <span>Log Out</span>
        </button>
      </div>
    </section>
  )
}
