import { useState } from 'react'
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { MULTIPLE_CHOICE_QUIZ, type QuizQuestion } from '../data'
import { readStorage, writeStorage } from '../services'

const LETTERS = ['A', 'B', 'C', 'D'] as const
const BEST_SCORE_KEY = 'kindora_quiz_best_v1'

interface AnswerRecord {
  question: QuizQuestion
  pickedIndex: number
  isCorrect: boolean
}

export function PoliteQuiz() {
  const [pool, setPool] = useState<QuizQuestion[]>(MULTIPLE_CHOICE_QUIZ)
  const [index, setIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [records, setRecords] = useState<AnswerRecord[]>([])
  const [finished, setFinished] = useState(false)
  const [bestScore, setBestScore] = useState<number>(() =>
    readStorage<number>(BEST_SCORE_KEY, 0),
  )

  const total = pool.length
  const current = pool[index]
  const isAnswered = selectedIndex !== null
  const isCorrect = selectedIndex === current.correctIndex
  const correctCount = records.filter((item) => item.isCorrect).length
  const wrongRecords = records.filter((item) => !item.isCorrect)
  const wrongCount = wrongRecords.length
  const progress = Math.round(((finished ? total : index + (isAnswered ? 1 : 0)) / total) * 100)

  const handlePick = (optionIdx: number) => {
    if (isAnswered) return
    setSelectedIndex(optionIdx)
    const correct = optionIdx === current.correctIndex
    const nextRecords = [...records, { question: current, pickedIndex: optionIdx, isCorrect: correct }]
    setRecords(nextRecords)

    if (nextRecords.length === total && pool.length === MULTIPLE_CHOICE_QUIZ.length) {
      const pct = Math.round((nextRecords.filter((r) => r.isCorrect).length / total) * 100)
      if (pct > bestScore) {
        setBestScore(pct)
        writeStorage(BEST_SCORE_KEY, pct)
      }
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

  const startQuiz = (nextPool: QuizQuestion[]) => {
    setPool(nextPool)
    setIndex(0)
    setSelectedIndex(null)
    setRecords([])
    setFinished(false)
  }

  if (finished) {
    const percent = Math.round((correctCount / total) * 100)
    return (
      <section className="kd-ex-card" aria-label="Quiz results">
        <div className="kd-ex-summary">
          <Trophy size={38} className="kd-ex-trophy" aria-hidden="true" />
          <h3 className="kd-ex-title">Quiz Results — {percent}%</h3>
          <p className="kd-ex-sub">
            Best score: <strong>{bestScore}%</strong>
          </p>
        </div>

        <div className="kd-result-grid" aria-label="Score breakdown">
          <div className="kd-result-stat is-score">
            <span className="kd-result-num">{percent}%</span>
            <span className="kd-result-lbl">Score</span>
          </div>
          <div className="kd-result-stat is-correct">
            <span className="kd-result-num">{correctCount}</span>
            <span className="kd-result-lbl">Correct</span>
          </div>
          <div className="kd-result-stat is-wrong">
            <span className="kd-result-num">{wrongCount}</span>
            <span className="kd-result-lbl">Wrong</span>
          </div>
        </div>

        <div className="kd-stack" aria-label="Answer review">
          <h4 className="kd-gen-label">Answer Review</h4>
          {records.map((record, idx) => (
            <article
              key={`${record.question.id}-${idx}`}
              className={`kd-review-card ${record.isCorrect ? 'is-correct' : 'is-wrong'}`}
            >
              <div className="kd-review-head">
                {record.isCorrect ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <XCircle size={16} aria-hidden="true" />
                )}
                <span>{record.isCorrect ? 'Correct' : 'Wrong'}</span>
              </div>
              <p className="kd-review-q">{record.question.question}</p>
              <p className="kd-review-ans">
                <strong>Your answer:</strong> {record.question.options[record.pickedIndex]}
              </p>
              {!record.isCorrect && (
                <p className="kd-review-ans is-right">
                  <strong>Correct answer:</strong>{' '}
                  {record.question.options[record.question.correctIndex]}
                </p>
              )}
              <p className="kd-review-exp">{record.question.explanation}</p>
            </article>
          ))}
        </div>

        <div className="kd-stack">
          {wrongRecords.length > 0 && (
            <button
              type="button"
              className="kd-btn kd-btn-secondary kd-btn-block"
              onClick={() => startQuiz(wrongRecords.map((item) => item.question))}
            >
              <RotateCcw size={18} aria-hidden="true" />
              <span>Retry Wrong Answers ({wrongRecords.length})</span>
            </button>
          )}
          <button
            type="button"
            className="kd-btn kd-btn-primary kd-btn-block"
            onClick={() => startQuiz(MULTIPLE_CHOICE_QUIZ)}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>Retake Full Quiz</span>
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
          Score {correctCount}/{total}
        </span>
      </div>

      <div className="kd-ex-progress" aria-hidden="true">
        <div className="kd-ex-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="kd-hero-top">
        <span className="kd-gen-label">
          Question {index + 1} of {total}
        </span>
        <span className="kd-card-sub">
          {current.context} • {wrongCount} wrong
        </span>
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
            <span>{index + 1 >= total ? 'View Full Results' : 'Next Question'}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
