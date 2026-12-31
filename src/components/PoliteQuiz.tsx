import { useState } from 'react'
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react'
import { MULTIPLE_CHOICE_QUIZ } from '../data'

const LETTERS = ['A', 'B', 'C', 'D'] as const

export function PoliteQuiz() {
  const [index, setIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = MULTIPLE_CHOICE_QUIZ.length
  const current = MULTIPLE_CHOICE_QUIZ[index]
  const isAnswered = selectedIndex !== null
  const isCorrect = selectedIndex === current.correctIndex
  const progress = Math.round(((finished ? total : index + (isAnswered ? 1 : 0)) / total) * 100)

  const handlePick = (optionIdx: number) => {
    if (isAnswered) return
    setSelectedIndex(optionIdx)
    if (optionIdx === current.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (index + 1 >= total) {
      setFinished(true)
      return
    }
    setIndex((prev) => prev + 1)
    setSelectedIndex(null)
  }

  const handleRestart = () => {
    setIndex(0)
    setSelectedIndex(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const percent = Math.round((score / total) * 100)
    return (
      <section className="kd-ex-card" aria-label="Quiz complete">
        <div className="kd-ex-summary">
          <CheckCircle2 size={38} className="kd-ex-trophy" aria-hidden="true" />
          <h3 className="kd-ex-title">Quiz Complete — {percent}%</h3>
          <p className="kd-ex-sub">
            You got <strong>{score}</strong> out of <strong>{total}</strong> questions right.
          </p>
          <button
            type="button"
            className="kd-btn kd-btn-primary kd-btn-block"
            onClick={handleRestart}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>Retake Quiz</span>
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="kd-ex-card" aria-labelledby="quiz-heading">
      <div className="kd-hero-top">
        <h2 id="quiz-heading" className="kd-section-title kd-gen-heading">
          <HelpCircle size={17} aria-hidden="true" />
          <span>Multiple-Choice Quiz</span>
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

      <p className="kd-quiz-question">{current.question}</p>

      <div className="kd-stack" role="group" aria-label="Answer choices">
        {current.options.map((option, optionIdx) => {
          const isPicked = selectedIndex === optionIdx
          const isRightAnswer = isAnswered && optionIdx === current.correctIndex
          let stateClass = ''
          if (isRightAnswer) stateClass = 'is-correct'
          else if (isPicked && !isCorrect) stateClass = 'is-wrong'

          return (
            <button
              key={option}
              type="button"
              className={`kd-quiz-option ${stateClass}`}
              disabled={isAnswered}
              onClick={() => handlePick(optionIdx)}
            >
              <span className="kd-quiz-letter" aria-hidden="true">
                {LETTERS[optionIdx]}
              </span>
              <span className="kd-quiz-text">{option}</span>
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div className={`kd-ex-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`} role="status">
          <div className="kd-ex-feedback-head">
            {isCorrect ? (
              <CheckCircle2 size={18} aria-hidden="true" />
            ) : (
              <XCircle size={18} aria-hidden="true" />
            )}
            <span>
              {isCorrect ? 'Correct answer!' : `Correct answer: ${LETTERS[current.correctIndex]}`}
            </span>
          </div>
          <p className="kd-ex-feedback-text">{current.explanation}</p>
          <button
            type="button"
            className="kd-btn kd-btn-primary kd-btn-block"
            onClick={handleNext}
          >
            <span>{index + 1 >= total ? 'See Final Score' : 'Next Question'}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
