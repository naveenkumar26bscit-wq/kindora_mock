import { useState } from 'react'
import { Bookmark, BookText, Search } from 'lucide-react'
import { VOCABULARY_ITEMS, VOCAB_CATEGORIES, type VocabCategory } from '../data'
import { readStorage, writeStorage } from '../services'

type FilterId = 'All' | VocabCategory

const SAVED_KEY = 'kindora_saved_vocab_v1'
const FILTERS: FilterId[] = ['All', ...VOCAB_CATEGORIES]

export function VocabularySection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<FilterId>('All')
  const [savedIds, setSavedIds] = useState<string[]>(() => readStorage<string[]>(SAVED_KEY, []))

  const normalizedQuery = query.trim().toLowerCase()

  const visibleItems = VOCABULARY_ITEMS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category
    const matchesQuery =
      !normalizedQuery ||
      item.phrase.toLowerCase().includes(normalizedQuery) ||
      item.meaning.toLowerCase().includes(normalizedQuery) ||
      item.example.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesQuery
  })

  const toggleSaved = (id: string) => {
    setSavedIds((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      writeStorage(SAVED_KEY, next)
      return next
    })
  }

  return (
    <section className="kd-stack" aria-labelledby="vocab-heading">
      <div className="kd-section-head">
        <h2 id="vocab-heading" className="kd-section-title">
          Useful Vocabulary
        </h2>
        <span className="kd-section-meta">
          <BookText size={14} aria-hidden="true" />
          {savedIds.length} saved
        </span>
      </div>

      <div className="kd-input-wrap">
        <Search size={18} className="kd-input-icon" aria-hidden="true" />
        <input
          type="search"
          className="kd-input"
          placeholder="Search phrases or meanings…"
          aria-label="Search polite request vocabulary"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="kd-chip-row" role="tablist" aria-label="Vocabulary categories">
        {FILTERS.map((item) => {
          const isSelected = category === item
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`kd-chip ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          )
        })}
      </div>

      {visibleItems.length === 0 ? (
        <div className="kd-panel">
          <p>No phrases match &ldquo;{query}&rdquo;. Try another keyword or category.</p>
        </div>
      ) : (
        <div className="kd-stack">
          {visibleItems.map((item) => {
            const isSaved = savedIds.includes(item.id)
            return (
              <article key={item.id} className="kd-vocab-card">
                <div className="kd-hero-top">
                  <span className="kd-pill-tag">{item.category}</span>
                  <button
                    type="button"
                    className={`kd-bookmark-btn ${isSaved ? 'is-saved' : ''}`}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove ${item.phrase} from saved` : `Save ${item.phrase}`}
                    onClick={() => toggleSaved(item.id)}
                  >
                    <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <h3 className="kd-vocab-phrase">{item.phrase}</h3>
                <p className="kd-vocab-meaning">{item.meaning}</p>
                <p className="kd-vocab-example">&ldquo;{item.example}&rdquo;</p>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
