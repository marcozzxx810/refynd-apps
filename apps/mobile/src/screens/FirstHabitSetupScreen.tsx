import { HabitFrequencyValues, MAX_HABITS, useHabitStore, usePreferencesStore } from '@refynd/core'
import type { HabitFrequency } from '@refynd/core'
import React, { useState } from 'react'
import { Pressable, ScrollView, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import type { OnboardingStackScreenProps } from '@/navigation/types'

// ─── Frequency option ─────────────────────────────────────────────────────────

const FREQUENCY_OPTIONS = [
  {
    value: HabitFrequencyValues.Daily,
    label: 'Every day',
    description: 'Show up daily',
  },
  {
    value: HabitFrequencyValues.SpecificDays,
    label: 'Specific days',
    description: 'Choose which days',
  },
] as const

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

// ─── Screen ───────────────────────────────────────────────────────────────────

export function FirstHabitSetupScreen({
  navigation,
}: OnboardingStackScreenProps<'FirstHabitSetup'>): React.JSX.Element {
  const [name, setName] = useState('')
  const [frequency, setFrequency] = useState<HabitFrequency>(HabitFrequencyValues.Daily)
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5]) // Mon–Fri default

  const addHabit = useHabitStore((s) => s.addHabit)
  const setOnboardingComplete = usePreferencesStore((s) => s.setOnboardingComplete)

  function toggleDay(day: number): void {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b),
    )
  }

  function handleSkip(): void {
    setOnboardingComplete(true)
    navigation.getParent()?.navigate('Main', { screen: 'Home' })
  }

  function handleCreate(): void {
    const trimmed = name.trim()
    if (!trimmed) return

    addHabit({
      id: `habit-${Date.now()}`,
      name: trimmed,
      frequency,
      days: frequency === HabitFrequencyValues.SpecificDays ? days : undefined,
      createdAt: Date.now(),
    })

    setOnboardingComplete(true)
    navigation.getParent()?.navigate('Main', { screen: 'Home' })
  }

  const canCreate =
    name.trim().length > 0 &&
    (frequency === HabitFrequencyValues.Daily || days.length > 0)

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-6 pb-12"
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View className="pt-16 pb-6">
        <Text variant="h3" className="text-text-primary">
          Start with one habit
        </Text>
        <Text variant="muted" className="mt-1">
          You can add up to {MAX_HABITS} habits total. Start small.
        </Text>
      </View>

      {/* Habit name */}
      <View className="gap-2 mb-6">
        <Text className="text-text-primary font-medium">Habit name</Text>
        <Input
          placeholder="e.g. Morning walk, Read 10 pages…"
          value={name}
          onChangeText={setName}
          autoCapitalize="sentences"
          maxLength={60}
          className="h-12 text-base"
        />
        <Text variant="muted">{60 - name.length} characters remaining</Text>
      </View>

      {/* Frequency */}
      <View className="gap-2 mb-4">
        <Text className="text-text-primary font-medium">Frequency</Text>
        <View className="gap-3">
          {FREQUENCY_OPTIONS.map((opt) => {
            const isActive = frequency === opt.value
            return (
              <Pressable
                key={opt.value}
                onPress={() => setFrequency(opt.value)}
                className={cn(
                  'flex-row items-center gap-4 rounded-xl border p-4',
                  isActive ? 'border-primary bg-primary/5' : 'border-border bg-surface',
                )}
                accessibilityRole="radio"
                accessibilityState={{ selected: isActive }}
              >
                <View
                  className={cn(
                    'h-5 w-5 rounded-full border-2',
                    isActive ? 'border-primary bg-primary' : 'border-border',
                  )}
                >
                  {isActive && <View className="flex-1 m-0.5 rounded-full bg-white" />}
                </View>
                <View className="flex-1">
                  <Text
                    className={cn(
                      'font-semibold',
                      isActive ? 'text-primary' : 'text-text-primary',
                    )}
                  >
                    {opt.label}
                  </Text>
                  <Text variant="muted">{opt.description}</Text>
                </View>
              </Pressable>
            )
          })}
        </View>
      </View>

      {/* Day picker (only for specific days) */}
      {frequency === HabitFrequencyValues.SpecificDays && (
        <View className="gap-2 mb-6">
          <Text className="text-text-primary font-medium">Which days?</Text>
          <View className="flex-row gap-2 flex-wrap">
            {DAY_LABELS.map((label, index) => {
              const isSelected = days.includes(index)
              return (
                <Pressable
                  key={label}
                  onPress={() => toggleDay(index)}
                  className={cn(
                    'h-10 w-12 items-center justify-center rounded-lg border',
                    isSelected ? 'border-primary bg-primary' : 'border-border bg-surface',
                  )}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                >
                  <Text
                    className={cn(
                      'text-sm font-medium',
                      isSelected ? 'text-white' : 'text-text-secondary',
                    )}
                  >
                    {label}
                  </Text>
                </Pressable>
              )
            })}
          </View>
          {days.length === 0 && (
            <Text className="text-destructive text-sm">Select at least one day</Text>
          )}
        </View>
      )}

      {/* Actions */}
      <View className="gap-3 mt-4">
        <Button size="lg" className="w-full" disabled={!canCreate} onPress={handleCreate}>
          <Text>Create habit &amp; start</Text>
        </Button>
        <Button size="lg" variant="ghost" className="w-full" onPress={handleSkip}>
          <Text className="text-text-secondary">Skip for now</Text>
        </Button>
      </View>
    </ScrollView>
  )
}
