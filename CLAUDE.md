# uiverse — notes for agents

- Monorepo (pnpm). `packages/core` holds ALL behaviour; adapters in `packages/<framework>` only mount, update and unmount. Never put behaviour in an adapter.
- WebGL and Three.js scenes: the engine and the open scenes live in `packages/scenes` (MIT, specs in `registry/<slug>/`); Pro scenes in `packages/pro` + `registry/pro/` import the engine from `@uiverse/scenes`. Making a scene free = move its source and spec across. `apps/site/flags.mjs` (`PRO`) decides whether the site shows Pro.
- Gesture input and physics come from `@ui-sdk/core` (bindDrag, createVelocityTracker, projectDistance, rubberBand); every animation runs through anime.js (`spring` in `core/src/physics.ts` converts release velocity for anime springs).
- A change to core or an adapter must keep `pnpm test` green: it runs real-mouse browser tests in all six frameworks (`tests/e2e`, on Vitest). Prefer real mouse input in tests; scripted `.click()` hides pointer bugs.
- After a change, run `pnpm test:changed` (builds, then `vitest run --changed`: only the test files affected by uncommitted changes), or `pnpm test:since` (`vitest run --since-last-run`: test files whose code changed since they last ran, no Git needed). Run the full `pnpm test` before a release or when the change touches everything.
- A new test file declares the sources it exercises with a lazy `import.meta.glob([...])` (spec, controller, styles), so `--changed` can find it; see `vitest.config.mjs`.
- Angular builds with ng-packagr (partial compilation) and needs TypeScript 6.0 (pinned in `packages/angular` only).
- Solid adapter is written without JSX so it ships as plain JS.
- Block and template cards on the site are screenshots (`apps/site/public/shots`, light and dark). After a block, template or theme change: `pnpm build:site && pnpm shots` (only changed ones; `--all` for every one), then rebuild the site and commit the images.
- The anatomy drawings on component pages are SVGs drawn from the built site (`apps/site/public/anatomy`, plus `index.json`). After a change to a component's parts or layout: `pnpm build:site && pnpm anatomy` (only changed ones; `--all` for every one), then rebuild the site and commit the SVGs.
