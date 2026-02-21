import { usePreferencesStore } from '@refynd/core'
import React, { useState } from 'react'
import { Pressable, ScrollView, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import { cn } from '@/lib/utils'
import type { OnboardingStackScreenProps } from '@/navigation/types'

// ─── Data ─────────────────────────────────────────────────────────────────────

type Value = {
  id: string
  emoji: string
  label: string
  description: string
}

const VALUES: Value[] = [
  { id: 'growth', emoji: '🌱', label: 'Growth', description: 'Learning and improving every day' },
  {
    id: 'health',
    emoji: '💪',
    label: 'Health',
    description: 'Physical and mental well-being',
  },
  {
    id: 'clarity',
    emoji: '🧘',
    label: 'Clarity',
    description: 'Stillness, focus, and peace of mind',
  },
  {
    id: 'creativity',
    emoji: '🎨',
    label: 'Creativity',
    description: 'Making and expressing new ideas',
  },
  {
    id: 'connection',
    emoji: '🤝',
    label: 'Connection',
    description: 'Meaningful relationships',
  },
  {
    id: 'discipline',
    emoji: '⚡',
    label: 'Discipline',
    description: "Showing up even when it's hard",
  },
  {
    id: 'purpose',
    emoji: '🧭',
    label: 'Purpose',
    description: 'Living with intention and direction',
  },
  {
    id: 'joy',
    emoji: '✨',
    label: 'Joy',
    description: 'Finding delight in everyday moments',
  },
]

const MAX_SELECTIONS = 3

// ─── Screen ───────────────────────────────────────────────────────────────────

export function ValuesQuizScreen({
  navigation,
}: OnboardingStackScreenProps<'ValuesQuiz'>): React.JSX.Element {
  const [selected, setSelected] = useState<string[]>([])
  const setSelectedValues = usePreferencesStore((s) => s.setSelectedValues)

  function toggleValue(id: string): void {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((v) => v !== id)
      if (prev.length >= MAX_SELECTIONS) return prev
      return [...prev, id]
    })
  }

  function handleContinue(): void {
    setSelectedValues(selected)
    navigation.navigate('FirstHabitSetup')
  }

  const remaining = MAX_SELECTIONS - selected.length

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 pt-16 pb-4">
        <Text variant="h3" className="text-text-primary">
          What matters most to you?
        </Text>
        <Text variant="muted" className="mt-1">
          {selected.length === 0
            ? `Choose up to ${MAX_SELECTIONS} values`
            : remaining === 0
              ? 'Great choices!'
              : `${remaining} more to go`}
        </Text>
      </View>

      {/* Values grid */}
      <ScrollView
        contentContainerClassName="px-6 pb-4 gap-3"
        showsVerticalScrollIndicator={false}
      >
        {VALUES.map((value) => {
          const isSelected = selected.includes(value.id)
          const isDisabled = !isSelected && selected.length >= MAX_SELECTIONS

          return (
            <Pressable
              key={value.id}
              onPress={() => toggleValue(value.id)}
              disabled={isDisabled}
              className={cn(
                'flex-row items-center gap-4 rounded-xl border p-4',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : isDisabled
                    ? 'border-border bg-background opacity-40'
                    : 'border-border bg-surface',
              )}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected, disabled: isDisabled }}
            >
              <Text className="text-2xl">{value.emoji}</Text>
              <View className="flex-1">
                <Text
                  className={cn(
                    'font-semibold text-base',
                    isSelected ? 'text-primary' : 'text-text-primary',
                  )}
                >
                  {value.label}
                </Text>
                <Text variant="muted" className="mt-0.5">
                  {value.description}
                </Text>
              </View>
              {isSelected && (
                <View className="h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Text className="text-white text-xs font-bold">✓</Text>
                </View>
              )}
            </Pressable>
          )
        })}
      </ScrollView>

      {/* CTA */}
      <View className="px-6 pb-12 pt-2">
        <Button
          size="lg"
          className="w-full"
          disabled={selected.length === 0}
          onPress={handleContinue}
        >
          <Text>Continue</Text>
        </Button>
      </View>
    </View>
  )
}
