import React, { createContext, useContext, useMemo } from 'react'

import type { Database } from '@nozbe/watermelondb'

import { createDatabase } from './index'

const DatabaseContext = createContext<Database | null>(null)

type Props = {
  children: React.ReactNode
}

export function DatabaseProvider({ children }: Props): React.JSX.Element {
  const database = useMemo(() => createDatabase(), [])

  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>
}

export function useDatabase(): Database {
  const db = useContext(DatabaseContext)
  if (db === null) {
    throw new Error('useDatabase must be used within a DatabaseProvider')
  }
  return db
}
