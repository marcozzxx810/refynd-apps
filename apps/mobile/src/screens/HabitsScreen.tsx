import React from 'react'
import { Text, View } from 'react-native'

import type { TabScreenProps } from '@/navigation/types'

export function HabitsScreen(_props: TabScreenProps<'Habits'>): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">Habits</Text>
    </View>
  )
}
