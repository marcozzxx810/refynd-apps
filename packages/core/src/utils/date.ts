/**
 * Returns today's date as an ISO date string (YYYY-MM-DD) in local time.
 */
export function todayString(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Returns an ISO date string for a date offset from today by `offsetDays`.
 * Negative values go into the past.
 */
export function dateOffsetString(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Generates a compact unique ID using timestamp + random suffix.
 * Not cryptographically secure — suitable for local-only IDs.
 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Returns the start of the ISO week (Monday) containing the given date string.
 */
export function weekStart(dateStr: string): string {
  const d = new Date(dateStr)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Returns an array of ISO date strings for the 7 days of the week
 * containing the given date string (Monday–Sunday).
 */
export function weekDays(dateStr: string): string[] {
  const start = weekStart(dateStr)
  return Array.from({ length: 7 }, (_, i) => dateOffsetStringFrom(start, i))
}

function dateOffsetStringFrom(base: string, offsetDays: number): string {
  const d = new Date(base)
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
