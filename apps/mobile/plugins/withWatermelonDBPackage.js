// Custom Expo config plugin: registers WatermelonDBPackage in MainApplication.kt.
//
// The @morrowdigital/watermelondb-expo-plugin with { disableJsi: true } skips ALL
// Android modifications, so WatermelonDBPackage is never added to getPackages().
// This plugin fills that gap permanently so `expo prebuild --clean` never breaks it.

const { withMainApplication } = require('@expo/config-plugins')

const IMPORT = 'import com.nozbe.watermelondb.WatermelonDBPackage'
const PACKAGE = 'add(WatermelonDBPackage())'

/** @type {import('@expo/config-plugins').ConfigPlugin} */
const withWatermelonDBPackage = (config) => {
  return withMainApplication(config, (mod) => {
    let contents = mod.modResults.contents

    // Add import after the last existing import block
    if (!contents.includes(IMPORT)) {
      contents = contents.replace(
        'import expo.modules.ApplicationLifecycleDispatcher',
        `${IMPORT}\n\nimport expo.modules.ApplicationLifecycleDispatcher`,
      )
    }

    // Add package registration inside getPackages()
    if (!contents.includes(PACKAGE)) {
      contents = contents.replace(
        'PackageList(this).packages.apply {',
        `PackageList(this).packages.apply {\n              add(WatermelonDBPackage())`,
      )
    }

    mod.modResults.contents = contents
    return mod
  })
}

module.exports = withWatermelonDBPackage
