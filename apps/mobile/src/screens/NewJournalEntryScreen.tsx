import React from 'react'
import { Text, View } from 'react-native'

import type { RootStackScreenProps } from '@/navigation/types'

export function NewJournalEntryScreen(
  _props: RootStackScreenProps<'NewJournalEntry'>,
): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">New Journal Entry</Text>
    </View>
  )
}
