const path = require('path')
const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const projectRoot = __dirname
const workspaceRoot = path.resolve(projectRoot, '../..')

const config = getDefaultConfig(projectRoot)

// Watch all workspace packages so Metro can resolve them
config.watchFolders = [workspaceRoot]

// extraNodeModules is only a fallback — it won't override a locally-found module.
// resolveRequest unconditionally redirects react/react-native to the single app
// copy, preventing the "multiple React instances" hook error that occurs because
// pnpm creates packages/core/node_modules/react for @types/react's peer.
const appNodeModules = path.resolve(projectRoot, 'node_modules')
const FORCED_MODULES = new Set([
  'react',
  'react-native',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
])

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (FORCED_MODULES.has(moduleName)) {
    return {
      filePath: require.resolve(moduleName, { paths: [appNodeModules] }),
      type: 'sourceFile',
    }
  }
  return context.resolveRequest(context, moduleName, platform)
}

module.exports = withNativeWind(config, { input: './global.css' })
