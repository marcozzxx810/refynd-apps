import { Database } from '@nozbe/watermelondb'

import { migrations } from './migrations'
import { Habit, HabitCompletion, JournalEntry, MoodLog } from './models'
import { dbSchema } from './schema'

export type { Database }

/**
 * Creates (or re-uses) the WatermelonDB instance.
 *
 * `adapter` is injected so that platform-specific adapters
 * (SQLiteAdapter on native, LokiJSAdapter in tests/web) can be
 * provided by the caller without importing React-Native bindings
 * from this pure-TS package.
 */
export function createDatabase(adapter: ConstructorParameters<typeof Database>[0]['adapter']): Database {
  return new Database({
    adapter,
    modelClasses: [Habit, HabitCompletion, JournalEntry, MoodLog],
  })
}

export { dbSchema, migrations }
export { Habit, HabitCompletion, JournalEntry, MoodLog }
