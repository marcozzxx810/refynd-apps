import { create } from 'zustand'

import { Theme } from '../types/models'
import type { UserPreferences } from '../types/models'

const DEFAULT_PREFERENCES: UserPreferences = {
  onboardingComplete: false,
  theme: Theme.System,
  selectedValues: [],
  notificationTime: undefined,
}

type PreferencesStore = {
  preferences: UserPreferences
  setOnboardingComplete: (complete: boolean) => void
  setTheme: (theme: UserPreferences['theme']) => void
  setSelectedValues: (values: string[]) => void
  setNotificationTime: (time: string | undefined) => void
  resetPreferences: () => void
}

export const usePreferencesStore = create<PreferencesStore>()((set) => ({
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

  resetPreferences: () => set({ preferences: DEFAULT_PREFERENCES }),
}))
