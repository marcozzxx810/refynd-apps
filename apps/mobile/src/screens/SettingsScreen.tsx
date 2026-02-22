import { useHabitStore, useJournalStore, useMoodStore, usePreferencesStore } from '@refynd/core'
import type { AppLanguage, Theme } from '@refynd/core'
import Constants from 'expo-constants'
import React, { useCallback, useRef, useState } from 'react'
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useTranslation } from '../i18n'
import i18n from '../i18n'
import type { TabScreenProps } from '../navigation/types'
import {
  cancelJournalReminder,
  requestNotificationPermission,
  scheduleJournalReminder,
} from '../notifications'

// ─── Types ────────────────────────────────────────────────────────────────────

type Props = TabScreenProps<'Settings'>

type SettingRowProps = {
  label: string
  value?: string
  onPress?: () => void
  destructive?: boolean
  disabled?: boolean
  showChevron?: boolean
}

// ─── Local components ─────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }): React.JSX.Element {
  return (
    <Text className="mb-2 mt-6 px-5 text-xs font-semibold uppercase tracking-widest text-text-secondary dark:text-dark-text-secondary">
      {title}
    </Text>
  )
}

function SettingRow({
  label,
  value,
  onPress,
  destructive = false,
  disabled = false,
  showChevron,
}: SettingRowProps): React.JSX.Element {
  const isInteractive = !!onPress && !disabled
  const chevronVisible = showChevron ?? isInteractive

  return (
    <Pressable
      onPress={isInteractive ? onPress : undefined}
      disabled={!isInteractive}
      className="flex-row items-center justify-between bg-surface px-5 py-4 active:opacity-60 dark:bg-dark-surface"
    >
      <Text
        className={[
          'text-base',
          destructive
            ? 'font-medium text-destructive'
            : 'text-text-primary dark:text-dark-text-primary',
          disabled ? 'opacity-40' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {label}
      </Text>

      <View className="flex-row items-center gap-2">
        {value !== undefined && (
          <Text className="text-sm text-text-secondary dark:text-dark-text-secondary">{value}</Text>
        )}
        {chevronVisible && (
          <Text className="text-base text-text-secondary dark:text-dark-text-secondary">›</Text>
        )}
      </View>
    </Pressable>
  )
}

function RowDivider(): React.JSX.Element {
  const isDark = useColorScheme() === 'dark'
  return <View className="mx-5 h-px" style={{ backgroundColor: isDark ? '#2E2C3D' : '#E4E2EF' }} />
}

// ─── Cross-platform time-picker modal ─────────────────────────────────────────

type TimePickerModalProps = {
  visible: boolean
  initialValue: string
  onSave: (time: string) => void
  onCancel: () => void
}

function TimePickerModal({
  visible,
  initialValue,
  onSave,
  onCancel,
}: TimePickerModalProps): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'
  const [value, setValue] = useState(initialValue)
  const inputRef = useRef<TextInput>(null)

  // Reset the input whenever the modal opens with a new initialValue
  const handleShow = useCallback((): void => {
    setValue(initialValue)
    // Small delay so the keyboard appears after the modal animation
    setTimeout(() => inputRef.current?.focus(), 100)
  }, [initialValue])

  function handleSave(): void {
    const time = value.trim()
    if (!/^\d{1,2}:\d{2}$/.test(time)) {
      Alert.alert(t('common.invalid_time_title'), t('common.invalid_time_format'))
      return
    }
    const parts = time.split(':')
    const h = parseInt(parts[0] ?? '', 10)
    const m = parseInt(parts[1] ?? '', 10)
    if (isNaN(h) || isNaN(m) || h > 23 || m > 59) {
      Alert.alert(t('common.invalid_time_title'), t('common.invalid_time_range'))
      return
    }
    onSave(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }

  const bg = isDark ? '#1C1B24' : '#FFFFFF'
  const overlayBg = 'rgba(0,0,0,0.5)'
  const textColor = isDark ? '#F0EFF8' : '#1C1B22'
  const mutedColor = isDark ? '#9896A8' : '#807A99'
  const inputBg = isDark ? '#26253A' : '#F4F3F8'
  const borderColor = isDark ? '#2E2C3D' : '#E4E2EF'

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onShow={handleShow}
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: overlayBg,
        }}
      >
        <View
          style={{
            width: '80%',
            backgroundColor: bg,
            borderRadius: 16,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }}
        >
          <Text style={{ fontSize: 17, fontWeight: '600', color: textColor, marginBottom: 6 }}>
            {t('settings.time_picker_title')}
          </Text>
          <Text style={{ fontSize: 13, color: mutedColor, marginBottom: 16 }}>
            {t('settings.time_picker_subtitle')}
          </Text>

          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={setValue}
            placeholder="08:00"
            placeholderTextColor={mutedColor}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
            returnKeyType="done"
            onSubmitEditing={handleSave}
            style={{
              backgroundColor: inputBg,
              borderRadius: 10,
              paddingHorizontal: 14,
              paddingVertical: 11,
              fontSize: 16,
              color: textColor,
              marginBottom: 20,
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              borderTopWidth: 1,
              borderColor: borderColor,
              marginHorizontal: -24,
              paddingHorizontal: 0,
            }}
          >
            <Pressable
              onPress={onCancel}
              style={{ flex: 1, alignItems: 'center', paddingVertical: 14 }}
            >
              <Text style={{ fontSize: 16, color: mutedColor }}>{t('common.cancel')}</Text>
            </Pressable>
            <View style={{ width: 1, backgroundColor: borderColor }} />
            <Pressable
              onPress={handleSave}
              style={{ flex: 1, alignItems: 'center', paddingVertical: 14 }}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#5B4FCF' }}>
                {t('common.save')}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export function SettingsScreen(_props: Props): React.JSX.Element {
  const { t } = useTranslation()

  // Preferences
  const preferences = usePreferencesStore((s) => s.preferences)
  const setTheme = usePreferencesStore((s) => s.setTheme)
  const setNotificationTime = usePreferencesStore((s) => s.setNotificationTime)
  const setLanguage = usePreferencesStore((s) => s.setLanguage)
  const resetPreferences = usePreferencesStore((s) => s.resetPreferences)

  // Data stores — raw state + actions for full reset (never return new functions from selectors)
  const habits = useHabitStore((s) => s.habits)
  const completions = useHabitStore((s) => s.completions)
  const archiveHabit = useHabitStore((s) => s.archiveHabit)
  const removeCompletion = useHabitStore((s) => s.removeCompletion)

  const journalEntries = useJournalStore((s) => s.entries)
  const deleteJournalEntry = useJournalStore((s) => s.deleteEntry)

  const moodLogs = useMoodStore((s) => s.logs)
  const deleteMoodLog = useMoodStore((s) => s.deleteLog)

  const resetHabits = useCallback((): void => {
    habits.forEach((h) => archiveHabit(h.id))
  }, [habits, archiveHabit])

  const clearCompletions = useCallback((): void => {
    completions.forEach((c) => removeCompletion(c.habitId, c.date))
  }, [completions, removeCompletion])

  const deleteAllJournal = useCallback((): void => {
    journalEntries.forEach((e) => deleteJournalEntry(e.id))
  }, [journalEntries, deleteJournalEntry])

  const deleteAllMood = useCallback((): void => {
    moodLogs.forEach((l) => deleteMoodLog(l.id))
  }, [moodLogs, deleteMoodLog])

  // ── Appearance ──────────────────────────────────────────────────────────────

  const themeLabel: Record<Theme, string> = {
    light: t('settings.theme_light'),
    dark: t('settings.theme_dark'),
    system: t('settings.theme_system'),
  }

  const handleAppearance = useCallback((): void => {
    Alert.alert(t('settings.appearance_alert_title'), t('settings.appearance_alert_body'), [
      { text: t('settings.theme_light'), onPress: () => setTheme('light') },
      { text: t('settings.theme_dark'), onPress: () => setTheme('dark') },
      { text: t('settings.theme_system'), onPress: () => setTheme('system') },
      { text: t('common.cancel'), style: 'cancel' },
    ])
  }, [setTheme, t])

  // ── Language ─────────────────────────────────────────────────────────────────

  const languageLabel: Record<AppLanguage, string> = {
    en: t('settings.language_english'),
    'zh-HK': t('settings.language_zh_hk'),
  }

  const currentLanguage: AppLanguage = preferences.language ?? 'en'

  const handleLanguage = useCallback((): void => {
    Alert.alert(t('settings.language_alert_title'), t('settings.language_alert_body'), [
      {
        text: t('settings.language_english'),
        onPress: () => {
          setLanguage('en')
          void i18n.changeLanguage('en')
        },
      },
      {
        text: t('settings.language_zh_hk'),
        onPress: () => {
          setLanguage('zh-HK')
          void i18n.changeLanguage('zh-HK')
        },
      },
      { text: t('common.cancel'), style: 'cancel' },
    ])
  }, [setLanguage, t])

  // ── Notifications ───────────────────────────────────────────────────────────

  const [timePickerVisible, setTimePickerVisible] = useState(false)

  const handleNotifications = useCallback((): void => {
    Alert.alert(t('settings.notifications_alert_title'), t('settings.notifications_alert_body'), [
      {
        text: t('settings.notifications_turn_off'),
        style: 'destructive',
        onPress: () => {
          setNotificationTime(undefined)
          void cancelJournalReminder()
        },
      },
      {
        text: t('settings.notifications_set_time'),
        onPress: () => setTimePickerVisible(true),
      },
      { text: t('common.cancel'), style: 'cancel' },
    ])
  }, [setNotificationTime, t])

  const handleTimeSave = useCallback(
    (normalised: string): void => {
      setTimePickerVisible(false)
      void requestNotificationPermission().then((granted) => {
        if (!granted) {
          Alert.alert(
            t('common.permission_required_title'),
            t('settings.notifications_permission_body'),
          )
          return
        }
        setNotificationTime(normalised)
        void scheduleJournalReminder(normalised)
      })
    },
    [setNotificationTime, t],
  )

  // ── Export data ─────────────────────────────────────────────────────────────

  const handleExport = useCallback((): void => {
    Alert.alert(t('settings.export_alert_title'), t('settings.export_alert_body'), [
      { text: t('common.ok') },
    ])
  }, [t])

  // ── Reset everything ────────────────────────────────────────────────────────

  const handleReset = useCallback((): void => {
    Alert.alert(t('settings.reset_alert_title'), t('settings.reset_alert_body'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.reset_everything'),
        style: 'destructive',
        onPress: () => {
          deleteAllMood()
          deleteAllJournal()
          clearCompletions()
          resetHabits()
          resetPreferences()
          // RootNavigator reacts to onboardingComplete: false declaratively —
          // no manual navigation call needed.
        },
      },
    ])
  }, [deleteAllMood, deleteAllJournal, clearCompletions, resetHabits, resetPreferences, t])

  // ── App version ─────────────────────────────────────────────────────────────

  const appVersion: string = Constants.expoConfig?.version ?? '—'

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-bg dark:bg-dark-bg">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <View className="px-5 pb-2 pt-5">
          <Text className="text-2xl font-bold text-text-primary dark:text-dark-text-primary">
            {t('settings.screen_title')}
          </Text>
        </View>

        {/* ── Preferences ── */}
        <SectionHeader title={t('settings.section_preferences')} />
        <View className="mx-5 overflow-hidden rounded-2xl bg-surface dark:bg-dark-surface">
          <SettingRow
            label={t('settings.appearance')}
            value={themeLabel[preferences.theme]}
            onPress={handleAppearance}
          />
          <RowDivider />
          <SettingRow
            label={t('settings.notifications')}
            value={preferences.notificationTime ?? t('common.off')}
            onPress={handleNotifications}
          />
          <RowDivider />
          <SettingRow
            label={t('settings.language')}
            value={languageLabel[currentLanguage]}
            onPress={handleLanguage}
          />
        </View>

        {/* ── Data ── */}
        <SectionHeader title={t('settings.section_data')} />
        <View className="mx-5 overflow-hidden rounded-2xl bg-surface dark:bg-dark-surface">
          <SettingRow label={t('settings.export_data')} onPress={handleExport} />
        </View>

        {/* ── Danger Zone ── */}
        <SectionHeader title={t('settings.section_danger')} />
        <View className="mx-5 overflow-hidden rounded-2xl bg-surface dark:bg-dark-surface">
          <SettingRow label={t('settings.reset_everything')} destructive onPress={handleReset} />
        </View>

        {/* ── About ── */}
        <SectionHeader title={t('settings.section_about')} />
        <View className="mx-5 overflow-hidden rounded-2xl bg-surface dark:bg-dark-surface">
          <SettingRow label={t('settings.app_version')} value={`v${appVersion}`} />
          <RowDivider />
          <SettingRow
            label={t('settings.privacy_policy')}
            onPress={() => {
              /* TODO: open browser */
            }}
          />
        </View>
      </ScrollView>

      {/* Cross-platform time-picker modal (replaces Alert.prompt which is iOS-only) */}
      <TimePickerModal
        visible={timePickerVisible}
        initialValue={preferences.notificationTime ?? '08:00'}
        onSave={handleTimeSave}
        onCancel={() => setTimePickerVisible(false)}
      />
    </SafeAreaView>
  )
}
