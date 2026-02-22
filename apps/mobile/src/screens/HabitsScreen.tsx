import { MAX_HABITS, useHabitStore } from '@refynd/core'
import type { Habit } from '@refynd/core'
import React, { useCallback, useMemo, useState } from 'react'
import { FlatList, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { HabitFormSheet } from '../components/HabitFormSheet'
import { HabitHistorySheet } from '../components/HabitHistorySheet'
import { HabitListItem } from '../components/HabitListItem'
import { useTranslation } from '../i18n'
import { cancelHabitReminder, scheduleHabitReminder } from '../notifications'
import type { TabScreenProps } from '../navigation/types'

type Props = TabScreenProps<'Habits'>

function todayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function HabitsScreen(_props: Props): React.JSX.Element {
  const { t } = useTranslation()
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const addHabit = useHabitStore((s) => s.addHabit)
  const updateHabit = useHabitStore((s) => s.updateHabit)
  const archiveHabit = useHabitStore((s) => s.archiveHabit)
  const addCompletion = useHabitStore((s) => s.addCompletion)
  const removeCompletion = useHabitStore((s) => s.removeCompletion)
  const getStreakForHabit = useHabitStore((s) => s.getStreakForHabit)

  const today = todayStr()

  const activeHabits = useMemo(() => habits.filter((h) => h.archivedAt === undefined), [habits])

  const atLimit = activeHabits.length >= MAX_HABITS

  // --- Sheet state ---
  const [formVisible, setFormVisible] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)

  const [historyVisible, setHistoryVisible] = useState(false)
  const [historyHabit, setHistoryHabit] = useState<Habit | null>(null)

  // --- Completion helpers ---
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

  // --- CRUD handlers ---
  function handleOpenAdd(): void {
    if (atLimit) return
    setEditingHabit(null)
    setFormVisible(true)
  }

  function handleOpenEdit(habit: Habit): void {
    setEditingHabit(habit)
    setFormVisible(true)
  }

  function handleSave(habit: Habit): void {
    if (editingHabit) {
      updateHabit(habit.id, {
        name: habit.name,
        description: habit.description,
        frequency: habit.frequency,
        days: habit.days,
        reminderTime: habit.reminderTime,
      })
    } else {
      addHabit(habit)
    }

    // Schedule or cancel the daily reminder based on whether reminderTime is set
    if (habit.reminderTime) {
      void scheduleHabitReminder(habit.id, habit.name, habit.reminderTime)
    } else {
      void cancelHabitReminder(habit.id)
    }
  }

  function handleOpenHistory(habit: Habit): void {
    setHistoryHabit(habit)
    setHistoryVisible(true)
  }

  function handleArchive(habitId: string): void {
    archiveHabit(habitId)
    // Cancel any scheduled reminder for this habit when it is archived
    void cancelHabitReminder(habitId)
  }

  // --- Render item ---
  const renderItem = useCallback(
    ({ item }: { item: Habit }) => (
      <HabitListItem
        name={item.name}
        isCompletedToday={isCompletedToday(item.id)}
        streak={getStreakForHabit(item.id)}
        onToggle={() => handleToggle(item.id)}
        onEdit={() => handleOpenEdit(item)}
        onHistory={() => handleOpenHistory(item)}
        onArchive={() => handleArchive(item.id)}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [completions, today],
  )

  const historyCompletions = useMemo(
    () => (historyHabit ? completions.filter((c) => c.habitId === historyHabit.id) : []),
    [completions, historyHabit],
  )

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg dark:bg-dark-bg">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-2 pt-5">
        <View>
          <Text className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
            {t('habits.screen_title')}
          </Text>
          <Text className="mt-0.5 text-xs text-text-secondary dark:text-dark-text-secondary">
            {atLimit
              ? t('habits.count_limit_reached', { max: MAX_HABITS })
              : t('habits.count_active', { count: activeHabits.length, max: MAX_HABITS })}
          </Text>
        </View>

        <Pressable
          onPress={handleOpenAdd}
          disabled={atLimit}
          accessibilityLabel={t('habits.add_accessibility')}
          accessibilityRole="button"
          className="h-10 w-10 items-center justify-center rounded-full bg-primary active:opacity-70"
          style={{ opacity: atLimit ? 0.4 : 1 }}
        >
          <Text className="text-2xl font-light text-white">+</Text>
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        data={activeHabits}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 40 }}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="mt-4 rounded-2xl bg-surface px-4 py-8 dark:bg-dark-surface">
            <Text className="text-center text-sm text-text-secondary dark:text-dark-text-secondary">
              {t('habits.empty_state', { max: MAX_HABITS })}
            </Text>
          </View>
        }
      />

      {/* Add / Edit sheet */}
      <HabitFormSheet
        visible={formVisible}
        editingHabit={editingHabit}
        onSave={handleSave}
        onClose={() => setFormVisible(false)}
      />

      {/* History sheet */}
      {historyHabit && (
        <HabitHistorySheet
          visible={historyVisible}
          habitName={historyHabit.name}
          streak={getStreakForHabit(historyHabit.id)}
          completions={historyCompletions}
          onClose={() => setHistoryVisible(false)}
        />
      )}
    </SafeAreaView>
  )
}
