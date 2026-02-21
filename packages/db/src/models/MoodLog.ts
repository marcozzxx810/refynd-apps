import { Model } from '@nozbe/watermelondb'
import { field, date, readonly } from '@nozbe/watermelondb/decorators'

import type { MoodValue } from '@refynd/core/types'

export class MoodLog extends Model {
  static table = 'mood_logs'

  @field('date') date!: string
  @field('value') value!: MoodValue
  @field('note') note!: string | null
  @readonly @date('created_at') createdAt!: Date
}
