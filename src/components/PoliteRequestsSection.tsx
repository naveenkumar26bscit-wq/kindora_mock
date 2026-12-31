import { useState } from 'react'
import { CheckCircle2, ChevronDown, ChevronUp, Clock, MessageSquareHeart } from 'lucide-react'
import { POLITE_LESSONS, POLITE_LEVELS, type PoliteLevel } from '../data'
import { loadProgress, toggleCompletedLesson } from '../services'
import { PoliteModalsGuide } from './PoliteModalsGuide'

type LevelFilter = 'All' | PoliteLevel

const FILTERS: LevelFilter[] = ['All', ...POLITE_LEVELS]

export function PoliteRequestsSection() {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('All')
  const [expandedId, setExpandedId] = useState<string>(POLITE_LESSONS[0].id)
  const [completedIds, setCompletedIds] = useState<string[]>(
    () => loadProgress().completedLessonIds,
  )

  const visibleLessons =
    selectedLevel === 'All'
      ? POLITE_LESSONS
      : POLITE_LESSONS.filter((lesson) => lesson.level === selectedLevel)
  const politeDoneCount = POLITE_LESSONS.filter((lesson) =>
    completedIds.includes(lesson.id),
  ).length

  const toggleComplete = (id: string) => {
    const next = toggleCompletedLesson(id)
    setCompletedIds(next.completedLessonIds)
  }

  return (
    <section className="kd-stack" aria-labelledby="polite-heading">
      <div className="kd-section-head">
        <h2 id="polite-heading" className="kd-section-title">
          Polite Requests
        </h2>
        <span className="kd-section-meta">
          <MessageSquareHeart size={14} aria-hidden="true" />
          {politeDoneCount}/{POLITE_LESSONS.length} done
        </span>
      </div>

      <PoliteModalsGuide />

      <div className="kd-chip-row" role="tablist" aria-label="Lesson difficulty level">
        {FILTERS.map((level) => {
          const isSelected = selectedLevel === level
          return (
            <button
              key={level}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`kd-chip ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </button>
          )
        })}
      </div>

      <div className="kd-stack">
        {visibleLessons.map((lesson) => {
          const isExpanded = expandedId === lesson.id
          const isDone = completedIds.includes(lesson.id)

          return (
            <article key={lesson.id} className={`kd-polite-card ${isDone ? 'is-done' : ''}`}>
              <button
                type="button"
                className="kd-polite-head"
                aria-expanded={isExpanded}
                onClick={() => setExpandedId(isExpanded ? '' : lesson.id)}
              >
                <div className="kd-list-card-meta">
                  <div className="kd-polite-badges">
                    <span className={`kd-level-badge is-${lesson.level.toLowerCase()}`}>
                      {lesson.level}
                    </span>
                    <span className="kd-lesson-time">
                      <Clock size={12} aria-hidden="true" />
                      {lesson.duration}
                    </span>
                    {isDone && (
                      <span className="kd-done-label">
                        <CheckCircle2 size={13} aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>
                  <span className="kd-list-card-title">{lesson.title}</span>
                </div>
                <span className="kd-polite-chevron" aria-hidden="true">
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isExpanded && (
                <div className="kd-polite-body">
                  <p className="kd-polite-scenario">
                    <strong>Scenario:</strong> {lesson.scenario}
                  </p>
                  <blockquote className="kd-polite-phrase">&ldquo;{lesson.phrase}&rdquo;</blockquote>
                  <p className="kd-polite-tip">
                    <strong>Tip:</strong> {lesson.tip}
                  </p>
                  <button
                    type="button"
                    className={`kd-btn ${isDone ? 'kd-btn-secondary' : 'kd-btn-primary'} kd-btn-block`}
                    onClick={() => toggleComplete(lesson.id)}
                  >
                    {isDone ? 'Completed — Mark Incomplete' : 'Mark Lesson Complete'}
                  </button>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
