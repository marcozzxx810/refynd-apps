import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'

// ─── Tab Navigator ────────────────────────────────────────────────────────────

export type TabParamList = {
  Home: undefined
  Journal: undefined
  Habits: undefined
  Mood: undefined
  Settings: undefined
}

// ─── Root Stack ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Onboarding: undefined
  Main: NavigatorScreenParams<TabParamList>
  // Journal stack
  NewJournalEntry: { promptId?: string }
  JournalEntryDetail: { entryId: string }
  // Habit stack
  CreateHabit: undefined
  HabitHistory: { habitId: string }
}

// ─── Convenience screen-prop types ───────────────────────────────────────────

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>
