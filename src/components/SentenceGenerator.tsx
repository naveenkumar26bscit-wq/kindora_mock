import { useState } from 'react'
import { Check, Copy, Heart, Shuffle, Sparkles } from 'lucide-react'
import { REQUEST_CONTEXTS, type RequestContextId } from '../data'
import {
  isSentenceFavorite,
  loadFavorites,
  toggleFavorite,
  type FavoriteSentence,
} from '../services'

type ToneId = 'casual' | 'polite' | 'warm' | 'formal'

interface GoalOption {
  id: string
  label: string
  action: string
  permission?: boolean
}

const GOALS_BY_CONTEXT: Record<RequestContextId, GoalOption[]> = {
  College: [
    { id: 'notes', label: 'Borrow notes', action: 'share today’s class notes' },
    { id: 'explain', label: 'Explain a topic', action: 'explain that last example again' },
    { id: 'deadline', label: 'Submit later', action: 'submit my assignment tomorrow', permission: true },
  ],
  Home: [
    { id: 'volume', label: 'Lower volume', action: 'lower the volume for a bit' },
    { id: 'bags', label: 'Help carry bags', action: 'help me carry the groceries' },
    { id: 'borrow', label: 'Use charger', action: 'borrow your phone charger', permission: true },
  ],
  Workplace: [
    { id: 'review', label: 'Review a file', action: 'review this draft' },
    { id: 'update', label: 'Quick update', action: 'share a quick status update' },
    { id: 'leave', label: 'Step out briefly', action: 'step out for ten minutes', permission: true },
  ],
  'Daily Life': [
    { id: 'directions', label: 'Directions', action: 'point me toward the metro station' },
    { id: 'photo', label: 'Take a photo', action: 'take a quick photo for us' },
    { id: 'seat', label: 'Take a seat', action: 'take this seat if it is free', permission: true },
  ],
}

const TONES: { id: ToneId; label: string }[] = [
  { id: 'casual', label: 'Casual (Can)' },
  { id: 'polite', label: 'Polite (Could)' },
  { id: 'warm', label: 'Warm (Would)' },
  { id: 'formal', label: 'Formal (May)' },
]

function buildSentence(
  goal: GoalOption,
  tone: ToneId,
  addPlease: boolean,
  addSoftener: boolean,
): string {
  const softener = addSoftener ? 'when you have a moment, ' : ''
  const pleaseEnd = addPlease ? ', please' : ''

  if (goal.permission) {
    switch (tone) {
      case 'casual':
        return `${softener}can I ${goal.action}${pleaseEnd}?`
      case 'polite':
        return `${softener}could I ${goal.action}${pleaseEnd}?`
      case 'warm':
        return `${softener}would it be all right if I tried to ${goal.action}${pleaseEnd}?`
      case 'formal':
        return `${softener}may I ${goal.action}${pleaseEnd}?`
    }
  }

  switch (tone) {
    case 'casual':
      return `${softener}can you ${goal.action}${pleaseEnd}?`
    case 'polite':
      return `${softener}could you ${addPlease ? 'please ' : ''}${goal.action}?`
    case 'warm':
      return `${softener}would you be able to ${goal.action}${pleaseEnd}?`
    case 'formal':
      return `${softener}would it be possible for you to ${addPlease ? 'kindly ' : ''}${goal.action}?`
  }
}

