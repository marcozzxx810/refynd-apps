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

// 4. Force react-native-gesture-handler to resolve from compiled commonjs (not src/)
//    - src/ triggers importExportLiveBindings TSQualifiedName crash in @expo/metro-config
//    - lib/module is ESM which Hermes cannot execute at runtime
const gestureHandlerPkg = path.dirname(require.resolve('react-native-gesture-handler/package.json'))
const originalResolveRequest = config.resolver.resolveRequest
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-gesture-handler') {
    return {
      filePath: path.join(gestureHandlerPkg, 'lib/commonjs/index.js'),
      type: 'sourceFile',
    }
  }
  // Also redirect sub-path imports e.g. react-native-gesture-handler/ReanimatedSwipeable
  if (moduleName.startsWith('react-native-gesture-handler/')) {
    const subpath = moduleName.replace('react-native-gesture-handler/', '')
    const candidate = path.join(gestureHandlerPkg, 'lib/commonjs', subpath + '.js')
    const fs = require('fs')
    if (fs.existsSync(candidate)) {
      return { filePath: candidate, type: 'sourceFile' }
    }
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform)
  }
  return context.resolveRequest(context, moduleName, platform)
}

module.exports = withNativeWind(config, { input: './src/global.css' })
