import { readStorage, writeStorage } from './storageService'

export interface KindoraSettings {
  darkMode: boolean
  dailyReminder: boolean
  streakAlerts: boolean
  lessonUpdates: boolean
}

const SETTINGS_KEY = 'kindora_settings_v1'

const DEFAULT_SETTINGS: KindoraSettings = {
  darkMode: false,
  dailyReminder: true,
  streakAlerts: true,
  lessonUpdates: false,
}

export function loadSettings(): KindoraSettings {
  return readStorage<KindoraSettings>(SETTINGS_KEY, DEFAULT_SETTINGS)
}

export function saveSettings(settings: KindoraSettings): void {
  writeStorage(SETTINGS_KEY, settings)
}

export function applyTheme(darkMode: boolean): void {
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
}
