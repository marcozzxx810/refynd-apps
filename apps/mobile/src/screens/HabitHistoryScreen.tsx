import React from 'react'
import { Text, View } from 'react-native'

import type { RootStackScreenProps } from '@/navigation/types'

export function HabitHistoryScreen(
  _props: RootStackScreenProps<'HabitHistory'>,
): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">Habit History</Text>
    </View>
  )
}
