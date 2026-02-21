import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import { CreateHabitScreen } from '@/screens/CreateHabitScreen'
import { HabitHistoryScreen } from '@/screens/HabitHistoryScreen'
import { JournalEntryDetailScreen } from '@/screens/JournalEntryDetailScreen'
import { NewJournalEntryScreen } from '@/screens/NewJournalEntryScreen'
import { OnboardingScreen } from '@/screens/OnboardingScreen'

import { TabNavigator } from './TabNavigator'
import type { RootStackParamList } from './types'

const Stack = createNativeStackNavigator<RootStackParamList>()

export function RootNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen
        name="NewJournalEntry"
        component={NewJournalEntryScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="JournalEntryDetail" component={JournalEntryDetailScreen} />
      <Stack.Screen
        name="CreateHabit"
        component={CreateHabitScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="HabitHistory" component={HabitHistoryScreen} />
    </Stack.Navigator>
  )
}
