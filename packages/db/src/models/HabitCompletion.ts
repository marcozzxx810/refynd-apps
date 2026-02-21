import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, immutableRelation } from '@nozbe/watermelondb/decorators'

import { Habit } from './Habit'

export class HabitCompletion extends Model {
  static table = 'habit_completions'
  static associations = {
    habits: { type: 'belongs_to' as const, key: 'habit_id' },
  }

  @immutableRelation('habits', 'habit_id') habit!: Habit
  @field('habit_id') habitId!: string
  @field('date') date!: string
  @readonly @date('completed_at') completedAt!: Date
  @field('note') note!: string | null
}
