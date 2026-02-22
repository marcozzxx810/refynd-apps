import { date, field, readonly } from '@nozbe/watermelondb/decorators'
import { Model } from '@nozbe/watermelondb'

export default class JournalEntry extends Model {
  static table = 'journal_entries'

  @field('title') title!: string
  @field('body') body!: string
  @field('mood') mood!: number | null
  @readonly @date('created_at') createdAt!: Date
  @readonly @date('updated_at') updatedAt!: Date
}
