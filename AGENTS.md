# AGENTS.md

## Repository Overview

**Refynd** is a cross-platform (iOS + Android) self-growth app built with React Native (Expo).
This repository is a **Turborepo monorepo** managed with **PNPM workspaces**.

### Workspace Layout

```
refynd-apps/
├── apps/
│   └── mobile/              # Expo React Native app (main product)
├── packages/
│   ├── ui/                  # Shared design system: tokens, base components
│   ├── core/                # Business logic, Zustand stores, utilities
│   ├── db/                  # WatermelonDB schema, models, migrations
│   └── config/              # Shared tsconfig, ESLint, Prettier, NativeWind config
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

Package names follow the `@refynd/<name>` convention (e.g. `@refynd/ui`, `@refynd/core`).

---

## Build / Lint / Test Commands

### Root (run from repo root via Turborepo)

```bash
pnpm build                        # Build all packages
pnpm lint                         # Lint all packages
pnpm typecheck                    # Run tsc --noEmit across all packages
pnpm test                         # Run all tests
pnpm test --filter=@refynd/core   # Run tests for one package only
```

### Mobile app (Expo)

```bash
pnpm --filter @refynd/mobile start          # Start Metro bundler
pnpm --filter @refynd/mobile ios            # Run on iOS simulator
pnpm --filter @refynd/mobile android        # Run on Android emulator
pnpm --filter @refynd/mobile tsc --noEmit   # Type-check mobile app
```

### Running a single test file

```bash
pnpm --filter @refynd/core test -- --testPathPattern=habits
```

### Running a single test by name

```bash
pnpm --filter @refynd/core test -- --testPathPattern=habits -t "should create a habit"
```

### Running tests in watch mode

```bash
pnpm --filter @refynd/core test -- --watch
```

### Lint a single package

```bash
pnpm --filter @refynd/ui lint
```

---

## TypeScript

- `strict: true` is **required** in every `tsconfig.json`. Never disable strict flags.
- **No `any`**. Use `unknown` and narrow with type guards.
- All exported functions and hooks must have explicit return type annotations.
- Avoid TypeScript `enum` — use `as const` objects instead:
  ```ts
  // Correct
  export const Mood = { Low: 1, Neutral: 2, Good: 3, Great: 4 } as const
  export type Mood = (typeof Mood)[keyof typeof Mood]
  ```
- Prefer `type` over `interface` for object shapes. Use `interface` only for
  declaration merging or class contracts.
- Path aliases are configured in `packages/config/tsconfig.base.json`:
  - `@refynd/ui` → `packages/ui/src`
  - `@refynd/core` → `packages/core/src`
  - `@refynd/db` → `packages/db/src`

---

## Code Style & Formatting

**Prettier config** (defined in `packages/config/prettier.config.js`):

```js
{
  semi: false,
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 100,
  tabWidth: 2,
}
```

**ESLint** extends `@refynd/config/eslint` which includes:
- `eslint-config-expo`
- `@typescript-eslint/recommended`
- `eslint-plugin-import` (import ordering enforced)

---

## Naming Conventions

| Subject | Convention | Example |
|---------|-----------|---------|
| React components | `PascalCase` | `HabitCard.tsx` |
| Hooks | `camelCase` with `use` prefix | `useHabits.ts` |
| Stores (Zustand) | `camelCase` with `Store` suffix | `habitStore.ts` |
| Constants | `SCREAMING_SNAKE_CASE` | `MAX_HABITS = 3` |
| Files | `kebab-case` for non-components | `habit-utils.ts` |
| DB models | `PascalCase`, singular | `Habit`, `JournalEntry` |
| DB tables | `snake_case`, plural | `habits`, `journal_entries` |

---

## Import Ordering

Imports must follow this order (enforced by `eslint-plugin-import`):

1. React / React Native core
2. Expo packages
3. Third-party libraries
4. Internal monorepo packages (`@refynd/*`)
5. Relative imports (`./`, `../`)

Separate each group with a blank line. No barrel-file cycles between packages.

---

## React Native / Expo Conventions

- **Styling**: Use **NativeWind** (Tailwind classes) exclusively. Never use
  `StyleSheet.create()` or inline style objects.
- Screens live in `apps/mobile/src/screens/`. One file per screen, named
  `<ScreenName>Screen.tsx`.
- Shared components (used across screens) belong in `packages/ui/src/components/`.
- Navigation param types must be strictly typed. Define all route param types in
  `apps/mobile/src/navigation/types.ts`.
- `useCallback` and `useMemo` only when there is a measurable performance reason.
  Do not apply them preemptively.
- Every screen must be wrapped in an error boundary.

---

## State Management (Zustand)

- Stores live in `packages/core/src/stores/`. One store per domain.
- Domain stores: `habitStore`, `journalStore`, `moodStore`, `preferencesStore`.
- Persisted state uses the `zustand/middleware` `persist` middleware backed by MMKV.
- No component-level `useState` for data that belongs to a domain store.
- Store actions are defined inside the store's `create()` call, not externally.

---

## Data & Storage

- **WatermelonDB**: relational data — journal entries, habits, habit completions, mood logs.
  Schema and models live in `packages/db/src/`.
- **MMKV**: key-value preferences only (theme, notification time, onboarding state).
- **Privacy rule**: user data must never leave the device without an explicit,
  user-initiated export action. No analytics, no telemetry, no remote logging.
- Every DB schema change requires a migration file in `packages/db/src/migrations/`.
  Never modify an existing migration.

---

## Error Handling

- Use a `Result<T, E>` pattern for all data-layer operations. Do not throw errors
  from business logic:
  ```ts
  type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E }
  ```
- All `async` functions must have their rejections handled — no unhandled promise
  rejections.
- Surface errors to the UI via store state, not thrown exceptions.

---

## Testing

- **Test runner**: Jest via the Expo Jest preset (`jest-expo`).
- **Co-locate** test files alongside source: `habit-utils.test.ts` next to `habit-utils.ts`.
- **Coverage target**: ≥ 80% line coverage on `packages/core` and `packages/db`.
- No snapshot tests. Use explicit assertions.
- Mock MMKV (`__mocks__/@react-native-mmkv`) and WatermelonDB in all unit tests.
- Integration tests for DB operations go in `packages/db/src/__tests__/`.
