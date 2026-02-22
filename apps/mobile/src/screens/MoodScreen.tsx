import React from 'react'
import { Text, View } from 'react-native'

export function MoodScreen(): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-lg font-semibold text-text-primary">Mood</Text>
    </View>
  )
}
