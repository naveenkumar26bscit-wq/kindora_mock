import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { MODAL_GUIDE, type ModalGuideItem } from '../data'

export function PoliteModalsGuide() {
  const [selectedId, setSelectedId] = useState<ModalGuideItem['id']>('could')

  const activeItem = MODAL_GUIDE.find((item) => item.id === selectedId) ?? MODAL_GUIDE[0]

  return (
    <section className="kd-modal-guide" aria-labelledby="modal-guide-title">
      <div className="kd-section-head">
        <h3 id="modal-guide-title" className="kd-modal-guide-title">
          <Lightbulb size={16} aria-hidden="true" />
          <span>Quick Guide: Could, Would, Can &amp; May</span>
        </h3>
      </div>

      <div className="kd-modal-tabs" role="tablist" aria-label="Polite request words">
        {MODAL_GUIDE.map((item) => {
          const isSelected = item.id === selectedId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`kd-modal-tab ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.word}
            </button>
          )
        })}
      </div>

      <div className="kd-modal-card" role="tabpanel">
        <div className="kd-hero-top">
          <span className="kd-modal-word">{activeItem.word}</span>
          <span className="kd-pill-tag">{activeItem.tone}</span>
        </div>

        <p className="kd-modal-desc">{activeItem.whenToUse}</p>

        <div className="kd-modal-pattern">
          <span className="kd-modal-pattern-label">Pattern</span>
          <code>{activeItem.pattern}</code>
        </div>

        <ul className="kd-modal-examples" aria-label={`Examples using ${activeItem.word}`}>
          {activeItem.examples.map((example) => (
            <li key={example.sentence} className="kd-modal-example">
              <span className="kd-modal-sit">{example.situation}</span>
              <span>&ldquo;{example.sentence}&rdquo;</span>
            </li>
          ))}
        </ul>

        <p className="kd-modal-scale">Casual → Formal: Can → Could → Would → May</p>
      </div>
    </section>
  )
}
