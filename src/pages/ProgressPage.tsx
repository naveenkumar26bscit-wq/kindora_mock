import { Award, BookOpenCheck, CheckCircle2, Flame, Target } from 'lucide-react'
import { InfoPanel, StreakMilestones } from '../components'
import { POLITE_LESSONS } from '../data'
import { loadProgress } from '../services'
import type { KindnessEntry } from '../types'

interface ProgressPageProps {
  streakCount: number
  entries: KindnessEntry[]
}

const TOTAL_LESSONS = POLITE_LESSONS.length + 3

export function ProgressPage({ streakCount, entries }: ProgressPageProps) {
  const progress = loadProgress()
  const completedCount = progress.completedLessonIds.length
  const percent = Math.min(100, Math.round((completedCount / TOTAL_LESSONS) * 100))

  return (
    <div className="kd-stack">
      <section className="kd-hero" aria-labelledby="prog-hero-title">
        <div className="kd-hero-top">
          <span className="kd-hero-eyebrow">Learning Progress</span>
          <span className="kd-hero-badge">{streakCount}d streak</span>
        </div>
        <h2 id="prog-hero-title" className="kd-hero-heading">
          {percent}% Overall Completion
        </h2>
        <p className="kd-hero-copy">
          {completedCount} of {TOTAL_LESSONS} lessons completed across Dashboard and Polite
          Requests.
        </p>
        <div
          className="kd-progress-track"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall learning progress"
        >
          <div className="kd-progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </section>

      <section className="kd-stat-grid" aria-label="Progress metrics">
        <div className="kd-stat-card">
          <span className="kd-stat-icon" aria-hidden="true">
            <Flame size={18} />
          </span>
          <span className="kd-stat-value">{streakCount}d</span>
          <span className="kd-stat-label">Active Streak</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon is-blue" aria-hidden="true">
            <BookOpenCheck size={18} />
          </span>
          <span className="kd-stat-value">{completedCount}</span>
          <span className="kd-stat-label">Lessons Done</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon is-blue" aria-hidden="true">
            <Award size={18} />
          </span>
          <span className="kd-stat-value">{progress.bestQuizPercent}%</span>
          <span className="kd-stat-label">Best Quiz</span>
        </div>
        <div className="kd-stat-card">
          <span className="kd-stat-icon" aria-hidden="true">
            <Target size={18} />
          </span>
          <span className="kd-stat-value">{progress.fillBlankBestPercent}%</span>
          <span className="kd-stat-label">Fill-Blank Best</span>
        </div>
      </section>

      <StreakMilestones streakCount={streakCount} />

      <InfoPanel
        title="Recent Quiz Attempts"
        description={
          progress.quizAttempts.length === 0
            ? 'Take a multiple-choice quiz in Practice to record your first score.'
            : `Showing your latest ${Math.min(5, progress.quizAttempts.length)} quiz scores.`
        }
      >
        {progress.quizAttempts.length > 0 && (
          <ul className="kd-entry-list" aria-label="Quiz attempt history">
            {progress.quizAttempts.slice(0, 5).map((attempt, idx) => (
              <li key={`${attempt.completedAt}-${idx}`} className="kd-entry-item kd-hero-top">
                <span className="kd-entry-title">
                  {attempt.score}/{attempt.total} correct
                </span>
                <span className="kd-pill-tag">{attempt.percent}%</span>
              </li>
            ))}
          </ul>
        )}
      </InfoPanel>

      <InfoPanel
        title="Logged Kindness Acts"
        description={`You have logged ${entries.length} ${entries.length === 1 ? 'act' : 'acts'} so far.`}
      >
        {entries.length > 0 && (
          <ul className="kd-entry-list" aria-label="Recent kindness acts">
            {entries.slice(0, 5).map((entry) => (
              <li key={entry.id} className="kd-entry-item kd-lesson-meta">
                <CheckCircle2 size={15} className="kd-ex-trophy" aria-hidden="true" />
                <span className="kd-entry-title">{entry.title}</span>
              </li>
            ))}
          </ul>
        )}
      </InfoPanel>
    </div>
  )
}
