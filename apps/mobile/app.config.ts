import type { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
  name: 'Refynd',
  slug: 'refynd',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './src/assets/icon.png',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './src/assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#F4F3F8',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.refynd.app',
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './src/assets/adaptive-icon.png',
      backgroundColor: '#F4F3F8',
    },
    package: 'com.refynd.app',
  },
  plugins: [
    'expo-font',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#F4F3F8',
        image: './src/assets/splash.png',
        imageWidth: 200,
        resizeMode: 'contain',
      },
    ],
  ],
  extra: {
    eas: {
      projectId: 'TBD',
    },
  },
}

export default config
