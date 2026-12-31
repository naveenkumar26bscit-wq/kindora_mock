import { readStorage, writeStorage } from './storageService'

export interface FavoriteSentence {
  id: string
  text: string
  source: string
  createdAt: string
}

const FAVORITES_KEY = 'kindora_favorites_v1'

export function loadFavorites(): FavoriteSentence[] {
  return readStorage<FavoriteSentence[]>(FAVORITES_KEY, [])
}

export function isSentenceFavorite(text: string, list: FavoriteSentence[]): boolean {
  const normalized = text.trim().toLowerCase()
  return list.some((item) => item.text.trim().toLowerCase() === normalized)
}

export function addFavorite(text: string, source = 'Saved'): FavoriteSentence[] {
  const cleaned = text.trim()
  if (!cleaned) return loadFavorites()

  const current = loadFavorites()
  if (isSentenceFavorite(cleaned, current)) return current

  const next: FavoriteSentence[] = [
    {
      id: `fav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: cleaned,
      source,
      createdAt: new Date().toISOString(),
    },
    ...current,
  ]
  writeStorage(FAVORITES_KEY, next)
  return next
}

export function removeFavorite(id: string): FavoriteSentence[] {
  const next = loadFavorites().filter((item) => item.id !== id)
  writeStorage(FAVORITES_KEY, next)
  return next
}

export function toggleFavorite(text: string, source = 'Saved'): FavoriteSentence[] {
  const cleaned = text.trim()
  const current = loadFavorites()
  const existing = current.find(
    (item) => item.text.trim().toLowerCase() === cleaned.toLowerCase(),
  )
  if (existing) {
    return removeFavorite(existing.id)
  }
  return addFavorite(cleaned, source)
}
