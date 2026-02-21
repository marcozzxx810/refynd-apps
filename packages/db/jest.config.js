/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@nozbe/watermelondb)/)',
  ],
  moduleNameMapper: {
    '^@refynd/core/(.*)$': '<rootDir>/../core/src/$1',
    '^@refynd/core$': '<rootDir>/../core/src/index.ts',
    '^@refynd/db/(.*)$': '<rootDir>/src/$1',
    '^@refynd/db$': '<rootDir>/src/index.ts',
    '@nozbe/watermelondb': '<rootDir>/src/__mocks__/@nozbe/watermelondb.ts',
  },
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/index.ts', '!src/__mocks__/**'],
  coverageThreshold: {
    global: {
      lines: 80,
    },
  },
}
