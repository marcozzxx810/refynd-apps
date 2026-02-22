import React from 'react'
import { Text, View } from 'react-native'

import type { TabScreenProps } from '../navigation/types'
import {withObservables} from '@nozbe/watermelondb/react';

type Props = TabScreenProps<'Settings'>

export function SettingsScreen(_props: Props): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Text className="text-lg font-semibold text-text-primary">Settings</Text>
    </View>
  )
}