function capitalize(text: string): string {
  if (!text) return text
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function SentenceGenerator() {
  const [context, setContext] = useState<RequestContextId>('College')
  const [goalId, setGoalId] = useState<string>(GOALS_BY_CONTEXT.College[0].id)
  const [tone, setTone] = useState<ToneId>('polite')
  const [addPlease, setAddPlease] = useState(true)
  const [addSoftener, setAddSoftener] = useState(false)
  const [copied, setCopied] = useState(false)
  const [favorites, setFavorites] = useState<FavoriteSentence[]>(() => loadFavorites())

  const goals = GOALS_BY_CONTEXT[context]
  const activeGoal = goals.find((item) => item.id === goalId) ?? goals[0]
  const sentence = capitalize(buildSentence(activeGoal, tone, addPlease, addSoftener))
  const saved = isSentenceFavorite(sentence, favorites)

  const handleToggleFavorite = () => {
    setFavorites(toggleFavorite(sentence, `Generator • ${context}`))
  }

  const handleSelectContext = (nextContext: RequestContextId) => {
    setContext(nextContext)
    setGoalId(GOALS_BY_CONTEXT[nextContext][0].id)
    setCopied(false)
  }

  const handleShuffle = () => {
    const nextContext =
      REQUEST_CONTEXTS[Math.floor(Math.random() * REQUEST_CONTEXTS.length)]
    const nextGoals = GOALS_BY_CONTEXT[nextContext]
    const nextGoal = nextGoals[Math.floor(Math.random() * nextGoals.length)]
    const nextTone = TONES[Math.floor(Math.random() * TONES.length)].id

    setContext(nextContext)
    setGoalId(nextGoal.id)
    setTone(nextTone)
    setCopied(false)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sentence)
    } catch {
      // Clipboard API may be unavailable in restricted WebViews.
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="kd-gen-card" aria-labelledby="generator-heading">
      <div className="kd-hero-top">
        <h2 id="generator-heading" className="kd-section-title kd-gen-heading">
          <Sparkles size={17} aria-hidden="true" />
          <span>Sentence Generator</span>
        </h2>
        <button type="button" className="kd-link-subtle" onClick={handleShuffle}>
          <Shuffle size={14} aria-hidden="true" /> Shuffle
        </button>
      </div>

      <div className="kd-gen-group">
        <span className="kd-gen-label">1. Select situation</span>
        <div className="kd-chip-row" role="tablist" aria-label="Generator situation">
          {REQUEST_CONTEXTS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={context === item}
              className={`kd-chip ${context === item ? 'is-selected' : ''}`}
              onClick={() => handleSelectContext(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="kd-gen-group">
        <span className="kd-gen-label">2. What do you need?</span>
        <div className="kd-chip-row" role="tablist" aria-label="Request goal">
          {goals.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeGoal.id === item.id}
              className={`kd-chip ${activeGoal.id === item.id ? 'is-selected' : ''}`}
              onClick={() => {
                setGoalId(item.id)
                setCopied(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="kd-gen-group">
        <span className="kd-gen-label">3. Choose politeness level</span>
        <div className="kd-context-tabs" role="tablist" aria-label="Politeness tone">
          {TONES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tone === item.id}
              className={`kd-context-tab ${tone === item.id ? 'is-selected' : ''}`}
              onClick={() => {
                setTone(item.id)
                setCopied(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="kd-gen-toggles">
        <button
          type="button"
          className={`kd-chip ${addPlease ? 'is-selected' : ''}`}
          aria-pressed={addPlease}
          onClick={() => {
            setAddPlease((prev) => !prev)
            setCopied(false)
          }}
        >
          + Please
        </button>
        <button
          type="button"
          className={`kd-chip ${addSoftener ? 'is-selected' : ''}`}
          aria-pressed={addSoftener}
          onClick={() => {
            setAddSoftener((prev) => !prev)
            setCopied(false)
          }}
        >
          + When you have a moment
        </button>
      </div>

      <div className="kd-gen-output" aria-live="polite">
        <span className="kd-modal-pattern-label">Your Polite Request</span>
        <p className="kd-gen-sentence">&ldquo;{sentence}&rdquo;</p>
      </div>

      <div className="kd-gen-actions">
        <button type="button" className="kd-btn kd-btn-primary" onClick={handleCopy}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
        <button
          type="button"
          className={`kd-btn ${saved ? 'kd-btn-secondary' : 'kd-btn-surface'} kd-fav-toggle-btn`}
          aria-pressed={saved}
          onClick={handleToggleFavorite}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>{saved ? 'Saved' : 'Save'}</span>
        </button>
      </div>
    </section>
  )
}
