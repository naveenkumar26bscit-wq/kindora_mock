import { useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { FILL_BLANK_EXERCISES } from '../data'
import { recordFillBlankBest } from '../services'

export function FillBlankExercise() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = FILL_BLANK_EXERCISES.length
  const current = FILL_BLANK_EXERCISES[index]
  const isCorrect = selected === current.answer
  const progress = Math.round(((finished ? total : index + (selected ? 1 : 0)) / total) * 100)

  const handleChoose = (option: string) => {
    if (selected) return
    setSelected(option)
    if (option === current.answer) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (index + 1 >= total) {
      recordFillBlankBest(score, total)
      setFinished(true)
      return
    }
    setIndex((prev) => prev + 1)
    setSelected(null)
  }

  const handleRestart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <section className="kd-ex-card" aria-label="Exercise complete">
        <div className="kd-ex-summary">
          <CheckCircle2 size={36} className="kd-ex-trophy" aria-hidden="true" />
          <h3 className="kd-ex-title">Practice Complete!</h3>
          <p className="kd-ex-sub">
            You answered <strong>{score}</strong> out of <strong>{total}</strong> polite requests
            correctly.
          </p>
          <button
            type="button"
            className="kd-btn kd-btn-primary kd-btn-block"
            onClick={handleRestart}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>Practice Again</span>
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="kd-ex-card" aria-labelledby="fill-blank-heading">
      <div className="kd-hero-top">
        <h2 id="fill-blank-heading" className="kd-section-title kd-gen-heading">
          Fill in the Blank
        </h2>
        <span className="kd-pill-tag">
          Score {score}/{total}
        </span>
      </div>

      <div className="kd-ex-progress" aria-hidden="true">
        <div className="kd-ex-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="kd-hero-top">
        <span className="kd-gen-label">
          Question {index + 1} of {total}
        </span>
        <span className="kd-card-sub">{current.context}</span>
      </div>

      <p className="kd-ex-sentence">
        {current.before}{' '}
        <span
          className={`kd-ex-blank ${
            selected ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
          }`}
        >
          {selected ?? '____'}
        </span>{' '}
        {current.after}
      </p>

      <div className="kd-context-tabs" role="group" aria-label="Word choices">
        {current.options.map((option) => {
          const isPicked = selected === option
          const isRightAnswer = Boolean(selected) && option === current.answer
          let stateClass = ''
          if (isRightAnswer) stateClass = 'is-correct'
          else if (isPicked && !isCorrect) stateClass = 'is-wrong'

          return (
            <button
              key={option}
              type="button"
              className={`kd-ex-option ${stateClass}`}
              disabled={Boolean(selected)}
              onClick={() => handleChoose(option)}
            >
              {option}
            </button>
          )
        })}
      </div>

      {selected && (
        <div className={`kd-ex-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`} role="status">
          <div className="kd-ex-feedback-head">
            {isCorrect ? (
              <CheckCircle2 size={18} aria-hidden="true" />
            ) : (
              <XCircle size={18} aria-hidden="true" />
            )}
            <span>
              {isCorrect ? 'Great choice!' : `Correct answer: "${current.answer}"`}
            </span>
          </div>
          <p className="kd-ex-feedback-text">{current.explanation}</p>
          <button
            type="button"
            className="kd-btn kd-btn-primary kd-btn-block"
            onClick={handleNext}
          >
            <span>{index + 1 >= total ? 'See Results' : 'Next Sentence'}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
