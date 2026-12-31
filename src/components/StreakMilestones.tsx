import { Award } from 'lucide-react'

interface StreakMilestonesProps {
  streakCount: number
}

const MILESTONES = [
  { days: 1, label: 'First Step' },
  { days: 3, label: 'Warm Habit' },
  { days: 7, label: 'Kind Week' },
  { days: 14, label: 'Steady Glow' },
  { days: 30, label: 'Kindness Pro' },
]

export function StreakMilestones({ streakCount }: StreakMilestonesProps) {
  return (
    <section className="kd-panel kd-stack" aria-labelledby="milestones-title">
      <div className="kd-hero-top">
        <h3 id="milestones-title" className="kd-profile-section-title">
          Streak Milestones
        </h3>
        <span className="kd-pill-tag">{streakCount}d active</span>
      </div>

      <div className="kd-milestone-row" aria-label="Streak badges">
        {MILESTONES.map((item) => {
          const unlocked = streakCount >= item.days
          return (
            <div
              key={item.days}
              className={`kd-milestone ${unlocked ? 'is-unlocked' : ''}`}
              aria-label={`${item.label} (${item.days} days) — ${unlocked ? 'unlocked' : 'locked'}`}
            >
              <Award size={18} aria-hidden="true" />
              <span className="kd-milestone-days">{item.days}d</span>
              <span className="kd-milestone-lbl">{item.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
