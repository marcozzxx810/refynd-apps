import React from 'react'
import { Text, View } from 'react-native'

import type { JournalStackScreenProps } from '../navigation/types'

type Props = JournalStackScreenProps<'JournalEntryDetail'>

export function JournalEntryDetailScreen(_props: Props): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-lg font-semibold text-text-primary">Entry Detail</Text>
    </View>
  )
}
