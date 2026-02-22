module.exports = function (api) {
  api.cache(true)
  return {
    plugins: [[require('@babel/plugin-proposal-decorators').default, { legacy: true }]],
    presets: [
      [require.resolve('babel-preset-expo'), { jsxImportSource: 'nativewind' }],
      require.resolve('nativewind/babel'),
    ],
  }
}
