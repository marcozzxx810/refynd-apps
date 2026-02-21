import './src/global.css'

import { NavigationContainer } from '@react-navigation/native'
import { initPreferencesStorage } from '@refynd/core'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { MMKV } from 'react-native-mmkv'

import { RootNavigator } from '@/navigation'

// ─── Bootstrap MMKV storage for preferences ──────────────────────────────────

const mmkv = new MMKV({ id: 'refynd-preferences' })

initPreferencesStorage({
  getItem: (key) => mmkv.getString(key) ?? null,
  setItem: (key, value) => mmkv.set(key, value),
  removeItem: (key) => mmkv.delete(key),
})

// ─── App ──────────────────────────────────────────────────────────────────────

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
