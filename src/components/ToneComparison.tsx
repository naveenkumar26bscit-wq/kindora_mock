import { ArrowRight } from 'lucide-react'

const REWRITES = [
  { id: 'r1', direct: 'Send me the file.', polite: 'Could you please send me the file when you can?' },
  { id: 'r2', direct: 'Explain this again.', polite: 'Would you mind explaining this part once more?' },
  { id: 'r3', direct: 'Move aside.', polite: 'Excuse me, may I get past you for a moment?' },
  { id: 'r4', direct: 'Give me more time.', polite: 'Would it be possible to have a little extra time?' },
]

export function ToneComparison() {
  return (
    <section className="kd-panel kd-stack" aria-labelledby="tone-compare-title">
      <h2 id="tone-compare-title" className="kd-profile-section-title">
        Direct vs Polite Rewrites
      </h2>
      <p>Quick swaps that turn blunt requests into respectful, everyday phrases.</p>

      <div className="kd-stack">
        {REWRITES.map((item) => (
          <div key={item.id} className="kd-rewrite-row">
            <span className="kd-rewrite-direct">{item.direct}</span>
            <ArrowRight size={14} className="kd-rewrite-arrow" aria-hidden="true" />
            <span className="kd-rewrite-polite">{item.polite}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
