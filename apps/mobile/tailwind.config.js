/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  // NativeWind uses 'class' strategy: colorScheme prop on <View cssInterop> controls dark mode
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ── Light tokens ──────────────────────────────────────────────────────
        bg: '#F4F3F8',
        surface: '#FFFFFF',
        primary: '#5B4FCF',
        secondary: '#9B7FA6',
        accent: '#C9A84C',
        'text-primary': '#1C1B22',
        'text-secondary': '#807A99',
        success: '#5FAD9E',
        destructive: '#C07070',
        muted: '#EDEAF5',
        border: '#E4E2EF',

        // ── Dark tokens ───────────────────────────────────────────────────────
        // Aliased via CSS variables so dark: prefix works in NativeWind
        'dark-bg': '#0F0E14',
        'dark-surface': '#1C1B24',
        'dark-surface-2': '#26253200',
        'dark-text-primary': '#F0EFF8',
        'dark-text-secondary': '#9896A8',
        'dark-border': '#2E2C3D',
        'dark-muted': '#26253200',
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
    },
  },
  plugins: [],
}
