import { ActionCard } from '../components'
import type { QuickActionItem } from '../types'

interface HomePageProps {
  quickActions: QuickActionItem[]
  onLogAct: () => void
  onSelectAction: (item: QuickActionItem) => void
}

export function HomePage({ quickActions, onLogAct, onSelectAction }: HomePageProps) {
  return (
    <>
      <section className="kd-hero" aria-labelledby="hero-title">
        <span className="kd-hero-eyebrow">Android-First Companion</span>
        <h2 id="hero-title" className="kd-hero-heading">
          Small acts of care, every single day.
        </h2>
        <p className="kd-hero-copy">
          Welcome to Kindora — built for thumb-friendly mobile flow, calm focus, and community
          connection.
        </p>
        <button type="button" className="kd-btn kd-btn-surface kd-hero-cta" onClick={onLogAct}>
          Log Today&apos;s Act
        </button>
      </section>

      <h2 className="kd-section-title">Quick Actions</h2>
      <section className="kd-quick-grid" aria-label="Quick actions">
        {quickActions.map((action) => (
          <ActionCard key={action.id} item={action} onPress={onSelectAction} />
        ))}
      </section>
    </>
  )
}
