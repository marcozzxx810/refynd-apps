/** @type {import('tailwindcss').Config} */
module.exports = {
  // Content paths are overridden per-app; this base config is extended
  content: [],
  theme: {
    extend: {
      colors: {
        // Dusk palette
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
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        full: '9999px',
      },
      spacing: {
        4.5: '18px',
        13: '52px',
        15: '60px',
        18: '72px',
        22: '88px',
        26: '104px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(28, 27, 34, 0.08), 0 1px 2px rgba(28, 27, 34, 0.04)',
        elevated: '0 4px 12px rgba(28, 27, 34, 0.10), 0 2px 4px rgba(28, 27, 34, 0.06)',
      },
    },
  },
  plugins: [],
}
