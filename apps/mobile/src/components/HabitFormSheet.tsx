import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet'
import { HabitFrequencyValues, generateId } from '@refynd/core'
import type { Habit, HabitFrequency } from '@refynd/core'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, Pressable, Switch, Text, useColorScheme, View } from 'react-native'
import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet'

import { requestNotificationPermission } from '../notifications'

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const

type Props = {
  visible: boolean
  editingHabit: Habit | null
  onSave: (habit: Habit) => void
  onClose: () => void
}

export function HabitFormSheet({
  visible,
  editingHabit,
  onSave,
  onClose,
}: Props): React.JSX.Element {
  const sheetRef = useRef<BottomSheet>(null)
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  // Dark-aware color tokens
  const colors = useMemo(
    () => ({
      bg: isDark ? '#1C1B24' : '#FFFFFF',
      surface: isDark ? '#26253A' : '#F4F3F8',
      inputBg: isDark ? '#26253A' : '#F4F3F8',
      inputText: isDark ? '#F0EFF8' : '#1C1B22',
      labelText: isDark ? '#9896A8' : '#807A99',
      chipInactive: isDark ? '#2E2C3D' : '#EDEAF5',
      chipInactiveText: isDark ? '#9896A8' : '#807A99',
      handle: isDark ? '#3E3C52' : '#E4E2EF',
      border: isDark ? '#2E2C3D' : '#E4E2EF',
      primary: '#5B4FCF',
      primaryLight: isDark ? '#A89AE8' : '#5B4FCF',
      error: '#C07070',
      placeholder: isDark ? '#6B6980' : '#807A99',
    }),
    [isDark],
  )

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [frequency, setFrequency] = useState<HabitFrequency>(HabitFrequencyValues.Daily)
  const [selectedDays, setSelectedDays] = useState<number[]>([])
  const [reminderEnabled, setReminderEnabled] = useState(false)
  const [reminderTime, setReminderTime] = useState('08:00')

  // Sync fields when editing habit changes or sheet opens
  useEffect(() => {
    if (editingHabit) {
      setName(editingHabit.name)
      setDescription(editingHabit.description ?? '')
      setFrequency(editingHabit.frequency)
      setSelectedDays(editingHabit.days ?? [])
      setReminderEnabled(editingHabit.reminderTime !== undefined)
      setReminderTime(editingHabit.reminderTime ?? '08:00')
    } else {
      setName('')
      setDescription('')
      setFrequency(HabitFrequencyValues.Daily)
      setSelectedDays([])
      setReminderEnabled(false)
      setReminderTime('08:00')
    }
  }, [editingHabit, visible])

  // Open/close sheet when `visible` changes
  useEffect(() => {
    if (visible) {
      sheetRef.current?.expand()
    } else {
      sheetRef.current?.close()
    }
  }, [visible])

  const isValid = useMemo(() => {
    if (name.trim().length === 0) return false
    if (frequency === HabitFrequencyValues.SpecificDays && selectedDays.length === 0) return false
    return true
  }, [name, frequency, selectedDays])

  function toggleDay(dayIndex: number): void {
    setSelectedDays((prev) =>
      prev.includes(dayIndex) ? prev.filter((d) => d !== dayIndex) : [...prev, dayIndex],
    )
  }

  /**
   * Handles the reminder Switch toggle.
   * When enabling, requests notification permission first. If denied, the switch
   * is left off and an alert is shown.
   */
  async function handleReminderToggle(value: boolean): Promise<void> {
    if (!value) {
      setReminderEnabled(false)
      return
    }

    const granted = await requestNotificationPermission()
    if (granted) {
      setReminderEnabled(true)
    } else {
      Alert.alert(
        'Permission required',
        'Refynd needs notification permission to send habit reminders. Please enable it in your device Settings.',
        [{ text: 'OK' }],
      )
    }
  }

  function handleSave(): void {
    if (!isValid) return
    const habit: Habit = {
      id: editingHabit?.id ?? generateId(),
      name: name.trim(),
      description: description.trim() || undefined,
      frequency,
      days: frequency === HabitFrequencyValues.SpecificDays ? selectedDays : undefined,
      reminderTime: reminderEnabled ? reminderTime : undefined,
      createdAt: editingHabit?.createdAt ?? Date.now(),
      archivedAt: editingHabit?.archivedAt,
    }
    onSave(habit)
    onClose()
  }

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} />
    ),
    [],
  )

  const labelStyle = useMemo(
    () => ({
      fontSize: 12,
      fontWeight: '600' as const,
      color: colors.labelText,
      textTransform: 'uppercase' as const,
      letterSpacing: 0.8,
      marginBottom: 6,
    }),
    [colors.labelText],
  )

  const inputStyle = useMemo(
    () => ({
      backgroundColor: colors.inputBg,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      color: colors.inputText,
    }),
    [colors.inputBg, colors.inputText],
  )

  return (
    <BottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={['75%', '92%']}
      enablePanDownToClose
      onClose={onClose}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{ backgroundColor: colors.handle, width: 40 }}
      backgroundStyle={{ backgroundColor: colors.bg }}
      keyboardBehavior="extend"
      keyboardBlurBehavior="restore"
    >
      <BottomSheetScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Sheet title */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: '700',
            color: colors.inputText,
            marginTop: 8,
            marginBottom: 24,
          }}
        >
          {editingHabit ? 'Edit Habit' : 'New Habit'}
        </Text>

        {/* Name */}
        <Text style={labelStyle}>Habit name</Text>
        <BottomSheetTextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g. Morning run"
          placeholderTextColor={colors.placeholder}
          maxLength={50}
          returnKeyType="next"
          style={inputStyle}
        />

        {/* Description */}
        <Text style={[labelStyle, { marginTop: 16 }]}>Description (optional)</Text>
        <BottomSheetTextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Optional note…"
          placeholderTextColor={colors.placeholder}
          maxLength={150}
          multiline
          numberOfLines={2}
          style={[inputStyle, { minHeight: 64, textAlignVertical: 'top', paddingTop: 12 }]}
        />

        {/* Frequency toggle */}
        <Text style={[labelStyle, { marginTop: 20 }]}>Frequency</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          {(
            [HabitFrequencyValues.Daily, HabitFrequencyValues.SpecificDays] as HabitFrequency[]
          ).map((f) => {
            const active = frequency === f
            return (
              <Pressable
                key={f}
                onPress={() => setFrequency(f)}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 12,
                  alignItems: 'center',
                  backgroundColor: active ? colors.primary : colors.chipInactive,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: active ? '#FFFFFF' : colors.chipInactiveText,
                  }}
                >
                  {f === HabitFrequencyValues.Daily ? 'Daily' : 'Specific Days'}
                </Text>
              </Pressable>
            )
          })}
        </View>

        {/* Day picker */}
        {frequency === HabitFrequencyValues.SpecificDays && (
          <View style={{ marginTop: 16 }}>
            <Text style={labelStyle}>Select days</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              {DAY_LABELS.map((label, idx) => {
                const active = selectedDays.includes(idx)
                return (
                  <Pressable
                    key={idx}
                    onPress={() => toggleDay(idx)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: active ? colors.primary : colors.chipInactive,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: '600',
                        color: active ? '#FFFFFF' : colors.chipInactiveText,
                      }}
                    >
                      {label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
            {selectedDays.length === 0 && (
              <Text style={{ fontSize: 12, color: colors.error, marginTop: 6 }}>
                Select at least one day
              </Text>
            )}
          </View>
        )}

        {/* Reminder */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 24,
          }}
        >
          <View>
            <Text style={labelStyle}>Reminder</Text>
            <Text style={{ fontSize: 12, color: colors.labelText, marginTop: 2 }}>
              Requires notification permissions
            </Text>
          </View>
          <Switch
            value={reminderEnabled}
            onValueChange={(v) => void handleReminderToggle(v)}
            trackColor={{ false: colors.handle, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {reminderEnabled && (
          <View style={{ marginTop: 12 }}>
            <Text style={labelStyle}>Time</Text>
            <BottomSheetTextInput
              value={reminderTime}
              onChangeText={setReminderTime}
              placeholder="08:00"
              placeholderTextColor={colors.placeholder}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              style={inputStyle}
            />
            <Text style={{ fontSize: 12, color: colors.labelText, marginTop: 4 }}>
              Format: HH:MM (24-hour)
            </Text>
          </View>
        )}

        {/* Save button */}
        <Pressable
          onPress={handleSave}
          disabled={!isValid}
          style={{
            marginTop: 32,
            paddingVertical: 14,
            borderRadius: 16,
            alignItems: 'center',
            backgroundColor: colors.primary,
            opacity: isValid ? 1 : 0.4,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
            {editingHabit ? 'Save Changes' : 'Add Habit'}
          </Text>
        </Pressable>
      </BottomSheetScrollView>
    </BottomSheet>
  )
}
