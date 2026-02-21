/**
 * Minimal WatermelonDB mock for unit tests.
 * Integration tests in packages/db use the real LokiJSAdapter.
 */

export class Model {
  static table = ''
  id: string = ''
}

export class Database {
  collections = {
    get: jest.fn(),
  }
  write = jest.fn(async (fn: () => Promise<unknown>) => fn())
  batch = jest.fn()
}

export const appSchema = jest.fn((schema: unknown) => schema)
export const tableSchema = jest.fn((schema: unknown) => schema)
export const Q = {
  where: jest.fn(),
  and: jest.fn(),
  or: jest.fn(),
  gte: jest.fn(),
  lte: jest.fn(),
  eq: jest.fn(),
}

// decorator stubs
export const field = () => (_: unknown, __: unknown) => undefined
export const date = () => (_: unknown, __: unknown) => undefined
export const readonly = (_: unknown, __: unknown) => undefined
export const immutableRelation = () => (_: unknown, __: unknown) => undefined
export const relation = () => (_: unknown, __: unknown) => undefined
export const children = () => (_: unknown, __: unknown) => undefined
export const lazy = (_: unknown, __: unknown) => undefined
