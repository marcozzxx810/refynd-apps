import React from 'react'
import { Text, View } from 'react-native'

import type { TabScreenProps } from '@/navigation/types'

export function JournalScreen(_props: TabScreenProps<'Journal'>): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">Journal</Text>
    </View>
  )
}
