import './global.css'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native'
import { initPreferencesStorage, usePreferencesStore } from '@refynd/core'
import * as Notifications from 'expo-notifications'
import { StatusBar } from 'expo-status-bar'
import React, { useEffect } from 'react'
import { Appearance, useColorScheme } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { DatabaseProvider } from './src/db/DatabaseProvider'
import { RootNavigator } from './src/navigation/RootNavigator'
import { setupNotificationChannel } from './src/notifications'

// Configure how notifications appear when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

initPreferencesStorage({
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key) => AsyncStorage.removeItem(key),
})

// ─── Inner component: has access to the store after providers mount ────────────

function AppShell(): React.JSX.Element {
  const theme = usePreferencesStore((s) => s.preferences.theme)

  // Set up the Android notification channel once on mount
  useEffect(() => {
    void setupNotificationChannel()
  }, [])

  // Apply the stored theme to the OS-level color scheme so NativeWind,
  // NavigationContainer, and StatusBar all respond correctly.
  useEffect(() => {
    if (theme === 'system') {
      Appearance.setColorScheme(null) // restore OS default
    } else {
      Appearance.setColorScheme(theme) // 'light' | 'dark'
    }
  }, [theme])

  const colorScheme = useColorScheme() // 'light' | 'dark' | null — reflects Appearance above
  const isDark = colorScheme === 'dark'

  const navTheme = isDark
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: '#0F0E14',
          card: '#1C1B24',
          border: '#2E2C3D',
          text: '#F0EFF8',
          primary: '#5B4FCF',
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: '#F4F3F8',
          card: '#FFFFFF',
          border: '#E4E2EF',
          text: '#1C1B22',
          primary: '#5B4FCF',
        },
      }

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootNavigator />
    </NavigationContainer>
  )
}

export default function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DatabaseProvider>
        <AppShell />
      </DatabaseProvider>
    </GestureHandlerRootView>
  )
}
