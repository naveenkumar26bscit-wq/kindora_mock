import type { KindnessEntry, KindoraAppState, QuickActionItem } from '../types'
import { readStorage, writeStorage } from './storageService'

const STORAGE_KEY = 'kindora_state_v1'

const DEFAULT_STATE: KindoraAppState = {
  streakCount: 1,
  entries: [
    {
      id: 'welcome-entry',
      title: 'Started your Kindora journey',
      createdAt: new Date().toISOString(),
    },
  ],
}

export const DEFAULT_QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'checkin',
    icon: 'heartHandshake',
    title: 'Daily Check-In',
    sub: 'Log a mindful moment',
    targetTab: 'activity',
  },
  {
    id: 'circles',
    icon: 'users',
    title: 'Local Circles',
    sub: 'Connect nearby',
    targetTab: 'explore',
  },
  {
    id: 'goals',
    icon: 'target',
    title: 'Kindness Goals',
    sub: '3 active habits',
    targetTab: 'activity',
  },
  {
    id: 'journal',
    icon: 'bookOpen',
    title: 'Reflections',
    sub: 'Private notes',
    targetTab: 'profile',
  },
]

export function loadKindoraState(): KindoraAppState {
  return readStorage<KindoraAppState>(STORAGE_KEY, DEFAULT_STATE)
}

export function saveKindoraState(state: KindoraAppState): void {
  writeStorage(STORAGE_KEY, state)
}

export function logKindnessAct(
  current: KindoraAppState,
  title = 'Completed a daily act of kindness',
): KindoraAppState {
  const newEntry: KindnessEntry = {
    id: `act-${Date.now()}`,
    title,
    createdAt: new Date().toISOString(),
  }

  const next: KindoraAppState = {
    streakCount: current.streakCount + 1,
    entries: [newEntry, ...current.entries].slice(0, 25),
  }

  saveKindoraState(next)
  return next
}
