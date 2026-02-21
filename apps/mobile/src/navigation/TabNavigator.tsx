import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'

import { HabitsScreen } from '@/screens/HabitsScreen'
import { HomeScreen } from '@/screens/HomeScreen'
import { JournalScreen } from '@/screens/JournalScreen'
import { MoodScreen } from '@/screens/MoodScreen'
import { SettingsScreen } from '@/screens/SettingsScreen'

import type { TabParamList } from './types'

const Tab = createBottomTabNavigator<TabParamList>()

export function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E3EE',
        },
        tabBarActiveTintColor: '#5B4FCF',
        tabBarInactiveTintColor: '#807A99',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Journal" component={JournalScreen} />
      <Tab.Screen name="Habits" component={HabitsScreen} />
      <Tab.Screen name="Mood" component={MoodScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  )
}
