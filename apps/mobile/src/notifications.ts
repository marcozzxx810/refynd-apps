/**
 * Notification helpers for Refynd.
 *
 * Two notification channels:
 *  - Habit reminders  — one recurring daily notification per habit that has a reminderTime.
 *    Notification identifier = `habit-<habitId>` so it can be cancelled by habit ID.
 *  - Journal reminder — one global recurring daily notification stored under the
 *    identifier `journal-daily`.
 *
 * All scheduling is fire-and-forget (returns Promise<void>) so callers don't need to
 * handle rejections — errors are logged internally and swallowed.
 */

import * as Notifications from 'expo-notifications'

// ─── Android channel setup ────────────────────────────────────────────────────

export async function setupNotificationChannel(): Promise<void> {
  await Notifications.setNotificationChannelAsync('default', {
    name: 'Refynd',
    importance: Notifications.AndroidImportance.DEFAULT,
    vibrationPattern: [0, 250, 250, 250],
  }).catch((err) => console.warn('[notifications] channel setup failed:', err))
}

// ─── Permission ───────────────────────────────────────────────────────────────

/**
 * Requests notification permissions if not already granted.
 * Returns `true` if the app now has permission, `false` otherwise.
 */
export async function requestNotificationPermission(): Promise<boolean> {
  try {
    const { status: existing } = await Notifications.getPermissionsAsync()
    if (existing === 'granted') return true

    const { status } = await Notifications.requestPermissionsAsync()
    return status === 'granted'
  } catch (err) {
    console.warn('[notifications] permission request failed:', err)
    return false
  }
}

// ─── Habit reminders ──────────────────────────────────────────────────────────

/**
 * Parses an "HH:MM" string and returns `{ hour, minute }`.
 * Returns null if the string is malformed.
 */
function parseTime(hhmm: string): { hour: number; minute: number } | null {
  const parts = hhmm.split(':')
  if (parts.length !== 2) return null
  const hour = parseInt(parts[0] ?? '', 10)
  const minute = parseInt(parts[1] ?? '', 10)
  if (isNaN(hour) || isNaN(minute)) return null
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null
  return { hour, minute }
}

/**
 * Schedules (or re-schedules) a daily repeating notification for a habit reminder.
 * Cancels any previous notification for this habit before creating a new one.
 */
export async function scheduleHabitReminder(
  habitId: string,
  habitName: string,
  reminderTime: string,
): Promise<void> {
  const parsed = parseTime(reminderTime)
  if (!parsed) {
    console.warn(`[notifications] invalid reminderTime "${reminderTime}" for habit ${habitId}`)
    return
  }

  try {
    // Cancel the old one first (idempotent — no-op if it doesn't exist)
    await Notifications.cancelScheduledNotificationAsync(`habit-${habitId}`)

    await Notifications.scheduleNotificationAsync({
      identifier: `habit-${habitId}`,
      content: {
        title: 'Habit reminder',
        body: `Time to work on "${habitName}" 💪`,
        sound: true,
        data: { habitId },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: parsed.hour,
        minute: parsed.minute,
      },
    })
  } catch (err) {
    console.warn(`[notifications] failed to schedule habit reminder for ${habitId}:`, err)
  }
}

/**
 * Cancels the scheduled daily reminder for a habit.
 */
export async function cancelHabitReminder(habitId: string): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(`habit-${habitId}`)
  } catch (err) {
    console.warn(`[notifications] failed to cancel habit reminder for ${habitId}:`, err)
  }
}

// ─── Journal daily reminder ───────────────────────────────────────────────────

const JOURNAL_NOTIFICATION_ID = 'journal-daily'

/**
 * Schedules (or re-schedules) the global daily journal reminder.
 * Pass `null` / `undefined` to cancel without rescheduling.
 */
export async function scheduleJournalReminder(reminderTime: string): Promise<void> {
  const parsed = parseTime(reminderTime)
  if (!parsed) {
    console.warn(`[notifications] invalid journal reminderTime "${reminderTime}"`)
    return
  }

  try {
    await Notifications.cancelScheduledNotificationAsync(JOURNAL_NOTIFICATION_ID)

    await Notifications.scheduleNotificationAsync({
      identifier: JOURNAL_NOTIFICATION_ID,
      content: {
        title: 'Daily journal',
        body: 'How are you feeling today? Take a moment to reflect ✍️',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: parsed.hour,
        minute: parsed.minute,
      },
    })
  } catch (err) {
    console.warn('[notifications] failed to schedule journal reminder:', err)
  }
}

/**
 * Cancels the global daily journal reminder.
 */
export async function cancelJournalReminder(): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(JOURNAL_NOTIFICATION_ID)
  } catch (err) {
    console.warn('[notifications] failed to cancel journal reminder:', err)
  }
}
