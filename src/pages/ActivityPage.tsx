import { useState } from 'react'
import { FillBlankExercise, InfoPanel, PoliteQuiz } from '../components'
import type { KindnessEntry } from '../types'

type PracticeMode = 'fill' | 'quiz'

interface ActivityPageProps {
  streakCount: number
  entries: KindnessEntry[]
}

export function ActivityPage({ streakCount, entries }: ActivityPageProps) {
  const [mode, setMode] = useState<PracticeMode>('fill')

  return (
    <div className="kd-stack">
      <section className="kd-stat-grid" aria-label="Activity summary">
        <div className="kd-stat-card">
          <span className="kd-stat-value">{streakCount}d</span>
          <span className="kd-stat-label">Current Streak</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-value">{entries.length}</span>
          <span className="kd-stat-label">Logged Acts</span>
        </div>
      </section>

      <div className="kd-context-tabs" role="tablist" aria-label="Practice mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'fill'}
          className={`kd-context-tab ${mode === 'fill' ? 'is-selected' : ''}`}
          onClick={() => setMode('fill')}
        >
          Fill in the Blank
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'quiz'}
          className={`kd-context-tab ${mode === 'quiz' ? 'is-selected' : ''}`}
          onClick={() => setMode('quiz')}
        >
          Multiple Choice
        </button>
      </div>

      {mode === 'fill' ? <FillBlankExercise /> : <PoliteQuiz />}

      <InfoPanel
        title="Your Activity"
        description={`You have logged ${streakCount} ${streakCount === 1 ? 'act' : 'acts'} of kindness. Keep the momentum going!`}
      >
        {entries.length > 0 && (
          <ul className="kd-entry-list" aria-label="Recent kindness activity">
            {entries.slice(0, 6).map((entry) => (
              <li key={entry.id} className="kd-entry-item">
                <span className="kd-entry-title">{entry.title}</span>
              </li>
            ))}
          </ul>
        )}
      </InfoPanel>
    </div>
  )
}
