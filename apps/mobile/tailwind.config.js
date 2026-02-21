/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#F4F3F8',
        surface: '#FFFFFF',
        primary: '#5B4FCF',
        secondary: '#9B7FA6',
        accent: '#C9A84C',
        'text-primary': '#1C1B22',
        'text-secondary': '#807A99',
        success: '#5FAD9E',
        destructive: '#C07070',
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
    },
  },
  plugins: [],
}
