import React from 'react'
import { Text, View } from 'react-native'

import type { TabScreenProps } from '@/navigation/types'

export function SettingsScreen(_props: TabScreenProps<'Settings'>): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-primary text-lg">Settings</Text>
    </View>
  )
}
