export type TabId = 'home' | 'learn' | 'practice' | 'progress' | 'profile'

export type QuickActionIconName = 'heartHandshake' | 'users' | 'target' | 'bookOpen'

export interface QuickActionItem {
  id: string
  icon: QuickActionIconName
  title: string
  sub: string
  targetTab: TabId
}

export interface KindnessEntry {
  id: string
  title: string
  createdAt: string
}

export interface KindoraAppState {
  streakCount: number
  entries: KindnessEntry[]
}
