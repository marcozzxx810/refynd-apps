import React, { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useDatabase } from '../db/DatabaseProvider'
import JournalEntry from '../db/model'
import type { JournalStackScreenProps } from '../navigation/types'

type Props = JournalStackScreenProps<'JournalEntryDetail'>

export function JournalEntryDetailScreen({ route, navigation }: Props): React.JSX.Element {
  const { entryId } = route.params
  const database = useDatabase()
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'
  const [entry, setEntry] = useState<JournalEntry | null>(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null

    database.collections
      .get<JournalEntry>('journal_entries')
      .find(entryId)
      .then((found) => {
        subscription = found.observe().subscribe((updated) => {
          setEntry(updated)
        })
      })
      .catch(() => {
        setNotFound(true)
      })

    return () => subscription?.unsubscribe()
  }, [database, entryId])

  async function handleDelete(): Promise<void> {
    Alert.alert('Delete Entry', 'Are you sure you want to delete this entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (entry) {
            await database.write(async () => {
              await entry.destroyPermanently()
            })
            navigation.goBack()
          }
        },
      },
    ])
  }

  if (notFound) {
    return (
      <View className="flex-1 items-center justify-center bg-bg dark:bg-dark-bg">
        <Text className="text-base text-text-secondary dark:text-dark-text-secondary">
          Entry not found.
        </Text>
      </View>
    )
  }

  if (entry === null) {
    return (
      <View className="flex-1 items-center justify-center bg-bg dark:bg-dark-bg">
        <ActivityIndicator size="large" color={isDark ? '#A89AE8' : '#5B4FCF'} />
      </View>
    )
  }

  const formattedDate = entry.createdAt.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg dark:bg-dark-bg">
      <ScrollView className="flex-1" contentContainerClassName="px-4 pt-4 pb-16">
        <Text className="text-sm text-text-secondary dark:text-dark-text-secondary">
          {formattedDate}
        </Text>
        <Text className="mt-2 text-2xl font-bold text-text-primary dark:text-dark-text-primary">
          {entry.title.length > 0 ? entry.title : 'Untitled'}
        </Text>
        <Text className="mt-4 text-base leading-relaxed text-text-primary dark:text-dark-text-primary">
          {entry.body}
        </Text>
      </ScrollView>

      <View className="border-t border-surface dark:border-dark-border px-4 py-4">
        <Pressable
          className="items-center rounded-2xl bg-destructive py-3 active:opacity-70"
          onPress={handleDelete}
        >
          <Text className="text-base font-semibold text-white">Delete Entry</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}
