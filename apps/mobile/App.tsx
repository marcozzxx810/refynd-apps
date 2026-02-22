import './global.css'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { NavigationContainer } from '@react-navigation/native'
import { initPreferencesStorage } from '@refynd/core'
import { StatusBar } from 'expo-status-bar'
import React from 'react'

import { DatabaseProvider } from './src/db/DatabaseProvider'
import { RootNavigator } from './src/navigation/RootNavigator'

initPreferencesStorage({
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key) => AsyncStorage.removeItem(key),
})

export default function App(): React.JSX.Element {
  return (
    <DatabaseProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <RootNavigator />
      </NavigationContainer>
    </DatabaseProvider>
  )
}
