/**
 * Result<T, E> — used for all data-layer operations.
 * Never throw from business logic; return a Result instead.
 *
 * @example
 * function divide(a: number, b: number): Result<number> {
 *   if (b === 0) return { ok: false, error: new Error('Division by zero') }
 *   return { ok: true, value: a / b }
 * }
 */
export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E }

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value }
}

export function err<E = Error>(error: E): Result<never, E> {
  return { ok: false, error }
}
