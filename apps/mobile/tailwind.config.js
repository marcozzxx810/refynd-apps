const { hairlineWidth } = require('nativewind/theme')
const baseConfig = require('../../packages/config/tailwind.config')

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...baseConfig,
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    ...baseConfig.theme,
    extend: {
      ...baseConfig.theme?.extend,
      borderWidth: {
        hairline: hairlineWidth(),
      },
    },
  },
}
