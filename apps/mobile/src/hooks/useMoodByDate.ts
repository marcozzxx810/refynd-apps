import { useEffect, useState } from 'react'

import type { MoodValue } from '@refynd/core'

import { useDatabase } from '../db/DatabaseProvider'
import JournalEntry from '../db/model'

/**
 * Subscribes to the journal_entries collection and returns a Map of
 * YYYY-MM-DD → MoodValue built from each entry's `mood` field.
 * Only entries that have a non-null mood are included.
 * Stays live via WatermelonDB's observable query.
 */
export function useMoodByDate(): Map<string, MoodValue> {
  const database = useDatabase()
  const [moodByDate, setMoodByDate] = useState<Map<string, MoodValue>>(new Map())

  useEffect(() => {
    const subscription = database.collections
      .get<JournalEntry>('journal_entries')
      .query()
      .observe()
      .subscribe((entries) => {
        const map = new Map<string, MoodValue>()
        for (const entry of entries) {
          if (entry.mood != null) {
            // Use local calendar date — toISOString() is UTC and would shift the
            // date for users in timezones ahead of UTC.
            const d = entry.createdAt
            const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
            // If multiple entries exist for the same day, prefer the highest mood value
            const existing = map.get(date)
            if (existing === undefined || entry.mood > existing) {
              map.set(date, entry.mood as MoodValue)
            }
          }
        }
        setMoodByDate(map)
      })

    return () => subscription.unsubscribe()
  }, [database])

  return moodByDate
}
