import { useState, type FormEvent } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Heart,
  MessageCircleHeart,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react'
import { ActionCard, DailyTipCard } from '../components'
import { loadProgress, toggleCompletedLesson } from '../services'
import type { QuickActionItem } from '../types'

interface HomePageProps {
  userName?: string
  streakCount: number
  quickActions: QuickActionItem[]
  onLogAct: (customTitle?: string) => void
  onSelectAction: (item: QuickActionItem) => void
  onOpenExplore: () => void
}

interface LearningCategory {
  id: string
  title: string
  lessonsCount: string
  tone: 'purple' | 'blue'
  Icon: typeof Heart
}

interface LessonItem {
  id: string
  title: string
  category: string
  duration: string
}

const LEARNING_CATEGORIES: LearningCategory[] = [
  { id: 'empathy', title: 'Emotional Care', lessonsCount: '6 lessons', tone: 'purple', Icon: Heart },
  { id: 'habits', title: 'Mindful Habits', lessonsCount: '5 lessons', tone: 'blue', Icon: Sparkles },
  { id: 'community', title: 'Community', lessonsCount: '4 lessons', tone: 'blue', Icon: Users },
  { id: 'comm', title: 'Communication', lessonsCount: '7 lessons', tone: 'purple', Icon: MessageCircleHeart },
]

const LESSONS: LessonItem[] = [
  { id: 'listen', title: 'Active Listening Basics', category: 'Communication', duration: '4 min' },
  { id: 'gratitude', title: '5-Minute Gratitude Reset', category: 'Mindful Habits', duration: '5 min' },
  { id: 'neighbor', title: 'Everyday Kindness Rituals', category: 'Community', duration: '3 min' },
]

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export function HomePage({
  userName,
  streakCount,
  quickActions,
  onLogAct,
  onSelectAction,
  onOpenExplore,
}: HomePageProps) {
  const [completedIds, setCompletedIds] = useState<string[]>(
    () => loadProgress().completedLessonIds,
  )
  const [actNote, setActNote] = useState('')

  const handleSubmitAct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!actNote.trim()) return
    onLogAct(actNote.trim())
    setActNote('')
  }

  const displayName = userName?.trim() || 'Friend'
  const lessonDoneCount = LESSONS.filter((lesson) => completedIds.includes(lesson.id)).length
  const progressPercent = Math.round((lessonDoneCount / LESSONS.length) * 100)

  const toggleLesson = (id: string) => {
    const next = toggleCompletedLesson(id)
    setCompletedIds(next.completedLessonIds)
  }

  return (
    <div className="kd-stack">
      <section className="kd-greeting" aria-label="Greeting">
        <span className="kd-greeting-sub">{getGreeting()},</span>
        <h2 className="kd-greeting-name">{displayName}</h2>
      </section>

      <DailyTipCard />

      <section className="kd-hero" aria-labelledby="progress-title">
        <div className="kd-hero-top">
          <span className="kd-hero-eyebrow">Your Progress</span>
          <span className="kd-hero-badge">{streakCount}d streak</span>
        </div>
        <h2 id="progress-title" className="kd-hero-heading">
          {progressPercent}% of today&apos;s plan complete
        </h2>
        <p className="kd-hero-copy">
          {lessonDoneCount} of {LESSONS.length} guided lessons finished. Keep building calm, kind
          habits.
        </p>

        <div
          className="kd-progress-track"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Daily learning progress"
        >
          <div className="kd-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        <button type="button" className="kd-btn kd-btn-surface kd-hero-cta" onClick={() => onLogAct()}>
          Log Today&apos;s Act
        </button>
      </section>

      <form className="kd-fav-form" onSubmit={handleSubmitAct} aria-label="Log custom kindness act">
        <div className="kd-input-wrap kd-fav-input-wrap">
          <input
            type="text"
            className="kd-input"
            placeholder="Log a polite request you used today…"
            aria-label="Custom kindness act note"
            value={actNote}
            onChange={(event) => setActNote(event.target.value)}
          />
        </div>
        <button
          type="submit"
          className="kd-btn kd-btn-primary kd-fav-add-btn"
          disabled={!actNote.trim()}
          aria-label="Log act"
        >
          <Plus size={18} aria-hidden="true" />
          <span>Log</span>
        </button>
      </form>

      <div className="kd-section-head">
        <h2 className="kd-section-title">Learning Categories</h2>
        <button type="button" className="kd-link-subtle" onClick={onOpenExplore}>
          See all
        </button>
      </div>
      <section className="kd-quick-grid" aria-label="Learning categories">
        {LEARNING_CATEGORIES.map(({ id, title, lessonsCount, tone, Icon }) => (
          <button key={id} type="button" className="kd-cat-card" onClick={onOpenExplore}>
            <span className={`kd-cat-icon is-${tone}`} aria-hidden="true">
              <Icon size={20} strokeWidth={2} />
            </span>
            <span className="kd-card-title">{title}</span>
            <span className="kd-card-sub">{lessonsCount}</span>
          </button>
        ))}
      </section>

      <div className="kd-section-head">
        <h2 className="kd-section-title">Today&apos;s Lessons</h2>
        <span className="kd-section-meta">
          <BookOpen size={14} aria-hidden="true" />
          {lessonDoneCount}/{LESSONS.length}
        </span>
      </div>
      <section className="kd-stack" aria-label="Recommended lessons">
        {LESSONS.map((lesson) => {
          const isDone = completedIds.includes(lesson.id)
          return (
            <button
              key={lesson.id}
              type="button"
              className={`kd-lesson-card ${isDone ? 'is-done' : ''}`}
              aria-pressed={isDone}
              onClick={() => toggleLesson(lesson.id)}
            >
              <span className={`kd-lesson-check ${isDone ? 'is-done' : ''}`} aria-hidden="true">
                {isDone ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              </span>
              <span className="kd-list-card-meta">
                <span className="kd-list-card-title">{lesson.title}</span>
                <span className="kd-lesson-meta">
                  <span>{lesson.category}</span>
                  <span aria-hidden="true">•</span>
                  <span className="kd-lesson-time">
                    <Clock size={12} aria-hidden="true" />
                    {lesson.duration}
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </section>

      <h2 className="kd-section-title">Quick Actions</h2>
      <section className="kd-quick-grid" aria-label="Quick actions">
        {quickActions.map((action) => (
          <ActionCard key={action.id} item={action} onPress={onSelectAction} />
        ))}
      </section>
    </div>
  )
}
