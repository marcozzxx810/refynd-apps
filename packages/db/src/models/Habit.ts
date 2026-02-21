import { Model } from '@nozbe/watermelondb'
import { field, date, readonly } from '@nozbe/watermelondb/decorators'

import type { HabitFrequency } from '@refynd/core/types'

export class Habit extends Model {
  static table = 'habits'

  @field('name') name!: string
  @field('description') description!: string | null
  @field('frequency') frequency!: HabitFrequency
  @field('days') days!: string | null // JSON string of number[]
  @field('reminder_time') reminderTime!: string | null
  @readonly @date('created_at') createdAt!: Date
  @date('archived_at') archivedAt!: Date | null

  /** Parsed days array (empty if null / not set). */
  get parsedDays(): number[] {
    if (!this.days) return []
    try {
      return JSON.parse(this.days) as number[]
    } catch {
      return []
    }
  }
}
