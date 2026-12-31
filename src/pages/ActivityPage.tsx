import { useState } from 'react'
import { FillBlankExercise, InfoPanel, PoliteQuiz } from '../components'
import { loadProgress } from '../services'
import type { KindnessEntry } from '../types'

type PracticeMode = 'fill' | 'quiz'

interface ActivityPageProps {
  streakCount: number
  entries: KindnessEntry[]
}

export function ActivityPage({ streakCount, entries }: ActivityPageProps) {
  const [mode, setMode] = useState<PracticeMode>('fill')
  const progress = loadProgress()

  return (
    <div className="kd-stack">
      <section className="kd-stat-grid" aria-label="Activity summary">
        <div className="kd-stat-card">
          <span className="kd-stat-value">{streakCount}d</span>
          <span className="kd-stat-label">Current Streak</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-value">{progress.completedLessonIds.length}</span>
          <span className="kd-stat-label">Lessons Done</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-value">{progress.bestQuizPercent}%</span>
          <span className="kd-stat-label">Best Quiz</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-value">{progress.quizAttempts.length}</span>
          <span className="kd-stat-label">Quiz Attempts</span>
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
        description={`You have logged ${streakCount} ${streakCount === 1 ? 'act' : 'acts'} of kindness and completed ${progress.completedLessonIds.length} saved lessons.`}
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
