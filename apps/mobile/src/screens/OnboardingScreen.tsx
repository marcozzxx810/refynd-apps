import { usePreferencesStore } from '@refynd/core'
import React, { useRef, useState } from 'react'
import {
  Alert,
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import type { RootStackScreenProps } from '../navigation/types'
import { requestNotificationPermission, scheduleJournalReminder } from '../notifications'

// ─── Types ────────────────────────────────────────────────────────────────────

type Props = RootStackScreenProps<'Onboarding'>

const { width: SCREEN_WIDTH } = Dimensions.get('window')

// ─── Step 1 — Welcome ─────────────────────────────────────────────────────────

function WelcomeStep({ onNext }: { onNext: () => void }): React.JSX.Element {
  return (
    <View style={{ width: SCREEN_WIDTH }} className="flex-1 items-center justify-center px-8">
      <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl bg-primary">
        <Text className="text-4xl">✦</Text>
      </View>
      <Text className="text-center text-3xl font-bold text-text-primary dark:text-dark-text-primary">
        Welcome to Refynd
      </Text>
      <Text className="mt-3 text-center text-base leading-relaxed text-text-secondary dark:text-dark-text-secondary">
        Your personal space for building habits, journaling your thoughts, and tracking your mood —
        all private, all on-device.
      </Text>

      <TouchableOpacity
        className="mt-12 w-full items-center rounded-2xl bg-primary py-4"
        onPress={onNext}
        activeOpacity={0.8}
      >
        <Text className="text-base font-semibold text-white">Get Started</Text>
      </TouchableOpacity>
    </View>
  )
}

// ─── Step 2 — Notifications ───────────────────────────────────────────────────

function NotificationsStep({
  onEnable,
  onSkip,
}: {
  onEnable: (time: string) => void
  onSkip: () => void
}): React.JSX.Element {
  const isDark = useColorScheme() === 'dark'
  const [timeValue, setTimeValue] = useState('08:00')
  const inputRef = useRef<TextInput>(null)

  const inputBg = isDark ? '#26253A' : '#F4F3F8'
  const inputText = isDark ? '#F0EFF8' : '#1C1B22'
  const mutedColor = isDark ? '#9896A8' : '#807A99'
  const borderColor = isDark ? '#2E2C3D' : '#E4E2EF'

  function handleEnable(): void {
    const time = timeValue.trim()
    if (!/^\d{1,2}:\d{2}$/.test(time)) {
      Alert.alert('Invalid time', 'Please enter a time in HH:MM format (e.g. 08:00).')
      return
    }
    const parts = time.split(':')
    const h = parseInt(parts[0] ?? '', 10)
    const m = parseInt(parts[1] ?? '', 10)
    if (isNaN(h) || isNaN(m) || h > 23 || m > 59) {
      Alert.alert('Invalid time', 'Hour must be 0–23 and minute must be 0–59.')
      return
    }
    const normalised = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
    onEnable(normalised)
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ width: SCREEN_WIDTH, flex: 1 }}
    >
      <View className="flex-1 items-center justify-center px-8">
        <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 dark:bg-primary/20">
          <Text className="text-4xl">🔔</Text>
        </View>

        <Text className="text-center text-3xl font-bold text-text-primary dark:text-dark-text-primary">
          Daily Reminder
        </Text>
        <Text className="mt-3 text-center text-base leading-relaxed text-text-secondary dark:text-dark-text-secondary">
          Set a daily time to be reminded to write in your journal. You can always change this later
          in Settings.
        </Text>

        {/* Time input */}
        <View className="mt-8 w-full">
          <Text className="mb-2 text-sm font-medium text-text-secondary dark:text-dark-text-secondary">
            Reminder time (HH:MM, 24-hour)
          </Text>
          <TextInput
            ref={inputRef}
            value={timeValue}
            onChangeText={setTimeValue}
            placeholder="08:00"
            placeholderTextColor={mutedColor}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
            returnKeyType="done"
            onSubmitEditing={handleEnable}
            style={{
              backgroundColor: inputBg,
              borderWidth: 1,
              borderColor,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 20,
              fontWeight: '600',
              color: inputText,
              textAlign: 'center',
              letterSpacing: 2,
            }}
          />
        </View>

        {/* Enable button */}
        <TouchableOpacity
          className="mt-6 w-full items-center rounded-2xl bg-primary py-4"
          onPress={handleEnable}
          activeOpacity={0.8}
        >
          <Text className="text-base font-semibold text-white">Enable &amp; Continue</Text>
        </TouchableOpacity>

        {/* Skip */}
        <TouchableOpacity className="mt-4 w-full items-center py-3" onPress={onSkip}>
          <Text className="text-base text-text-secondary dark:text-dark-text-secondary">
            Skip for now
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

// ─── Step 3 — Ready ───────────────────────────────────────────────────────────

function ReadyStep({
  notificationEnabled,
  onFinish,
}: {
  notificationEnabled: boolean
  onFinish: () => void
}): React.JSX.Element {
  return (
    <View style={{ width: SCREEN_WIDTH }} className="flex-1 items-center justify-center px-8">
      <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl bg-green-100 dark:bg-green-900/40">
        <Text className="text-4xl">✓</Text>
      </View>

      <Text className="text-center text-3xl font-bold text-text-primary dark:text-dark-text-primary">
        You're all set!
      </Text>
      <Text className="mt-3 text-center text-base leading-relaxed text-text-secondary dark:text-dark-text-secondary">
        {notificationEnabled
          ? 'Your daily reminder is on. Start by logging your mood or writing your first journal entry.'
          : 'You can enable a daily journal reminder any time from Settings. Start by logging your mood or writing your first entry.'}
      </Text>

      <TouchableOpacity
        className="mt-12 w-full items-center rounded-2xl bg-primary py-4"
        onPress={onFinish}
        activeOpacity={0.8}
      >
        <Text className="text-base font-semibold text-white">Open Refynd</Text>
      </TouchableOpacity>
    </View>
  )
}

// ─── Step dots ────────────────────────────────────────────────────────────────

function StepDots({ total, current }: { total: number; current: number }): React.JSX.Element {
  return (
    <View className="flex-row items-center justify-center gap-2 pb-6">
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          className={[
            'h-2 rounded-full',
            i === current
              ? 'w-6 bg-primary'
              : 'w-2 bg-text-secondary/30 dark:bg-dark-text-secondary/30',
          ].join(' ')}
        />
      ))}
    </View>
  )
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export function OnboardingScreen(_props: Props): React.JSX.Element {
  const setOnboardingComplete = usePreferencesStore((s) => s.setOnboardingComplete)
  const setNotificationTime = usePreferencesStore((s) => s.setNotificationTime)

  const [step, setStep] = useState(0)
  const [notificationEnabled, setNotificationEnabled] = useState(false)
  const listRef = useRef<FlatList>(null)

  function goToStep(index: number): void {
    setStep(index)
    listRef.current?.scrollToIndex({ index, animated: true })
  }

  function handleWelcomeNext(): void {
    goToStep(1)
  }

  function handleEnableNotification(time: string): void {
    void requestNotificationPermission().then((granted) => {
      if (!granted) {
        Alert.alert(
          'Permission required',
          'Please enable notifications in your device Settings to use reminders.',
        )
        // Still advance — user can set it later from Settings
        goToStep(2)
        return
      }
      setNotificationTime(time)
      void scheduleJournalReminder(time)
      setNotificationEnabled(true)
      goToStep(2)
    })
  }

  function handleSkipNotification(): void {
    goToStep(2)
  }

  function handleFinish(): void {
    setOnboardingComplete(true)
  }

  const steps = [
    <WelcomeStep key="welcome" onNext={handleWelcomeNext} />,
    <NotificationsStep
      key="notifications"
      onEnable={handleEnableNotification}
      onSkip={handleSkipNotification}
    />,
    <ReadyStep key="ready" notificationEnabled={notificationEnabled} onFinish={handleFinish} />,
  ]

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg dark:bg-dark-bg">
      <FlatList
        ref={listRef}
        data={steps}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => item}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        style={{ flex: 1 }}
      />
      <StepDots total={3} current={step} />
    </SafeAreaView>
  )
}
