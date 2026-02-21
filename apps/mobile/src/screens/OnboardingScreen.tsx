import { usePreferencesStore } from '@refynd/core'
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import type { RootStackScreenProps } from '../navigation/types'

type Props = RootStackScreenProps<'Onboarding'>

export function OnboardingScreen(_props: Props): React.JSX.Element {
  const setOnboardingComplete = usePreferencesStore((state) => state.setOnboardingComplete)

  return (
    <View className="flex-1 items-center justify-center bg-bg px-8">
      <Text className="text-2xl font-bold text-primary">Welcome to Refynd</Text>
      <Text className="mt-2 text-base text-text-secondary">Your self-growth companion</Text>

      <TouchableOpacity
        className="mt-12 w-full items-center rounded-2xl bg-primary py-4"
        onPress={() => setOnboardingComplete(true)}
      >
        <Text className="text-base font-semibold text-white">Get Started</Text>
      </TouchableOpacity>
    </View>
  )
}
