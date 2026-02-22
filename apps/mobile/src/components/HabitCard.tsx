import React from 'react'
import { Pressable, Text, useColorScheme, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

import { useTranslation } from '../i18n'

type Props = {
  name: string
  isCompletedToday: boolean
  streak: number
  onToggle: () => void
}

export function HabitCard({ name, isCompletedToday, streak, onToggle }: Props): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'
  const borderColor = isCompletedToday ? '#5B4FCF' : isDark ? '#2E2C3D' : '#E4E2EF'

  return (
    <View className="mb-3 flex-row items-center rounded-2xl bg-surface px-4 py-4 dark:bg-dark-surface">
      {/* Checkbox */}
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isCompletedToday }}
        accessibilityLabel={t('habits.accessibility_toggle', {
          name,
          state: isCompletedToday
            ? t('habits.accessibility_toggle_incomplete')
            : t('habits.accessibility_toggle_complete'),
        })}
        className="mr-4 active:opacity-70"
      >
        <View
          className="h-7 w-7 items-center justify-center rounded-full"
          style={{
            backgroundColor: isCompletedToday ? '#5B4FCF' : 'transparent',
            borderWidth: 2,
            borderColor,
          }}
        >
          {isCompletedToday && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
        </View>
      </Pressable>

      {/* Habit name */}
      <Text
        className="flex-1 text-base text-text-primary dark:text-dark-text-primary"
        style={{ fontWeight: isCompletedToday ? '600' : '400' }}
        numberOfLines={1}
      >
        {name}
      </Text>

      {/* Streak badge */}
      {streak > 0 && (
        <View
          className="ml-3 flex-row items-center gap-1 rounded-full px-3 py-1"
          style={{ backgroundColor: isDark ? '#26253A' : '#EDEAF5' }}
        >
          <Text style={{ fontSize: 13 }}>🔥</Text>
          <Text className="text-xs font-semibold text-primary">{streak}</Text>
        </View>
      )}
    </View>
  )
}
