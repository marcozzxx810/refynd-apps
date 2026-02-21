import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { usePreferencesStore } from '@refynd/core'
import React from 'react'

import { OnboardingScreen } from '../screens/OnboardingScreen'
import { TabNavigator } from './TabNavigator'

import type { RootStackParamList } from './types'

const Stack = createNativeStackNavigator<RootStackParamList>()

export function RootNavigator(): React.JSX.Element {
  const onboardingComplete = usePreferencesStore((state) => state.preferences.onboardingComplete)

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {onboardingComplete ? (
        <Stack.Screen name="Main" component={TabNavigator} />
      ) : (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      )}
    </Stack.Navigator>
  )
}
