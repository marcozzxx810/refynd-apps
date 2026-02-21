import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import { JournalListScreen } from '../screens/JournalListScreen'
import { JournalEntryDetailScreen } from '../screens/JournalEntryDetailScreen'
import { NewJournalEntryScreen } from '../screens/NewJournalEntryScreen'

import type { JournalStackParamList } from './types'

const Stack = createNativeStackNavigator<JournalStackParamList>()

export function JournalNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="JournalList" component={JournalListScreen} />
      <Stack.Screen name="NewJournalEntry" component={NewJournalEntryScreen} />
      <Stack.Screen name="JournalEntryDetail" component={JournalEntryDetailScreen} />
    </Stack.Navigator>
  )
}
