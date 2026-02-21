import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import { FirstHabitSetupScreen } from '@/screens/FirstHabitSetupScreen'
import { ValuesQuizScreen } from '@/screens/ValuesQuizScreen'
import { WelcomeScreen } from '@/screens/WelcomeScreen'

import type { OnboardingStackParamList } from './types'

const Stack = createNativeStackNavigator<OnboardingStackParamList>()

export function OnboardingNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="ValuesQuiz" component={ValuesQuizScreen} />
      <Stack.Screen name="FirstHabitSetup" component={FirstHabitSetupScreen} />
    </Stack.Navigator>
  )
}
