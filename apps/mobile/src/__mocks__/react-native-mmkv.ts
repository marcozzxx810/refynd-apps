/**
 * Mock for react-native-mmkv.
 * Backed by a plain Map so tests can read/write synchronously
 * without native modules.
 */

const store = new Map<string, string | number | boolean | ArrayBuffer>()

export class MMKV {
  set(key: string, value: string | number | boolean | ArrayBuffer): void {
    store.set(key, value)
  }

  getString(key: string): string | undefined {
    const v = store.get(key)
    return typeof v === 'string' ? v : undefined
  }

  getNumber(key: string): number | undefined {
    const v = store.get(key)
    return typeof v === 'number' ? v : undefined
  }

  getBoolean(key: string): boolean | undefined {
    const v = store.get(key)
    return typeof v === 'boolean' ? v : undefined
  }

  contains(key: string): boolean {
    return store.has(key)
  }

  delete(key: string): void {
    store.delete(key)
  }

  clearAll(): void {
    store.clear()
  }

  getAllKeys(): string[] {
    return Array.from(store.keys())
  }
}
