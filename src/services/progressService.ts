import { readStorage, writeStorage } from './storageService'

export interface QuizAttempt {
  score: number
  total: number
  percent: number
  completedAt: string
}

export interface LearningProgress {
  completedLessonIds: string[]
  quizAttempts: QuizAttempt[]
  bestQuizPercent: number
  fillBlankBestPercent: number
}

const PROGRESS_KEY = 'kindora_progress_v1'

const DEFAULT_PROGRESS: LearningProgress = {
  completedLessonIds: ['listen'],
  quizAttempts: [],
  bestQuizPercent: 0,
  fillBlankBestPercent: 0,
}

export function loadProgress(): LearningProgress {
  return readStorage<LearningProgress>(PROGRESS_KEY, DEFAULT_PROGRESS)
}

export function saveProgress(progress: LearningProgress): void {
  writeStorage(PROGRESS_KEY, progress)
}

export function toggleCompletedLesson(lessonId: string): LearningProgress {
  const current = loadProgress()
  const exists = current.completedLessonIds.includes(lessonId)
  const completedLessonIds = exists
    ? current.completedLessonIds.filter((id) => id !== lessonId)
    : [...current.completedLessonIds, lessonId]

  const next: LearningProgress = { ...current, completedLessonIds }
  saveProgress(next)
  return next
}

export function recordQuizAttempt(score: number, total: number): LearningProgress {
  const current = loadProgress()
  const percent = total > 0 ? Math.round((score / total) * 100) : 0
  const attempt: QuizAttempt = {
    score,
    total,
    percent,
    completedAt: new Date().toISOString(),
  }

  const next: LearningProgress = {
    ...current,
    quizAttempts: [attempt, ...current.quizAttempts].slice(0, 15),
    bestQuizPercent: Math.max(current.bestQuizPercent, percent),
  }
  saveProgress(next)
  return next
}

export function recordFillBlankBest(score: number, total: number): LearningProgress {
  const current = loadProgress()
  const percent = total > 0 ? Math.round((score / total) * 100) : 0
  const next: LearningProgress = {
    ...current,
    fillBlankBestPercent: Math.max(current.fillBlankBestPercent, percent),
  }
  saveProgress(next)
  return next
}

export function resetProgress(): LearningProgress {
  const fresh: LearningProgress = {
    completedLessonIds: [],
    quizAttempts: [],
    bestQuizPercent: 0,
    fillBlankBestPercent: 0,
  }
  saveProgress(fresh)
  return fresh
}
