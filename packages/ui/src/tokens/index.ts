// Design tokens for the Dusk palette + Inter typography scale
// These mirror tailwind.config.js and are used directly in component styles

export const colors = {
  background: '#F4F3F8',
  surface: '#FFFFFF',
  primary: {
    DEFAULT: '#5B4FCF',
    light: '#7B70DB',
    dark: '#4238A8',
  },
  secondary: {
    DEFAULT: '#9B7FA6',
    light: '#B59DBE',
    dark: '#7A6285',
  },
  accent: {
    DEFAULT: '#C9A84C',
    light: '#D9BF7A',
    dark: '#A6892E',
  },
  text: {
    primary: '#1C1B22',
    secondary: '#807A99',
    disabled: '#B8B4C8',
  },
  success: '#5FAD9E',
  destructive: '#C07070',
  border: '#E4E2EF',
  muted: '#EDEAF5',
} as const

export type ColorToken = typeof colors

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const

export type SpacingToken = keyof typeof spacing

export const radius = {
  sm: 6,
  DEFAULT: 10,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const

export type RadiusToken = keyof typeof radius

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const

export const lineHeight = {
  xs: 16,
  sm: 20,
  base: 24,
  lg: 28,
  xl: 28,
  '2xl': 32,
  '3xl': 36,
  '4xl': 40,
} as const

export type FontSizeToken = keyof typeof fontSize

export const fontWeight = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const

export type FontWeightToken = keyof typeof fontWeight

export const fontFamily = {
  sans: 'Inter',
  mono: 'JetBrains Mono',
} as const

export const shadow = {
  card: {
    shadowColor: '#1C1B22',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  elevated: {
    shadowColor: '#1C1B22',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
} as const
