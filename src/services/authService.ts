import { readStorage, removeStorage, writeStorage } from './storageService'

export interface UserProfile {
  name: string
  email: string
  createdAt: string
}

const USER_KEY = 'kindora_user_v1'

export function loadUserProfile(): UserProfile | null {
  return readStorage<UserProfile | null>(USER_KEY, null)
}

export function registerUser(name: string, email: string): UserProfile {
  const profile: UserProfile = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    createdAt: new Date().toISOString(),
  }
  writeStorage(USER_KEY, profile)
  return profile
}

export function clearUserProfile(): void {
  removeStorage(USER_KEY)
}
