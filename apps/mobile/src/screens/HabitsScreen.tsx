import React from 'react'
import { Text, View } from 'react-native'

import type { TabScreenProps } from '../navigation/types'

type Props = TabScreenProps<'Habits'>

export function HabitsScreen(_props: Props): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-lg font-semibold text-text-primary">Habits</Text>
    </View>
  )
}
