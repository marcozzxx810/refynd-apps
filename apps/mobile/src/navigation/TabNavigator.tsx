import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useTheme } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'

import { HomeScreen } from '../screens/HomeScreen'
import { HabitsScreen } from '../screens/HabitsScreen'
import { SettingsScreen } from '../screens/SettingsScreen'
import { JournalNavigator } from './JournalNavigator'

import type { TabParamList } from './types'

const Tab = createBottomTabNavigator<TabParamList>()

type IoniconsName = React.ComponentProps<typeof Ionicons>['name']

const TAB_ICONS: Record<keyof TabParamList, { active: IoniconsName; inactive: IoniconsName }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  JournalMood: { active: 'book', inactive: 'book-outline' },
  Habits: { active: 'checkmark-circle', inactive: 'checkmark-circle-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
}

export function TabNavigator(): React.JSX.Element {
  const { colors } = useTheme()

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#5B4FCF',
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name]
          const iconName = focused ? icons.active : icons.inactive
          return <Ionicons name={iconName} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen
        name="JournalMood"
        component={JournalNavigator}
        options={{ tabBarLabel: 'Journal' }}
      />
      <Tab.Screen name="Habits" component={HabitsScreen} options={{ tabBarLabel: 'Habits' }} />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarLabel: 'Settings' }}
      />
    </Tab.Navigator>
  )
}
