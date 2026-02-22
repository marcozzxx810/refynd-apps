import React, { useState } from 'react'
import { ActivityIndicator, Pressable, Text, TextInput, useColorScheme, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useMoodStore } from '@refynd/core'
import type { MoodValue } from '@refynd/core'

import { useDatabase } from '../db/DatabaseProvider'
import JournalEntry from '../db/model'
import { MoodPicker } from '../components/MoodPicker'
import { useTranslation } from '../i18n'
import type { JournalStackScreenProps } from '../navigation/types'

type Props = JournalStackScreenProps<'NewJournalEntry'>

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

export function NewJournalEntryScreen({ navigation }: Props): React.JSX.Element {
  const { t } = useTranslation()
  const database = useDatabase()
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [saving, setSaving] = useState(false)

  const today = todayStr()
  const getLogForDate = useMoodStore((s) => s.getLogForDate)
  const addLog = useMoodStore((s) => s.addLog)
  const updateLog = useMoodStore((s) => s.updateLog)

  // Pre-populate from today's mood log if it already exists
  const [mood, setMood] = useState<MoodValue | null>(() => getLogForDate(today)?.value ?? null)

  function handleMoodSelect(value: MoodValue): void {
    setMood(value)
    // Also sync to the mood store so the journal list and home dashboard reflect it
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
  }

  async function handleSave(): Promise<void> {
    const trimmedTitle = title.trim()
    const trimmedBody = body.trim()

    if (trimmedTitle.length === 0 && trimmedBody.length === 0) {
      navigation.goBack()
      return
    }

    setSaving(true)
    let saved = false
    try {
      await database.write(async () => {
        await database.collections.get<JournalEntry>('journal_entries').create((entry) => {
          entry.title = trimmedTitle
          entry.body = trimmedBody
          entry.mood = mood
        })
      })
      saved = true
    } catch (error) {
      console.error('[NewJournalEntry] DB write failed:', error)
    } finally {
      setSaving(false)
    }
    if (saved) navigation.goBack()
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg dark:bg-dark-bg">
      {/* Header bar */}
      <View className="flex-row items-center justify-between border-b border-surface dark:border-dark-border px-4 py-3">
        <Pressable className="active:opacity-70" onPress={() => navigation.goBack()}>
          <Text className="text-base text-secondary dark:text-dark-text-secondary">
            {t('journal.cancel')}
          </Text>
        </Pressable>
        <Text className="text-base font-semibold text-text-primary dark:text-dark-text-primary">
          {t('journal.new_entry_title')}
        </Text>
        {saving ? (
          <ActivityIndicator size="small" color={isDark ? '#A89AE8' : '#5B4FCF'} />
        ) : (
          <Pressable className="active:opacity-70" onPress={handleSave}>
            <Text className="text-base font-semibold text-primary">{t('journal.save')}</Text>
          </Pressable>
        )}
      </View>

      {/* Mood picker for this entry */}
      <View className="mx-4 mt-4 rounded-2xl bg-surface dark:bg-dark-surface px-4 pb-3 pt-3">
        <Text className="mb-2 text-xs font-semibold text-text-secondary dark:text-dark-text-secondary">
          {t('journal.mood_prompt')}
        </Text>
        <MoodPicker selected={mood} onSelect={handleMoodSelect} />
      </View>

      {/* Title input */}
      <TextInput
        className="mx-4 mt-4 text-xl font-semibold text-text-primary dark:text-dark-text-primary"
        placeholder={t('journal.title_placeholder')}
        placeholderTextColor={isDark ? '#6B6980' : '#807A99'}
        value={title}
        onChangeText={setTitle}
        returnKeyType="next"
        autoFocus
      />

      {/* Body input */}
      <TextInput
        className="mx-4 mt-3 flex-1 text-base text-text-primary dark:text-dark-text-primary"
        placeholder={t('journal.body_placeholder')}
        placeholderTextColor={isDark ? '#6B6980' : '#807A99'}
        value={body}
        onChangeText={setBody}
        multiline
        textAlignVertical="top"
      />
    </SafeAreaView>
  )
}
