import React from 'react'
import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Text } from '@/components/ui/text'
import type { OnboardingStackScreenProps } from '@/navigation/types'

export function WelcomeScreen({
  navigation,
}: OnboardingStackScreenProps<'Welcome'>): React.JSX.Element {
  return (
    <View className="flex-1 bg-background px-6">
      {/* Hero area */}
      <View className="flex-1 items-center justify-center gap-6">
        <View className="h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
          <Text className="text-5xl">✦</Text>
        </View>

        <View className="items-center gap-2">
          <Text variant="h1" className="text-text-primary">
            Refynd
          </Text>
          <Text variant="lead" className="text-center text-text-secondary px-4">
            Build micro-habits, journal your growth, and track how you feel — all in one calm space.
          </Text>
        </View>

        <View className="mt-2 items-center gap-3 px-4">
          <View className="flex-row items-center gap-3">
            <View className="h-2 w-2 rounded-full bg-primary" />
            <Text className="text-text-secondary text-sm">Up to 3 daily micro-habits</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <View className="h-2 w-2 rounded-full bg-secondary" />
            <Text className="text-text-secondary text-sm">Guided journaling prompts</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <View className="h-2 w-2 rounded-full bg-accent" />
            <Text className="text-text-secondary text-sm">Daily mood check-ins</Text>
          </View>
        </View>
      </View>

      {/* CTA */}
      <View className="pb-12 gap-3">
        <Text variant="muted" className="text-center">
          Your data stays on your device. Always.
        </Text>
        <Button
          size="lg"
          className="w-full"
          onPress={() => navigation.navigate('ValuesQuiz')}
        >
          <Text>Get Started</Text>
        </Button>
      </View>
    </View>
  )
}
