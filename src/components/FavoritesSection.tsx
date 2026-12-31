import { useState, type FormEvent } from 'react'
import { Check, Copy, Heart, Plus, Trash2 } from 'lucide-react'
import { addFavorite, loadFavorites, removeFavorite, type FavoriteSentence } from '../services'

export function FavoritesSection() {
  const [favorites, setFavorites] = useState<FavoriteSentence[]>(() => loadFavorites())
  const [customText, setCustomText] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!customText.trim()) return
    setFavorites(addFavorite(customText, 'Custom'))
    setCustomText('')
  }

  const handleRemove = (id: string) => {
    setFavorites(removeFavorite(id))
  }

  const handleCopy = async (item: FavoriteSentence) => {
    try {
      await navigator.clipboard.writeText(item.text)
    } catch {
      // Clipboard API may be unavailable in restricted WebViews.
    }
    setCopiedId(item.id)
    window.setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1600)
  }

  return (
    <section className="kd-panel kd-stack" aria-labelledby="favorites-heading">
      <div className="kd-hero-top">
        <h2 id="favorites-heading" className="kd-section-title kd-gen-heading">
          <Heart size={17} aria-hidden="true" />
          <span>Favorite Sentences</span>
        </h2>
        <span className="kd-pill-tag">{favorites.length} saved</span>
      </div>

      <form className="kd-fav-form" onSubmit={handleAdd}>
        <div className="kd-input-wrap kd-fav-input-wrap">
          <input
            type="text"
            className="kd-input"
            placeholder="Add your own polite phrase…"
            aria-label="Custom polite request sentence"
            value={customText}
            onChange={(event) => setCustomText(event.target.value)}
          />
        </div>
        <button
          type="submit"
          className="kd-btn kd-btn-primary kd-fav-add-btn"
          aria-label="Save sentence"
          disabled={!customText.trim()}
        >
          <Plus size={18} aria-hidden="true" />
          <span>Save</span>
        </button>
      </form>

      {favorites.length === 0 ? (
        <p className="kd-fav-empty">
          No favorites yet. Tap the heart button in the Sentence Generator or Polite Requests to
          save sentences here.
        </p>
      ) : (
        <ul className="kd-entry-list" aria-label="Saved favorite sentences">
          {favorites.map((item) => {
            const isCopied = copiedId === item.id
            return (
              <li key={item.id} className="kd-fav-item">
                <div className="kd-fav-body">
                  <span className="kd-fav-source">{item.source}</span>
                  <p className="kd-fav-text">&ldquo;{item.text}&rdquo;</p>
                </div>
                <div className="kd-fav-actions">
                  <button
                    type="button"
                    className="kd-bookmark-btn"
                    aria-label={`Copy ${item.text}`}
                    onClick={() => handleCopy(item)}
                  >
                    {isCopied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                  <button
                    type="button"
                    className="kd-bookmark-btn kd-remove-btn"
                    aria-label={`Remove ${item.text}`}
                    onClick={() => handleRemove(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
