import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations'

import { migration1 } from './migration1'

/**
 * All migrations in version order.
 * NEVER modify an existing migration — always add a new one.
 */
export const migrations = schemaMigrations({
  migrations: [migration1],
})

export { migration1 }
