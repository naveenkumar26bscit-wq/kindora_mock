import { Award, BookOpenCheck, Heart, Mail, Target } from 'lucide-react'
import { FavoritesSection, SettingsSection } from '../components'
import { POLITE_LESSONS } from '../data'
import { loadFavorites, loadProgress, loadUserProfile } from '../services'

interface ProfilePageProps {
  onLogout: () => void
}

const TOTAL_TRACKED_LESSONS = POLITE_LESSONS.length + 3

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'K'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function ProfilePage({ onLogout }: ProfilePageProps) {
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

      <SettingsSection onLogout={onLogout} />
    </div>
  )
}
