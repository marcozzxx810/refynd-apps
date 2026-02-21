import { Model } from '@nozbe/watermelondb'
import { field, date, readonly } from '@nozbe/watermelondb/decorators'

import type { MoodValue } from '@refynd/core/types'

export class JournalEntry extends Model {
  static table = 'journal_entries'

  @field('date') date!: string
  @field('content') content!: string
  @field('prompt_id') promptId!: string | null
  @field('mood') mood!: MoodValue | null
  @field('tags') tags!: string // JSON string of string[]
  @readonly @date('created_at') createdAt!: Date
  @date('updated_at') updatedAt!: Date

  /** Parsed tags array. */
  get parsedTags(): string[] {
    try {
      return JSON.parse(this.tags) as string[]
    } catch {
      return []
    }
  }
}
