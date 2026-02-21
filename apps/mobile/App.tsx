import './src/global.css'

import { NavigationContainer } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { RootNavigator } from '@/navigation'

export default function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView className="flex-1">
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  )
}
