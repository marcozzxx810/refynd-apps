import { getLocales } from 'expo-localization'
import i18next from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'

import en from './locales/en.json'
import zhHK from './locales/zh-HK.json'

// ─── Supported languages ──────────────────────────────────────────────────────

export type AppLanguage = 'en' | 'zh-HK'

export const SUPPORTED_LANGUAGES: AppLanguage[] = ['en', 'zh-HK']

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  'zh-HK': '繁體中文',
}

// ─── Locale detection ─────────────────────────────────────────────────────────

/**
 * Maps a raw BCP-47 language tag from the device to one of our supported
 * AppLanguage codes. Falls back to 'en' for anything unrecognised.
 */
export function detectDeviceLanguage(): AppLanguage {
  const locales = getLocales()
  const tag = locales[0]?.languageTag ?? 'en'

  // Traditional Chinese variants → zh-HK
  if (
    tag.startsWith('zh-HK') ||
    tag.startsWith('zh-TW') ||
    tag.startsWith('zh-MO') ||
    tag.startsWith('zh-Hant')
  ) {
    return 'zh-HK'
  }

  return 'en'
}

// ─── i18next initialisation ───────────────────────────────────────────────────

export const resources = {
  en: { translation: en },
  'zh-HK': { translation: zhHK },
} as const

/**
 * Initialise i18next with bundled translations.
 * Call this once (synchronously) before the React tree mounts.
 * Pass an optional `language` override (from persisted preferences); if omitted
 * the device locale is used.
 */
export function initI18n(language?: AppLanguage): void {
  void i18next.use(initReactI18next).init({
    lng: language ?? detectDeviceLanguage(),
    fallbackLng: 'en',
    resources,
    interpolation: {
      // React already escapes values — no need for i18next to double-escape
      escapeValue: false,
    },
    // Disable missing-key warnings in production
    saveMissing: false,
  })
}

// ─── Re-export hook for convenience ──────────────────────────────────────────

export { useTranslation }
export default i18next
