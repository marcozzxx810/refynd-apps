import React from 'react'
import { Pressable, Text, useColorScheme, View } from 'react-native'

import type { MoodValue } from '@refynd/core'

type MoodOption = {
  value: MoodValue
  emoji: string
  label: string
  activeColor: string
}

const MOOD_OPTIONS: MoodOption[] = [
  { value: 1, emoji: '😞', label: 'Low', activeColor: '#C07070' },
  { value: 2, emoji: '😐', label: 'Neutral', activeColor: '#9B7FA6' },
  { value: 3, emoji: '🙂', label: 'Good', activeColor: '#C9A84C' },
  { value: 4, emoji: '😊', label: 'Great', activeColor: '#5FAD9E' },
  { value: 5, emoji: '🤩', label: 'Excellent', activeColor: '#5B4FCF' },
]

type Props = {
  selected: MoodValue | null
  onSelect: (value: MoodValue) => void
}

export function MoodPicker({ selected, onSelect }: Props): React.JSX.Element {
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'
  const unselectedLabelColor = isDark ? '#6B6980' : '#807A99'

  return (
    <View className="flex-row items-end justify-between px-2">
      {MOOD_OPTIONS.map((opt) => {
        const isSelected = selected === opt.value
        return (
          <Pressable
            key={opt.value}
            onPress={() => onSelect(opt.value)}
            accessibilityLabel={opt.label}
            accessibilityRole="button"
            className="flex-1 items-center active:opacity-70"
          >
            <View
              className="items-center justify-center rounded-full"
              style={
                isSelected
                  ? {
                      backgroundColor: opt.activeColor + '28',
                      borderWidth: 2,
                      borderColor: opt.activeColor,
                      borderRadius: 999,
                      padding: 6,
                    }
                  : { padding: 8 }
              }
            >
              <Text style={{ fontSize: 28 }}>{opt.emoji}</Text>
            </View>
            <Text
              className="mt-1 text-xs"
              style={{
                color: isSelected ? opt.activeColor : unselectedLabelColor,
                fontWeight: isSelected ? '600' : '400',
              }}
            >
              {opt.label}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}
