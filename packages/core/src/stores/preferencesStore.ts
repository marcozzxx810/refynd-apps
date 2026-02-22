import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { Theme } from '../types/models'
import type { AppLanguage, UserPreferences } from '../types/models'

// ─── Storage adapter interface (injected by the app layer) ────────────────────

export type StorageAdapter = {
  getItem: (key: string) => string | null | Promise<string | null>
  setItem: (key: string, value: string) => void | Promise<void>
  removeItem: (key: string) => void | Promise<void>
}

let _storage: StorageAdapter | null = null

/** Call once at app startup (before any store access) to wire up MMKV or another adapter. */
export function initPreferencesStorage(adapter: StorageAdapter): void {
  _storage = adapter
}

// ─── Default state ────────────────────────────────────────────────────────────

const DEFAULT_PREFERENCES: UserPreferences = {
  onboardingComplete: false,
  theme: Theme.System,
  selectedValues: [],
  notificationTime: undefined,
}

// ─── Store ────────────────────────────────────────────────────────────────────

type PreferencesStore = {
  preferences: UserPreferences
  setOnboardingComplete: (complete: boolean) => void
  setTheme: (theme: UserPreferences['theme']) => void
  setSelectedValues: (values: string[]) => void
  setNotificationTime: (time: string | undefined) => void
  setLanguage: (language: AppLanguage) => void
  resetPreferences: () => void
}

export const usePreferencesStore = create<PreferencesStore>()(
  persist(
    (set) => ({
      preferences: DEFAULT_PREFERENCES,

      setOnboardingComplete: (complete) =>
        set((state) => ({
          preferences: { ...state.preferences, onboardingComplete: complete },
        })),

      setTheme: (theme) =>
        set((state) => ({
          preferences: { ...state.preferences, theme },
        })),

      setSelectedValues: (values) =>
        set((state) => ({
          preferences: { ...state.preferences, selectedValues: values },
        })),

      setNotificationTime: (time) =>
        set((state) => ({
          preferences: { ...state.preferences, notificationTime: time },
        })),

      setLanguage: (language) =>
        set((state) => ({
          preferences: { ...state.preferences, language },
        })),

      resetPreferences: () => set({ preferences: DEFAULT_PREFERENCES }),
    }),
    {
      name: 'refynd-preferences',
      storage: createJSONStorage(() => {
        if (!_storage) {
          // Fallback to no-op during tests / before init
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          }
        }
        return _storage
      }),
    },
  ),
)
