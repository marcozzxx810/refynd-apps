import { Platform } from 'react-native'

import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import migrations from './migrations'
import JournalEntry from './model'
import { mySchema } from './schema'

export function createDatabase(): Database {
  const adapter = new SQLiteAdapter({
    schema: mySchema,
    migrations,
    jsi: Platform.OS === 'ios',
    onSetUpError: (error) => {
      console.error('[DB] Setup failed:', error)
    },
  })

  return new Database({
    adapter,
    modelClasses: [JournalEntry],
  })
}
