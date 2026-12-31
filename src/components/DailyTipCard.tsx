import { useState } from 'react'
import { Lightbulb, RefreshCw } from 'lucide-react'

const DAILY_TIPS = [
  'Replace "Give me…" with "Could I please have…" to sound immediately warmer.',
  'Adding "when you have a moment" shows respect for the other person’s time.',
  'Use "May I…" for polite permission in formal meetings or classrooms.',
  'Start public requests with "Excuse me" to get attention calmly.',
  'A brief reason ("I’m on a call") makes requests easier for others to accept.',
  'End requests with "Thank you in advance" or a genuine "Thanks for considering it."',
]

export function DailyTipCard() {
  const [index, setIndex] = useState(() => new Date().getDate() % DAILY_TIPS.length)

  return (
    <section className="kd-tip-card" aria-label="Daily polite communication tip">
      <div className="kd-hero-top">
        <span className="kd-tip-label">
          <Lightbulb size={15} aria-hidden="true" />
          <span>Daily Tip</span>
        </span>
        <button
          type="button"
          className="kd-tip-next"
          aria-label="Show another tip"
          onClick={() => setIndex((prev) => (prev + 1) % DAILY_TIPS.length)}
        >
          <RefreshCw size={14} aria-hidden="true" />
          <span>Next</span>
        </button>
      </div>
      <p className="kd-tip-text">{DAILY_TIPS[index]}</p>
    </section>
  )
}
