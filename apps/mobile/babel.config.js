module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      // Use require.resolve to pin to project-local installs, preventing
      // Node module resolution from walking up to stale global node_modules.
      [require.resolve('babel-preset-expo'), { jsxImportSource: 'nativewind' }],
      require.resolve('nativewind/babel'),
    ],
  }
}
