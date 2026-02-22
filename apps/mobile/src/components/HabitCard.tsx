import React from 'react'
import { Pressable, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  name: string
  isCompletedToday: boolean
  streak: number
  onToggle: () => void
}

export function HabitCard({ name, isCompletedToday, streak, onToggle }: Props): React.JSX.Element {
  return (
    <View className="mb-3 flex-row items-center rounded-2xl bg-surface px-4 py-4">
      {/* Checkbox */}
      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isCompletedToday }}
        accessibilityLabel={`Mark ${name} as ${isCompletedToday ? 'incomplete' : 'complete'}`}
        className="mr-4 active:opacity-70"
      >
        <View
          className="h-7 w-7 items-center justify-center rounded-full"
          style={{
            backgroundColor: isCompletedToday ? '#5B4FCF' : 'transparent',
            borderWidth: 2,
            borderColor: isCompletedToday ? '#5B4FCF' : '#E4E2EF',
          }}
        >
          {isCompletedToday && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
        </View>
      </Pressable>

      {/* Habit name */}
      <Text
        className="flex-1 text-base text-text-primary"
        style={{ fontWeight: isCompletedToday ? '600' : '400' }}
        numberOfLines={1}
      >
        {name}
      </Text>

      {/* Streak badge */}
      {streak > 0 && (
        <View className="ml-3 flex-row items-center gap-1 rounded-full bg-muted px-3 py-1">
          <Text style={{ fontSize: 13 }}>🔥</Text>
          <Text className="text-xs font-semibold text-primary">{streak}</Text>
        </View>
      )}
    </View>
  )
}
