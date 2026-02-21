const { defaults } = require('jest-config')

/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterFramework: [],
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'mjs', 'cjs'],
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      '(jest-)?react-native' +
      '|@react-native(-community)?' +
      '|expo(nent)?' +
      '|@expo(nent)?/.*' +
      '|@expo-google-fonts/.*' +
      '|react-navigation' +
      '|@react-navigation/.*' +
      '|@unimodules/.*' +
      '|unimodules' +
      '|sentry-expo' +
      '|native-base' +
      '|react-native-svg' +
      '|nativewind' +
      '|@rn-primitives/.*' +
      '|@nozbe/watermelondb' +
      ')/)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@refynd/core/(.*)$': '<rootDir>/../../packages/core/src/$1',
    '^@refynd/core$': '<rootDir>/../../packages/core/src/index.ts',
    '^@refynd/db/(.*)$': '<rootDir>/../../packages/db/src/$1',
    '^@refynd/db$': '<rootDir>/../../packages/db/src/index.ts',
    '^@refynd/ui$': '<rootDir>/../../packages/ui/src/index.ts',
    'react-native-mmkv': '<rootDir>/src/__mocks__/react-native-mmkv.ts',
    '@nozbe/watermelondb': '<rootDir>/src/__mocks__/@nozbe/watermelondb.ts',
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/__mocks__/**',
    '!src/global.css',
  ],
}
