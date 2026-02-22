import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useMoodStore } from '@refynd/core'
import type { MoodValue } from '@refynd/core'

import { useDatabase } from '../db/DatabaseProvider'
import JournalEntry from '../db/model'
import { MoodPicker } from '../components/MoodPicker'
import type { JournalStackScreenProps } from '../navigation/types'

type Props = JournalStackScreenProps<'JournalList'>

// ─── Mood helpers ─────────────────────────────────────────────────────────────

const MOOD_EMOJIS: Record<number, string> = {
  1: '😞',
  2: '😐',
  3: '🙂',
  4: '😊',
  5: '🤩',
}

const MOOD_COLORS: Record<number, string> = {
  1: '#C07070',
  2: '#9B7FA6',
  3: '#C9A84C',
  4: '#5FAD9E',
  5: '#5B4FCF',
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

// ─── Entry card ───────────────────────────────────────────────────────────────

type EntryRowProps = {
  entry: JournalEntry
  onPress: () => void
}

function EntryRow({ entry, onPress }: EntryRowProps): React.JSX.Element {
  const date = entry.createdAt.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  const moodColor = entry.mood != null ? MOOD_COLORS[entry.mood] : null
  const moodEmoji = entry.mood != null ? MOOD_EMOJIS[entry.mood] : null

  return (
    <Pressable
      className="mx-4 mb-3 overflow-hidden rounded-2xl bg-surface active:opacity-70"
      onPress={onPress}
    >
      {/* Coloured left accent bar */}
      <View className="flex-row">
        <View className="w-1 rounded-l-2xl" style={{ backgroundColor: moodColor ?? '#EDEAF5' }} />
        <View className="flex-1 px-4 py-4">
          <View className="flex-row items-start justify-between">
            <Text className="flex-1 text-base font-semibold text-text-primary" numberOfLines={1}>
              {entry.title.length > 0 ? entry.title : 'Untitled'}
            </Text>
            {moodEmoji != null && <Text className="ml-2 text-lg">{moodEmoji}</Text>}
          </View>
          {entry.body.length > 0 && (
            <Text className="mt-1 text-sm text-text-secondary" numberOfLines={2}>
              {entry.body}
            </Text>
          )}
          <Text className="mt-2 text-xs text-text-secondary">{date}</Text>
        </View>
      </View>
    </Pressable>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export function JournalListScreen({ navigation }: Props): React.JSX.Element {
  const database = useDatabase()
  const [entries, setEntries] = useState<JournalEntry[]>([])

  const logs = useMoodStore((s) => s.logs)
  const addLog = useMoodStore((s) => s.addLog)
  const updateLog = useMoodStore((s) => s.updateLog)
  const getLogForDate = useMoodStore((s) => s.getLogForDate)

  const today = todayStr()

  const todayMood = useMemo(() => {
    const log = getLogForDate(today)
    return log?.value ?? null
  }, [logs, today, getLogForDate])

  useEffect(() => {
    const subscription = database.collections
      .get<JournalEntry>('journal_entries')
      .query()
      .observe()
      .subscribe((results) => {
        const sorted = [...results].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        setEntries(sorted)
      })

    return () => subscription.unsubscribe()
  }, [database])

  const handleMoodSelect = useCallback(
    (value: MoodValue) => {
      const existing = getLogForDate(today)
      if (existing) {
        updateLog(existing.id, { value })
      } else {
        addLog({
          id: `mood-${today}-${Date.now()}`,
          date: today,
          value,
          createdAt: Date.now(),
        })
      }
    },
    [today, getLogForDate, addLog, updateLog],
  )

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-2 pt-5">
        <View>
          <Text className="text-2xl font-bold text-text-primary">Journal</Text>
          <Text className="text-xs text-text-secondary">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>
        <Pressable
          className="h-10 w-10 items-center justify-center rounded-full bg-primary active:opacity-70"
          onPress={() => navigation.navigate('NewJournalEntry')}
          accessibilityLabel="New journal entry"
        >
          <Text className="text-2xl font-light text-white">+</Text>
        </Pressable>
      </View>

      {/* Today's mood picker */}
      <View className="mx-4 mb-3 rounded-2xl bg-surface px-4 pb-4 pt-3">
        <Text className="mb-3 text-sm font-semibold text-text-primary">
          How are you feeling today?
        </Text>
        <MoodPicker selected={todayMood} onSelect={handleMoodSelect} />
      </View>

      {/* Journal entries */}
      {entries.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-3xl">📝</Text>
          <Text className="mt-2 text-base font-medium text-text-secondary">No entries yet</Text>
          <Text className="mt-1 text-sm text-text-secondary">Tap + to write your first entry</Text>
        </View>
      ) : (
        <FlatList
          contentContainerClassName="pt-1 pb-8"
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EntryRow
              entry={item}
              onPress={() => navigation.navigate('JournalEntryDetail', { entryId: item.id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  )
}
