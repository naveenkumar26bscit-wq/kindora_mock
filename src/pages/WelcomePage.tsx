import { ArrowRight, HeartHandshake, LogIn, Sparkles, Users } from 'lucide-react'
import { kindoraMark } from '../assets'

interface WelcomePageProps {
  onGetStarted: () => void
  onLogin: () => void
}

const HIGHLIGHTS = [
  {
    id: 'daily',
    Icon: HeartHandshake,
    title: 'Daily Kindness Habits',
    sub: 'Log small meaningful acts in seconds',
  },
  {
    id: 'circles',
    Icon: Users,
    title: 'Warm Community Circles',
    sub: 'Connect with local and online groups',
  },
  {
    id: 'streaks',
    Icon: Sparkles,
    title: 'Calm Progress Tracking',
    sub: 'Build steady streaks without pressure',
  },
]

export function WelcomePage({ onGetStarted, onLogin }: WelcomePageProps) {
  return (
    <div className="kd-welcome">
      <div className="kd-welcome-visual" aria-hidden="true">
        <div className="kd-welcome-halo" />
        <img src={kindoraMark} alt="" className="kd-welcome-logo" />
      </div>

      <section className="kd-welcome-body" aria-labelledby="welcome-title">
        <span className="kd-welcome-eyebrow">Android-First Companion</span>
        <h1 id="welcome-title" className="kd-welcome-title">
          Welcome to Kindora
        </h1>
        <p className="kd-welcome-copy">
          A calm, modern space to practice kindness, grow mindful habits, and stay connected with
          your community.
        </p>

        <ul className="kd-welcome-features" aria-label="Key features">
          {HIGHLIGHTS.map(({ id, Icon, title, sub }) => (
            <li key={id} className="kd-welcome-feature">
              <span className="kd-welcome-feature-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={2} />
              </span>
              <span className="kd-list-card-meta">
                <span className="kd-list-card-title">{title}</span>
                <span className="kd-list-card-sub">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="kd-welcome-actions">
        <button type="button" className="kd-btn kd-btn-primary kd-btn-block" onClick={onGetStarted}>
          <span>Get Started</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="kd-btn kd-btn-secondary kd-btn-block" onClick={onLogin}>
          <LogIn size={18} aria-hidden="true" />
          <span>Log In</span>
        </button>
      </footer>
    </div>
  )
}
