import { Ionicons } from '@expo/vector-icons'
import React, { useRef, useState } from 'react'
import { Animated, Pressable, Text, useColorScheme, View } from 'react-native'

import { useTranslation } from '../i18n'

type Props = {
  name: string
  isCompletedToday: boolean
  streak: number
  onToggle: () => void
  onEdit: () => void
  onHistory: () => void
  onArchive: () => void
}

export function HabitListItem({
  name,
  isCompletedToday,
  streak,
  onToggle,
  onEdit,
  onHistory,
  onArchive,
}: Props): React.JSX.Element {
  const { t } = useTranslation()
  const isDark = useColorScheme() === 'dark'
  const [expanded, setExpanded] = useState(false)
  const heightAnim = useRef(new Animated.Value(0)).current

  const checkboxBorderColor = isCompletedToday ? '#5B4FCF' : isDark ? '#2E2C3D' : '#E4E2EF'
  const actionBorderColor = isDark ? '#2E2C3D' : '#E4E2EF'
  const mutedBg = isDark ? '#26253A' : '#EDEAF5'

  function toggleActions(): void {
    const toValue = expanded ? 0 : 44
    Animated.spring(heightAnim, {
      toValue,
      useNativeDriver: false,
      bounciness: 4,
    }).start()
    setExpanded((prev) => !prev)
  }

  function handleEdit(): void {
    setExpanded(false)
    Animated.spring(heightAnim, { toValue: 0, useNativeDriver: false }).start()
    onEdit()
  }

  function handleHistory(): void {
    setExpanded(false)
    Animated.spring(heightAnim, { toValue: 0, useNativeDriver: false }).start()
    onHistory()
  }

  function handleArchive(): void {
    setExpanded(false)
    Animated.spring(heightAnim, { toValue: 0, useNativeDriver: false }).start()
    onArchive()
  }

  return (
    <View className="rounded-2xl bg-surface dark:bg-dark-surface">
      {/* Main card row */}
      <Pressable
        onLongPress={toggleActions}
        delayLongPress={400}
        accessibilityHint={t('habits.accessibility_long_press')}
        className="flex-row items-center px-4 py-4 active:opacity-80"
      >
        {/* Checkbox */}
        <Pressable
          onPress={onToggle}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isCompletedToday }}
          accessibilityLabel={t('habits.accessibility_toggle', {
            name,
            state: isCompletedToday
              ? t('habits.accessibility_toggle_incomplete')
              : t('habits.accessibility_toggle_complete'),
          })}
          className="mr-4 active:opacity-70"
          hitSlop={8}
        >
          <View
            className="h-7 w-7 items-center justify-center rounded-full"
            style={{
              backgroundColor: isCompletedToday ? '#5B4FCF' : 'transparent',
              borderWidth: 2,
              borderColor: checkboxBorderColor,
            }}
          >
            {isCompletedToday && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
          </View>
        </Pressable>

        {/* Habit name */}
        <Text
          className="flex-1 text-base text-text-primary dark:text-dark-text-primary"
          style={{ fontWeight: isCompletedToday ? '600' : '400' }}
          numberOfLines={1}
        >
          {name}
        </Text>

        {/* Streak badge */}
        {streak > 0 && (
          <View
            className="ml-3 flex-row items-center gap-1 rounded-full px-3 py-1"
            style={{ backgroundColor: mutedBg }}
          >
            <Text style={{ fontSize: 13 }}>🔥</Text>
            <Text className="text-xs font-semibold text-primary">{streak}</Text>
          </View>
        )}

        {/* Long-press hint chevron */}
        <View className="ml-2">
          <Ionicons
            name={expanded ? 'chevron-up' : 'ellipsis-horizontal'}
            size={16}
            color={isDark ? '#9896A8' : '#807A99'}
          />
        </View>
      </Pressable>

      {/* Animated action row */}
      <Animated.View style={{ height: heightAnim, overflow: 'hidden' }}>
        <View
          className="flex-row items-center px-4"
          style={{ borderTopWidth: 1, borderColor: actionBorderColor, height: 44 }}
        >
          <Pressable onPress={handleEdit} className="mr-5 active:opacity-70">
            <Text className="text-sm font-semibold text-primary">{t('habits.action_edit')}</Text>
          </Pressable>
          <Pressable onPress={handleHistory} className="mr-5 active:opacity-70">
            <Text className="text-sm font-semibold text-text-secondary dark:text-dark-text-secondary">
              {t('habits.action_history')}
            </Text>
          </Pressable>
          <Pressable onPress={handleArchive} className="active:opacity-70">
            <Text className="text-sm font-semibold text-destructive">
              {t('habits.action_archive')}
            </Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  )
}
