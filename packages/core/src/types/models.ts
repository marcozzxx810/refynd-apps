export const HabitFrequency = {
  Daily: 'daily',
  SpecificDays: 'specific_days',
} as const

export type HabitFrequency = (typeof HabitFrequency)[keyof typeof HabitFrequency]

export const MoodValue = {
  Low: 1,
  Neutral: 2,
  Good: 3,
  Great: 4,
  Excellent: 5,
} as const

export type MoodValue = (typeof MoodValue)[keyof typeof MoodValue]

export const Theme = {
  Light: 'light',
  Dark: 'dark',
  System: 'system',
} as const

export type Theme = (typeof Theme)[keyof typeof Theme]

export type Habit = {
  id: string
  name: string
  description?: string
  frequency: HabitFrequency
  days?: number[]
  reminderTime?: string
  createdAt: number
  archivedAt?: number
}

export type HabitCompletion = {
  id: string
  habitId: string
  date: string
  completedAt: number
  note?: string
}

export type JournalEntry = {
  id: string
  date: string
  content: string
  promptId?: string
  mood?: MoodValue
  tags: string[]
  createdAt: number
  updatedAt: number
}

export type MoodLog = {
  id: string
  date: string
  value: MoodValue
  note?: string
  createdAt: number
}

export type Prompt = {
  id: string
  text: string
  category: string
}

export const AppLanguage = {
  En: 'en',
  ZhHK: 'zh-HK',
} as const

export type AppLanguage = (typeof AppLanguage)[keyof typeof AppLanguage]

export type UserPreferences = {
  onboardingComplete: boolean
  theme: Theme
  selectedValues: string[]
  notificationTime?: string
  language?: AppLanguage
}
