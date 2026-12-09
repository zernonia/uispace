// Real-mouse browser tests (tests/e2e) against the built playground, in all six frameworks.
//
//   pnpm test          builds, then runs everything
//   pnpm test:changed  builds, then only the test files affected by uncommitted changes
//   pnpm test:since    builds, then only the test files whose code changed since they last ran
//
// A test file is "affected" when it, or a file it imports, changed. Each test file lists the
// sources it exercises with a lazy `import.meta.glob([...])` (never loaded, only traced), so a
// change to a component's spec, controller or styles reaches the tests for it. Changes that
// touch every component run everything (forceRerunTriggers).
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/e2e/*.test.mjs'],
    testTimeout: 10 * 60_000,
    hookTimeout: 2 * 60_000,
    // Each file drives its own headless Chrome; a few at a time keeps the timing honest.
    maxWorkers: 3,
    forceRerunTriggers: [
      '**/package.json',
      '**/vitest.config.*',
      '**/tsdown.config.*',
      '**/packages/core/src/index.ts',
      '**/packages/theme/src/{index,tokens,motion,helpers,focus,surfaces}.css',
      '**/registry/spec.mjs',
      '**/scripts/generate*.mjs',
      '**/scripts/extract-examples.mjs',
      '**/apps/playground/*.html',
      '**/apps/playground/vite.config.*',
      '**/apps/playground/src/animated/items.ts',
      '**/apps/playground/src/components/demos.css',
      '**/apps/playground/src/**/main.ts',
      // The motion and gesture demos, in every framework, and the adapters (one index each).
      '**/apps/playground/src/{motion,gestures}/**',
      '**/packages/{react,vue,svelte,solid,angular,web}/src/**',
    ],
  },
})
