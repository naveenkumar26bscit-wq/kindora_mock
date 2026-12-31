import { useState } from 'react'
import { Briefcase, Coffee, GraduationCap, Home } from 'lucide-react'
import { CONTEXT_REQUEST_PAIRS, REQUEST_CONTEXTS, type RequestContextId } from '../data'

const CONTEXT_ICON: Record<RequestContextId, typeof Home> = {
  College: GraduationCap,
  Home,
  Workplace: Briefcase,
  'Daily Life': Coffee,
}

export function ContextRequestsSection() {
  const [selectedContext, setSelectedContext] = useState<RequestContextId>('College')

  const pairs = CONTEXT_REQUEST_PAIRS.filter((pair) => pair.context === selectedContext)

  return (
    <section className="kd-stack" aria-labelledby="context-requests-heading">
      <div className="kd-section-head">
        <h2 id="context-requests-heading" className="kd-section-title">
          Formal vs Informal Requests
        </h2>
      </div>

      <div className="kd-context-tabs" role="tablist" aria-label="Request contexts">
        {REQUEST_CONTEXTS.map((context) => {
          const Icon = CONTEXT_ICON[context]
          const isSelected = selectedContext === context
          return (
            <button
              key={context}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`kd-context-tab ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedContext(context)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{context}</span>
            </button>
          )
        })}
      </div>

      <div className="kd-stack" role="tabpanel">
        {pairs.map((pair) => (
          <article key={pair.id} className="kd-compare-card">
            <h3 className="kd-compare-situation">{pair.situation}</h3>

            <div className="kd-compare-block is-formal">
              <span className="kd-compare-label is-formal">Formal</span>
              <p className="kd-compare-text">&ldquo;{pair.formal}&rdquo;</p>
            </div>

            <div className="kd-compare-block is-informal">
              <span className="kd-compare-label is-informal">Informal</span>
              <p className="kd-compare-text">&ldquo;{pair.informal}&rdquo;</p>
            </div>

            <p className="kd-compare-note">{pair.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
