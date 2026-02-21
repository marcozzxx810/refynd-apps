import { create } from 'zustand'

import type { JournalEntry } from '../types/models'

type JournalStore = {
  entries: JournalEntry[]
  addEntry: (entry: JournalEntry) => void
  updateEntry: (id: string, updates: Partial<Omit<JournalEntry, 'id' | 'createdAt'>>) => void
  deleteEntry: (id: string) => void
  getEntryForDate: (date: string) => JournalEntry | undefined
  searchEntries: (query: string) => JournalEntry[]
}

export const useJournalStore = create<JournalStore>()((set, get) => ({
  entries: [],

  addEntry: (entry) =>
    set((state) => ({
      entries: [...state.entries, entry],
    })),

  updateEntry: (id, updates) =>
    set((state) => ({
      entries: state.entries.map((e) =>
        e.id === id ? { ...e, ...updates, updatedAt: Date.now() } : e,
      ),
    })),

  deleteEntry: (id) =>
    set((state) => ({
      entries: state.entries.filter((e) => e.id !== id),
    })),

  getEntryForDate: (date) => get().entries.find((e) => e.date === date),

  searchEntries: (query) => {
    const q = query.toLowerCase().trim()
    if (!q) return get().entries
    return get().entries.filter(
      (e) => e.content.toLowerCase().includes(q) || e.tags.some((t) => t.toLowerCase().includes(q)),
    )
  },
}))
