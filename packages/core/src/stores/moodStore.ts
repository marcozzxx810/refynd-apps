import { create } from 'zustand'

import type { MoodLog, MoodValue } from '../types/models'

type MoodStore = {
  logs: MoodLog[]
  addLog: (log: MoodLog) => void
  updateLog: (id: string, updates: Partial<Omit<MoodLog, 'id' | 'createdAt'>>) => void
  deleteLog: (id: string) => void
  getLogForDate: (date: string) => MoodLog | undefined
  getLogsForRange: (startDate: string, endDate: string) => MoodLog[]
  getAverageMood: (startDate: string, endDate: string) => number | null
}

export const useMoodStore = create<MoodStore>()((set, get) => ({
  logs: [],

  addLog: (log) =>
    set((state) => ({
      logs: [...state.logs, log],
    })),

  updateLog: (id, updates) =>
    set((state) => ({
      logs: state.logs.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),

  deleteLog: (id) =>
    set((state) => ({
      logs: state.logs.filter((l) => l.id !== id),
    })),

  getLogForDate: (date) => get().logs.find((l) => l.date === date),

  getLogsForRange: (startDate, endDate) =>
    get()
      .logs.filter((l) => l.date >= startDate && l.date <= endDate)
      .sort((a, b) => a.date.localeCompare(b.date)),

  getAverageMood: (startDate, endDate) => {
    const logs = get().getLogsForRange(startDate, endDate)
    if (logs.length === 0) return null
    const sum = logs.reduce((acc, l) => acc + l.value, 0)
    return sum / logs.length
  },
}))

export type { MoodValue }
