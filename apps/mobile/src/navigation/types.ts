import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'

// ─── Tab Navigator ───────────────────────────────────────────────────────────

export type TabParamList = {
  Home: undefined
  JournalMood: undefined
  Habits: undefined
  Settings: undefined
}

// ─── Journal Stack ────────────────────────────────────────────────────────────

export type JournalStackParamList = {
  JournalList: undefined
  NewJournalEntry: undefined
  JournalEntryDetail: { entryId: string }
}

// ─── Root Stack ───────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Onboarding: undefined
  Main: NavigatorScreenParams<TabParamList>
}

// ─── Screen prop helpers ──────────────────────────────────────────────────────

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>

export type JournalStackScreenProps<T extends keyof JournalStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<JournalStackParamList, T>,
  TabScreenProps<'JournalMood'>
>
