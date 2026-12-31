import { useState } from 'react'
import {
  ContextRequestsSection,
  InfoPanel,
  PoliteRequestsSection,
  SentenceGenerator,
  ToneComparison,
  VocabularySection,
} from '../components'

type FilterId = 'All' | 'Nearby' | 'Online' | 'Daily'

interface CircleItem {
  id: string
  title: string
  subtitle: string
  category: Exclude<FilterId, 'All'>
}

const FILTERS: FilterId[] = ['All', 'Nearby', 'Online', 'Daily']

const CIRCLES: CircleItem[] = [
  { id: 'neighbors', title: 'Neighborhood Helpers', subtitle: 'Local errands & check-ins', category: 'Nearby' },
  { id: 'gratitude', title: 'Morning Gratitude', subtitle: '2-minute daily reflection', category: 'Daily' },
  { id: 'study', title: 'Peer Study Circle', subtitle: 'Kind encouragement online', category: 'Online' },
  { id: 'cleanup', title: 'Weekend Park Care', subtitle: 'Community outdoor meetup', category: 'Nearby' },
]

export function ExplorePage() {
  const [filter, setFilter] = useState<FilterId>('All')

  const visibleCircles =
    filter === 'All' ? CIRCLES : CIRCLES.filter((item) => item.category === filter)

  return (
    <div className="kd-stack">
      <InfoPanel
        title="Explore Kindora"
        description="Practice polite requests across three skill levels and browse community circles."
      />

      <SentenceGenerator />

      <PoliteRequestsSection />

      <ContextRequestsSection />

      <ToneComparison />

      <VocabularySection />

      <h2 className="kd-section-title">Community Circles</h2>
      <div className="kd-chip-row" role="tablist" aria-label="Filter circles">
        {FILTERS.map((item) => {
          const isSelected = filter === item
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`kd-chip ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          )
        })}
      </div>

      <section className="kd-stack" aria-label="Community circles">
        {visibleCircles.map((circle) => (
          <article key={circle.id} className="kd-list-card">
            <div className="kd-list-card-meta">
              <span className="kd-list-card-title">{circle.title}</span>
              <span className="kd-list-card-sub">{circle.subtitle}</span>
            </div>
            <span className="kd-pill-tag">{circle.category}</span>
          </article>
        ))}
      </section>
    </div>
  )
}
