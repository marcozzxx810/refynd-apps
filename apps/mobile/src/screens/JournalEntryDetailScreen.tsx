import React from 'react'
import { Text, View } from 'react-native'

import type { RootStackScreenProps } from '@/navigation/types'

export function JournalEntryDetailScreen(
  _props: RootStackScreenProps<'JournalEntryDetail'>,
): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">Journal Entry Detail</Text>
    </View>
  )
}
