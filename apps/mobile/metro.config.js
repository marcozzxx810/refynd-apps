const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')
const path = require('path')

const projectRoot = __dirname
const workspaceRoot = path.resolve(projectRoot, '../..')

const config = getDefaultConfig(projectRoot)

// 1. Watch all files in the monorepo
config.watchFolders = [workspaceRoot]

// 2. Let Metro resolve packages from workspace root
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
]

// 3. Block stale global node_modules from leaking into Metro resolution
const { exclusionList } = require('metro-config')
config.resolver.blockList = exclusionList([
  /\/Users\/marcozzxx810\/node_modules\/.*/,
])

module.exports = withNativeWind(config, { input: './src/global.css' })
