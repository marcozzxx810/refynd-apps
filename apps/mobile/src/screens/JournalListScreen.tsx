import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, Pressable, Text, useColorScheme, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import type { MoodValue } from '@refynd/core'

import { useDatabase } from '../db/DatabaseProvider'
import JournalEntry from '../db/model'
import { useMoodByDate } from '../hooks/useMoodByDate'
import { useTranslation } from '../i18n'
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

function toLocalDateStr(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function todayStr(): string {
  return toLocalDateStr(new Date())
}

// ─── 14-day mood strip ────────────────────────────────────────────────────────

type MoodStripProps = {
  moodByDate: Map<string, MoodValue>
}

function MoodStrip({ moodByDate }: MoodStripProps): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'
  const emptyBg = isDark ? '#26253A' : '#EDEAF5'
  const emptyDotColor = isDark ? '#4A4860' : '#C4BFD9'

  const days = useMemo(() => {
    const result: Array<{ dateStr: string; label: string; mood: MoodValue | null }> = []
    const today = new Date()
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      const dateStr = toLocalDateStr(d)
      result.push({
        dateStr,
        label: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
        mood: moodByDate.get(dateStr) ?? null,
      })
    }
    return result
  }, [moodByDate])

  const today = todayStr()
  const row1 = days.slice(0, 7)
  const row2 = days.slice(7, 14)

  const renderDay = ({ dateStr, label, mood }: (typeof days)[number]): React.JSX.Element => {
    const isToday = dateStr === today
    const color = mood != null ? MOOD_COLORS[mood] : null
    const emoji = mood != null ? MOOD_EMOJIS[mood] : null

    return (
      <View key={dateStr} className="flex-1 items-center">
        {/* Circle */}
        <View
          className="h-9 w-9 items-center justify-center rounded-full"
          style={{
            backgroundColor: color != null ? color + '33' : emptyBg,
            borderWidth: isToday ? 2 : 0,
            borderColor: isToday ? '#5B4FCF' : 'transparent',
          }}
        >
          {emoji != null ? (
            <Text style={{ fontSize: 16 }}>{emoji}</Text>
          ) : (
            <View className="h-2 w-2 rounded-full" style={{ backgroundColor: emptyDotColor }} />
          )}
        </View>
        {/* Day label */}
        <Text
          className="mt-1 text-xs"
          style={{
            color: isToday ? '#5B4FCF' : isDark ? '#9896A8' : '#807A99',
            fontWeight: isToday ? '700' : '400',
          }}
        >
          {label}
        </Text>
      </View>
    )
  }

  return (
    <View className="mx-4 mb-3 rounded-2xl bg-surface px-4 pb-4 pt-3 dark:bg-dark-surface">
      <Text className="mb-3 text-sm font-semibold text-text-primary dark:text-dark-text-primary">
        {t('journal.mood_strip_title')}
      </Text>
      <View className="flex-row justify-between">{row1.map(renderDay)}</View>
      <View className="mt-2 flex-row justify-between">{row2.map(renderDay)}</View>
      <Text className="mt-2 text-xs text-text-secondary dark:text-dark-text-secondary">
        {t('journal.mood_strip_note')}
      </Text>
    </View>
  )
}

// ─── Entry card ───────────────────────────────────────────────────────────────

type EntryRowProps = {
  entry: JournalEntry
  onPress: () => void
}

function EntryRow({ entry, onPress }: EntryRowProps): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'

  const date = entry.createdAt.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  const moodColor = entry.mood != null ? MOOD_COLORS[entry.mood] : null
  const moodEmoji = entry.mood != null ? MOOD_EMOJIS[entry.mood] : null
  const accentColor = moodColor ?? (isDark ? '#26253A' : '#EDEAF5')

  return (
    <Pressable
      className="mx-4 mb-3 overflow-hidden rounded-2xl bg-surface active:opacity-70 dark:bg-dark-surface"
      onPress={onPress}
    >
      <View className="flex-row">
        {/* Coloured left accent bar */}
        <View className="w-1 rounded-l-2xl" style={{ backgroundColor: accentColor }} />
        <View className="flex-1 px-4 py-4">
          <View className="flex-row items-start justify-between">
            <Text
              className="flex-1 text-base font-semibold text-text-primary dark:text-dark-text-primary"
              numberOfLines={1}
            >
              {entry.title.length > 0 ? entry.title : t('journal.untitled')}
            </Text>
            {moodEmoji != null && <Text className="ml-2 text-lg">{moodEmoji}</Text>}
          </View>
          {entry.body.length > 0 && (
            <Text
              className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary"
              numberOfLines={2}
            >
              {entry.body}
            </Text>
          )}
          <Text className="mt-2 text-xs text-text-secondary dark:text-dark-text-secondary">
            {date}
          </Text>
        </View>
      </View>
    </Pressable>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export function JournalListScreen({ navigation }: Props): React.JSX.Element {
  const { t } = useTranslation()
  const database = useDatabase()
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const moodByDate = useMoodByDate()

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

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg dark:bg-dark-bg">
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-2 pt-5">
        <View>
          <Text className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
            {t('journal.screen_title')}
          </Text>
          <Text className="text-xs text-text-secondary dark:text-dark-text-secondary">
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
          accessibilityLabel={t('journal.new_entry_accessibility')}
        >
          <Text className="text-2xl font-light text-white">+</Text>
        </Pressable>
      </View>

      {/* 14-day mood strip */}
      <MoodStrip moodByDate={moodByDate} />

      {/* Journal entries */}
      {entries.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-3xl">📝</Text>
          <Text className="mt-2 text-base font-medium text-text-secondary dark:text-dark-text-secondary">
            {t('journal.empty_title')}
          </Text>
          <Text className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary">
            {t('journal.empty_subtitle')}
          </Text>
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
