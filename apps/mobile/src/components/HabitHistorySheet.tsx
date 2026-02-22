import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet'
import type { HabitCompletion } from '@refynd/core'
import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { ScrollView, Text, useColorScheme, View } from 'react-native'

import { useTranslation } from '../i18n'

/** Number of past weeks to show in the heatmap (including the current week). */
const WEEKS_TO_SHOW = 12
const DAYS_PER_WEEK = 7
const CELL_SIZE = 28
const CELL_GAP = 4
const WEEK_COL_WIDTH = CELL_SIZE + CELL_GAP

type Props = {
  visible: boolean
  habitName: string
  streak: number
  completions: HabitCompletion[]
  onClose: () => void
}

/** Returns today as YYYY-MM-DD in local time. */
function localToday(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Returns the date string for (today - offsetDays). */
function dayOffset(offset: number): string {
  const d = new Date()
  d.setDate(d.getDate() - offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Builds a grid of date strings, oldest → newest, in week columns (Mon–Sun top-to-bottom).
 * Returns `WEEKS_TO_SHOW` columns, each with 7 date strings or null (for padding before the
 * oldest real date).
 */
function buildGrid(today: string): string[][] {
  // Total days to cover
  const totalDays = WEEKS_TO_SHOW * DAYS_PER_WEEK

  // Find the Monday of the current week
  const todayDate = new Date(today + 'T00:00:00')
  const dayOfWeek = todayDate.getDay() // 0=Sun … 6=Sat
  const daysFromMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1

  // Go back to the Monday that starts our grid
  const gridStart = new Date(todayDate)
  gridStart.setDate(todayDate.getDate() - daysFromMonday - (WEEKS_TO_SHOW - 1) * 7)

  const weeks: string[][] = []
  for (let w = 0; w < WEEKS_TO_SHOW; w++) {
    const week: string[] = []
    for (let d = 0; d < DAYS_PER_WEEK; d++) {
      const cell = new Date(gridStart)
      cell.setDate(gridStart.getDate() + w * 7 + d)
      week.push(
        `${cell.getFullYear()}-${String(cell.getMonth() + 1).padStart(2, '0')}-${String(cell.getDate()).padStart(2, '0')}`,
      )
    }
    weeks.push(week)
  }
  // suppress unused var
  void totalDays
  return weeks
}

export function HabitHistorySheet({
  visible,
  habitName,
  streak,
  completions,
  onClose,
}: Props): React.JSX.Element {
  const { t } = useTranslation()
  const sheetRef = useRef<BottomSheet>(null)
  const heatmapScrollRef = useRef<ScrollView>(null)
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  const colors = useMemo(
    () => ({
      bg: isDark ? '#1C1B24' : '#FFFFFF',
      surface: isDark ? '#26253A' : '#F4F3F8',
      titleText: isDark ? '#F0EFF8' : '#1C1B22',
      mutedText: isDark ? '#9896A8' : '#807A99',
      streakBadgeBg: isDark ? '#2E2C3D' : '#EDEAF5',
      streakBadgeText: '#5B4FCF',
      handle: isDark ? '#3E3C52' : '#E4E2EF',
      border: isDark ? '#2E2C3D' : '#E4E2EF',
      cellEmpty: isDark ? '#2E2C3D' : '#EDEAF5',
      cellCompleted: '#5B4FCF',
      primary: '#5B4FCF',
    }),
    [isDark],
  )

  const today = useMemo(() => localToday(), [])
  const completionSet = useMemo(() => new Set(completions.map((c) => c.date)), [completions])
  const grid = useMemo(() => buildGrid(today), [today])

  // Stats
  const stats = useMemo(() => {
    const last7 = Array.from({ length: 7 }, (_, i) => dayOffset(i))
    const last30 = Array.from({ length: 30 }, (_, i) => dayOffset(i))
    const completed7 = last7.filter((d) => completionSet.has(d)).length
    const completed30 = last30.filter((d) => completionSet.has(d)).length
    const allTime = completions.length
    return { completed7, completed30, allTime }
  }, [completionSet, completions.length])

  // i18n-derived labels (Mon-first order for heatmap rows)
  const weekdaysFull = t('calendar.weekdays', { returnObjects: true }) as string[]
  // weekdays from translation is Sun-indexed [0]=Sun…[6]=Sat; heatmap rows are Mon-first
  const dayInitials = [
    weekdaysFull[1],
    weekdaysFull[2],
    weekdaysFull[3],
    weekdaysFull[4],
    weekdaysFull[5],
    weekdaysFull[6],
    weekdaysFull[0],
  ]

  useEffect(() => {
    if (visible) {
      sheetRef.current?.expand()
      // Scroll heatmap to rightmost position after a tick
      setTimeout(() => {
        heatmapScrollRef.current?.scrollToEnd({ animated: false })
      }, 100)
    } else {
      sheetRef.current?.close()
    }
  }, [visible])

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} />
    ),
    [],
  )

  return (
    <BottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={['60%', '80%']}
      enablePanDownToClose
      onClose={onClose}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{ backgroundColor: colors.handle, width: 40 }}
      backgroundStyle={{ backgroundColor: colors.bg }}
    >
      <BottomSheetScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 20, marginTop: 8, marginBottom: 20 }}>
          <Text
            style={{ fontSize: 20, fontWeight: '700', color: colors.titleText }}
            numberOfLines={1}
          >
            {habitName}
          </Text>
          {streak > 0 && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                marginTop: 6,
                alignSelf: 'flex-start',
                backgroundColor: colors.streakBadgeBg,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 20,
              }}
            >
              <Text style={{ fontSize: 14 }}>🔥</Text>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.streakBadgeText }}>
                {t('habits.history_streak', { count: streak })}
              </Text>
            </View>
          )}
        </View>

        {/* Heatmap label */}
        <Text
          style={{
            fontSize: 12,
            fontWeight: '600',
            color: colors.mutedText,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            marginBottom: 10,
            paddingHorizontal: 20,
          }}
        >
          {t('habits.history_last_weeks', { count: WEEKS_TO_SHOW })}
        </Text>

        {/* Heatmap */}
        <ScrollView
          ref={heatmapScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 4 }}
        >
          {/* Day-of-week labels column */}
          <View style={{ marginRight: 6 }}>
            {/* spacer for month label row */}
            <View style={{ height: 18, marginBottom: 4 }} />
            {dayInitials.map((label: string, i: number) => (
              <View
                key={i}
                style={{
                  height: CELL_SIZE,
                  marginBottom: i < 6 ? CELL_GAP : 0,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 14,
                }}
              >
                <Text style={{ fontSize: 10, color: colors.mutedText, fontWeight: '500' }}>
                  {label}
                </Text>
              </View>
            ))}
          </View>

          {/* Week columns */}
          {grid.map((week, wIdx) => {
            // Use the Monday of this week for the month label
            const mondayDate = new Date(week[0] + 'T00:00:00')
            const showMonth = wIdx === 0 || mondayDate.getDate() <= 7
            const monthLabel = showMonth
              ? mondayDate.toLocaleString('default', { month: 'short' })
              : ''

            return (
              <View
                key={wIdx}
                style={{
                  width: WEEK_COL_WIDTH,
                  marginRight: wIdx < grid.length - 1 ? 0 : 0,
                }}
              >
                {/* Month label */}
                <Text
                  style={{
                    fontSize: 10,
                    color: colors.mutedText,
                    height: 18,
                    marginBottom: 4,
                    fontWeight: '500',
                  }}
                >
                  {monthLabel}
                </Text>

                {/* Day cells */}
                {week.map((dateStr, dIdx) => {
                  const isCompleted = completionSet.has(dateStr)
                  const isFuture = dateStr > today
                  const isToday = dateStr === today

                  return (
                    <View
                      key={dIdx}
                      style={{
                        width: CELL_SIZE,
                        height: CELL_SIZE,
                        borderRadius: 6,
                        marginBottom: dIdx < 6 ? CELL_GAP : 0,
                        backgroundColor: isFuture
                          ? 'transparent'
                          : isCompleted
                            ? colors.cellCompleted
                            : colors.cellEmpty,
                        borderWidth: isToday && !isCompleted ? 1.5 : 0,
                        borderColor: colors.primary,
                        opacity: isFuture ? 0 : 1,
                      }}
                    />
                  )
                })}
              </View>
            )
          })}
        </ScrollView>

        {/* Legend */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 20,
            marginTop: 8,
          }}
        >
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: colors.cellCompleted,
            }}
          />
          <Text style={{ fontSize: 11, color: colors.mutedText }}>
            {t('habits.history_completed')}
          </Text>
          <View
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: colors.cellEmpty,
              marginLeft: 8,
            }}
          />
          <Text style={{ fontSize: 11, color: colors.mutedText }}>
            {t('habits.history_missed')}
          </Text>
        </View>

        {/* Stats */}
        <View
          style={{
            flexDirection: 'row',
            marginTop: 24,
            marginHorizontal: 20,
            borderRadius: 16,
            backgroundColor: colors.surface,
            overflow: 'hidden',
          }}
        >
          {[
            { label: t('habits.history_last_7'), value: `${stats.completed7} / 7` },
            { label: t('habits.history_last_30'), value: `${stats.completed30} / 30` },
            { label: t('habits.history_all_time'), value: String(stats.allTime) },
          ].map((stat, idx, arr) => (
            <View
              key={stat.label}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 14,
                borderRightWidth: idx < arr.length - 1 ? 1 : 0,
                borderColor: colors.border,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.titleText }}>
                {stat.value}
              </Text>
              <Text
                style={{ fontSize: 11, color: colors.mutedText, marginTop: 2, textAlign: 'center' }}
              >
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  )
}
