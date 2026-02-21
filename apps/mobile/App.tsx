import './global.css'

import { NavigationContainer } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import { Text, View } from 'react-native'

export default function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-text-primary text-xl font-bold">Refynd</Text>
        <Text className="text-text-secondary mt-2 text-sm">Ready</Text>
        <StatusBar style="auto" />
      </View>
    </NavigationContainer>
  )
}
