import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'

import { HabitsScreen } from '../screens/HabitsScreen'
import { MoodScreen } from '../screens/MoodScreen'
import { SettingsScreen } from '../screens/SettingsScreen'
import { JournalNavigator } from './JournalNavigator'

import type { TabParamList } from './types'

const Tab = createBottomTabNavigator<TabParamList>()

type IoniconsName = React.ComponentProps<typeof Ionicons>['name']

const TAB_ICONS: Record<keyof TabParamList, { active: IoniconsName; inactive: IoniconsName }> = {
  Journal: { active: 'book', inactive: 'book-outline' },
  Habits: { active: 'checkmark-circle', inactive: 'checkmark-circle-outline' },
  Mood: { active: 'happy', inactive: 'happy-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
}

export function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#5B4FCF',
        tabBarInactiveTintColor: '#807A99',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name]
          const iconName = focused ? icons.active : icons.inactive
          return <Ionicons name={iconName} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="Journal" component={JournalNavigator} />
      <Tab.Screen name="Habits" component={HabitsScreen} />
      <Tab.Screen name="Mood" component={MoodScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  )
}
