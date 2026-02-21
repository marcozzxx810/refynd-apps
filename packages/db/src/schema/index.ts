import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const dbSchema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'habits',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'description', type: 'string', isOptional: true },
        { name: 'frequency', type: 'string' },
        { name: 'days', type: 'string', isOptional: true }, // JSON-serialised number[]
        { name: 'reminder_time', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'archived_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'habit_completions',
      columns: [
        { name: 'habit_id', type: 'string', isIndexed: true },
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'completed_at', type: 'number' },
        { name: 'note', type: 'string', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'journal_entries',
      columns: [
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'content', type: 'string' },
        { name: 'prompt_id', type: 'string', isOptional: true },
        { name: 'mood', type: 'number', isOptional: true },
        { name: 'tags', type: 'string' }, // JSON-serialised string[]
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'mood_logs',
      columns: [
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'value', type: 'number' },
        { name: 'note', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
})
