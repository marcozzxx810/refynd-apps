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
config.resolver.blockList = /\/Users\/marcozzxx810\/node_modules\/.*/

// 4. Force react-native-gesture-handler to resolve from compiled lib (not src/)
//    to avoid @expo/metro-config importExportLiveBindings TSQualifiedName crash
const gestureHandlerPkg = path.dirname(require.resolve('react-native-gesture-handler/package.json'))
const originalResolveRequest = config.resolver.resolveRequest
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-gesture-handler') {
    return {
      filePath: path.join(gestureHandlerPkg, 'lib/module/index.js'),
      type: 'sourceFile',
    }
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform)
  }
  return context.resolveRequest(context, moduleName, platform)
}

module.exports = withNativeWind(config, { input: './src/global.css' })
