import { create } from 'zustand'

import type { Habit, HabitCompletion } from '../types/models'

export const MAX_HABITS = 3

type HabitStore = {
  habits: Habit[]
  completions: HabitCompletion[]
  addHabit: (habit: Habit) => void
  updateHabit: (id: string, updates: Partial<Omit<Habit, 'id' | 'createdAt'>>) => void
  archiveHabit: (id: string) => void
  addCompletion: (completion: HabitCompletion) => void
  removeCompletion: (habitId: string, date: string) => void
  getCompletionsForDate: (date: string) => HabitCompletion[]
  getStreakForHabit: (habitId: string) => number
}

export const useHabitStore = create<HabitStore>()((set, get) => ({
  habits: [],
  completions: [],

  addHabit: (habit) =>
    set((state) => ({
      habits: [...state.habits, habit],
    })),

  updateHabit: (id, updates) =>
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? { ...h, ...updates } : h)),
    })),

  archiveHabit: (id) =>
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? { ...h, archivedAt: Date.now() } : h)),
    })),

  addCompletion: (completion) =>
    set((state) => ({
      completions: [...state.completions, completion],
    })),

  removeCompletion: (habitId, date) =>
    set((state) => ({
      completions: state.completions.filter((c) => !(c.habitId === habitId && c.date === date)),
    })),

  getCompletionsForDate: (date) => get().completions.filter((c) => c.date === date),

  getStreakForHabit: (habitId) => {
    const completions = get()
      .completions.filter((c) => c.habitId === habitId)
      .map((c) => c.date)
      .sort()
      .reverse()

    if (completions.length === 0) return 0

    let streak = 0
    const today = new Date()

    for (let i = 0; i < completions.length; i++) {
      const expected = new Date(today)
      expected.setDate(today.getDate() - i)
      const expectedStr = expected.toISOString().slice(0, 10)

      if (completions[i] === expectedStr) {
        streak++
      } else {
        break
      }
    }

    return streak
  },
}))
