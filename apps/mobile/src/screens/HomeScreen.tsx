import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useHabitStore, MAX_HABITS } from '@refynd/core'

import { MoodCalendar } from '../components/MoodCalendar'
import { HabitCard } from '../components/HabitCard'
import { useMoodByDate } from '../hooks/useMoodByDate'
import { useTranslation } from '../i18n'
import type { TabScreenProps } from '../navigation/types'

type Props = TabScreenProps<'Home'>

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

export function HomeScreen(_props: Props): React.JSX.Element {
  const { t } = useTranslation()
  const moodByDate = useMoodByDate()
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const addCompletion = useHabitStore((s) => s.addCompletion)
  const removeCompletion = useHabitStore((s) => s.removeCompletion)
  const getStreakForHabit = useHabitStore((s) => s.getStreakForHabit)

  // Force re-render when date changes (streak recalculation)
  const [, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  const activeHabits = useMemo(
    () => habits.filter((h) => h.archivedAt === undefined).slice(0, MAX_HABITS),
    [habits],
  )

  const today = todayStr()

  const isCompletedToday = useCallback(
    (habitId: string) => completions.some((c) => c.habitId === habitId && c.date === today),
    [completions, today],
  )

  function handleToggle(habitId: string): void {
    if (isCompletedToday(habitId)) {
      removeCompletion(habitId, today)
    } else {
      addCompletion({
        id: `${habitId}-${today}`,
        habitId,
        date: today,
        completedAt: Date.now(),
      })
    }
  }

  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return t('home.greeting_morning')
    if (hour < 17) return t('home.greeting_afternoon')
    return t('home.greeting_evening')
  }, [t])

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg dark:bg-dark-bg">
      <ScrollView contentContainerClassName="pb-10" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pb-2 pt-5">
          <Text className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
            {greeting}
          </Text>
          <Text className="mt-0.5 text-sm text-text-secondary dark:text-dark-text-secondary">
            {t('home.subtitle')}
          </Text>
        </View>

        {/* Mood Calendar */}
        <View className="mt-4 px-4">
          <Text className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-secondary dark:text-dark-text-secondary">
            {t('home.section_mood')}
          </Text>
          <MoodCalendar moodByDate={moodByDate} />
        </View>

        {/* Habits */}
        <View className="mt-6 px-4">
          <Text className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-secondary dark:text-dark-text-secondary">
            {t('home.section_habits')}
          </Text>

          {activeHabits.length === 0 ? (
            <View className="rounded-2xl bg-surface px-4 py-6 dark:bg-dark-surface">
              <Text className="text-center text-sm text-text-secondary dark:text-dark-text-secondary">
                {t('home.habits_empty', { max: MAX_HABITS })}
              </Text>
            </View>
          ) : (
            activeHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                name={habit.name}
                isCompletedToday={isCompletedToday(habit.id)}
                streak={getStreakForHabit(habit.id)}
                onToggle={() => handleToggle(habit.id)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
