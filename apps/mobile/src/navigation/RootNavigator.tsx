import { usePreferencesStore } from '@refynd/core'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import { CreateHabitScreen } from '@/screens/CreateHabitScreen'
import { HabitHistoryScreen } from '@/screens/HabitHistoryScreen'
import { JournalEntryDetailScreen } from '@/screens/JournalEntryDetailScreen'
import { NewJournalEntryScreen } from '@/screens/NewJournalEntryScreen'

import { OnboardingNavigator } from './OnboardingNavigator'
import { TabNavigator } from './TabNavigator'
import type { RootStackParamList } from './types'

const Stack = createNativeStackNavigator<RootStackParamList>()

export function RootNavigator(): React.JSX.Element {
  const onboardingComplete = usePreferencesStore((s) => s.preferences.onboardingComplete)

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {onboardingComplete ? (
        <>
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
        </>
      ) : (
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      )}
    </Stack.Navigator>
  )
}
