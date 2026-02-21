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

// ─── Onboarding Stack ─────────────────────────────────────────────────────────

export type OnboardingStackParamList = {
  Welcome: undefined
  ValuesQuiz: undefined
  FirstHabitSetup: undefined
}

// ─── Root Stack ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>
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

export type OnboardingStackScreenProps<T extends keyof OnboardingStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<OnboardingStackParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>
