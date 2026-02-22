import {
  addColumns,
  createTable,
  schemaMigrations,
  unsafeExecuteSql,
} from '@nozbe/watermelondb/Schema/migrations'

export default schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: [
        unsafeExecuteSql('DROP TABLE IF EXISTS "journal_entries";'),
        createTable({
          name: 'journal_entries',
          columns: [
            { name: 'title', type: 'string' },
            { name: 'body', type: 'string' },
            { name: 'created_at', type: 'number' },
            { name: 'updated_at', type: 'number' },
          ],
        }),
      ],
    },
    {
      toVersion: 3,
      steps: [
        addColumns({
          table: 'journal_entries',
          columns: [{ name: 'mood', type: 'number', isOptional: true }],
        }),
      ],
    },
  ],
})
