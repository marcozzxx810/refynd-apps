import React, { useMemo, useState } from 'react'
import { Pressable, Text, useColorScheme, View } from 'react-native'

import type { MoodValue } from '@refynd/core'

import { useTranslation } from '../i18n'

// ─── Mood colour map ──────────────────────────────────────────────────────────

const MOOD_COLORS: Record<MoodValue, string> = {
  1: '#C07070', // Low     – destructive rose
  2: '#9B7FA6', // Neutral – secondary lavender
  3: '#C9A84C', // Good    – accent gold
  4: '#5FAD9E', // Great   – success teal
  5: '#5B4FCF', // Excellent – primary purple
}

// ─── Calendar helpers ─────────────────────────────────────────────────────────

function toYMD(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  return `${year}-${mm}-${dd}`
}

type CalendarDay = {
  date: string
  day: number
  isCurrentMonth: boolean
  mood: MoodValue | null
}

function buildCalendarDays(
  year: number,
  month: number,
  moodMap: Map<string, MoodValue>,
): CalendarDay[] {
  const firstDay = new Date(year, month, 1).getDay() // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days: CalendarDay[] = []

  // Leading empty cells (previous month padding)
  for (let i = 0; i < firstDay; i++) {
    days.push({ date: '', day: 0, isCurrentMonth: false, mood: null })
  }

  // Days of the current month
  for (let d = 1; d <= daysInMonth; d++) {
    const date = toYMD(year, month, d)
    days.push({ date, day: d, isCurrentMonth: true, mood: moodMap.get(date) ?? null })
  }

  // Trailing empty cells to fill the last row
  const remaining = (7 - (days.length % 7)) % 7
  for (let i = 0; i < remaining; i++) {
    days.push({ date: '', day: 0, isCurrentMonth: false, mood: null })
  }

  return days
}

// ─── Component ────────────────────────────────────────────────────────────────

type Props = {
  /** Map of YYYY-MM-DD → MoodValue for the mood data to display */
  moodByDate: Map<string, MoodValue>
}

export function MoodCalendar({ moodByDate }: Props): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'
  const emptyBg = isDark ? '#26253A' : '#EDEAF5'
  const todayBorder = '#5B4FCF'

  const monthNames = t('calendar.months', { returnObjects: true }) as string[]
  const weekdayLabels = t('calendar.weekdays', { returnObjects: true }) as string[]

  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const days = useMemo(() => buildCalendarDays(year, month, moodByDate), [year, month, moodByDate])

  const todayStr = toYMD(today.getFullYear(), today.getMonth(), today.getDate())

  function prevMonth(): void {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else {
      setMonth((m) => m - 1)
    }
  }

  function nextMonth(): void {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else {
      setMonth((m) => m + 1)
    }
  }

  return (
    <View className="rounded-2xl bg-surface px-4 pb-4 pt-3 dark:bg-dark-surface">
      {/* Month navigation */}
      <View className="mb-3 flex-row items-center justify-between">
        <Pressable
          onPress={prevMonth}
          className="h-8 w-8 items-center justify-center rounded-full active:opacity-60"
        >
          <Text className="text-xl text-text-secondary dark:text-dark-text-secondary">‹</Text>
        </Pressable>
        <Text className="text-base font-semibold text-text-primary dark:text-dark-text-primary">
          {monthNames[month]} {year}
        </Text>
        <Pressable
          onPress={nextMonth}
          className="h-8 w-8 items-center justify-center rounded-full active:opacity-60"
        >
          <Text className="text-xl text-text-secondary dark:text-dark-text-secondary">›</Text>
        </Pressable>
      </View>

      {/* Weekday header */}
      <View className="mb-1 flex-row">
        {weekdayLabels.map((label: string) => (
          <View key={label} className="flex-1 items-center">
            <Text className="text-xs font-medium text-text-secondary dark:text-dark-text-secondary">
              {label}
            </Text>
          </View>
        ))}
      </View>

      {/* Day grid */}
      <View className="flex-row flex-wrap">
        {days.map((day, idx) => {
          const isToday = day.date === todayStr
          const hasMood = day.mood !== null
          const bg = hasMood ? MOOD_COLORS[day.mood as MoodValue] : emptyBg

          return (
            <View key={idx} className="items-center" style={{ width: `${100 / 7}%`, padding: 2 }}>
              {day.isCurrentMonth ? (
                <View
                  className="aspect-square w-full items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: hasMood ? bg + '55' : emptyBg,
                    borderWidth: isToday ? 2 : 0,
                    borderColor: isToday ? todayBorder : 'transparent',
                  }}
                >
                  <Text
                    className="text-xs"
                    style={{
                      color: hasMood
                        ? MOOD_COLORS[day.mood as MoodValue]
                        : isDark
                          ? '#4A4860'
                          : '#807A99',
                      fontWeight: isToday ? '700' : '400',
                    }}
                  >
                    {day.day}
                  </Text>
                </View>
              ) : (
                <View className="aspect-square w-full" />
              )}
            </View>
          )
        })}
      </View>

      {/* Legend */}
      <View className="mt-3 flex-row items-center justify-center gap-3">
        {([1, 2, 3, 4, 5] as MoodValue[]).map((v) => (
          <View key={v} className="flex-row items-center gap-1">
            <View className="h-3 w-3 rounded-full" style={{ backgroundColor: MOOD_COLORS[v] }} />
            <Text className="text-xs text-text-secondary dark:text-dark-text-secondary">
              {v === 1
                ? t('mood.low')
                : v === 2
                  ? t('mood.neutral')
                  : v === 3
                    ? t('mood.good')
                    : v === 4
                      ? t('mood.great')
                      : t('mood.excellent')}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}
