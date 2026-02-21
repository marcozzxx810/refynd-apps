import { createTable } from '@nozbe/watermelondb/Schema/migrations'

/**
 * Migration 1 — initial schema.
 * Creates all four core tables: habits, habit_completions, journal_entries, mood_logs.
 */
export const migration1 = {
  toVersion: 1,
  steps: [
    createTable({
      name: 'habits',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'description', type: 'string', isOptional: true },
        { name: 'frequency', type: 'string' },
        { name: 'days', type: 'string', isOptional: true },
        { name: 'reminder_time', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'archived_at', type: 'number', isOptional: true },
      ],
    }),
    createTable({
      name: 'habit_completions',
      columns: [
        { name: 'habit_id', type: 'string', isIndexed: true },
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'completed_at', type: 'number' },
        { name: 'note', type: 'string', isOptional: true },
      ],
    }),
    createTable({
      name: 'journal_entries',
      columns: [
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'content', type: 'string' },
        { name: 'prompt_id', type: 'string', isOptional: true },
        { name: 'mood', type: 'number', isOptional: true },
        { name: 'tags', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    createTable({
      name: 'mood_logs',
      columns: [
        { name: 'date', type: 'string', isIndexed: true },
        { name: 'value', type: 'number' },
        { name: 'note', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
}
