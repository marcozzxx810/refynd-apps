module.exports = function (api) {
  api.cache(true)
  return {
    plugins: [
      [require('@babel/plugin-proposal-decorators').default, { legacy: true }],
      require.resolve('react-native-reanimated/plugin'),
    ],
    presets: [
      [require.resolve('babel-preset-expo'), { jsxImportSource: 'nativewind' }],
      require.resolve('nativewind/babel'),
    ],
  }
}
