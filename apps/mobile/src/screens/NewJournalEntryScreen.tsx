import React from 'react'
import { Text, View } from 'react-native'

import type { JournalStackScreenProps } from '../navigation/types'

type Props = JournalStackScreenProps<'NewJournalEntry'>

export function NewJournalEntryScreen(_props: Props): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-lg font-semibold text-text-primary">New Entry</Text>
    </View>
  )
}
