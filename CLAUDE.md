# uiverse — notes for agents

- Monorepo (pnpm). `packages/core` holds ALL behaviour; adapters in `packages/<framework>` only mount, update and unmount. Never put behaviour in an adapter.
- Gesture input and physics come from `@ui-sdk/core` (bindDrag, createVelocityTracker, projectDistance, rubberBand); every animation runs through anime.js (`spring` in `core/src/physics.ts` converts release velocity for anime springs).
- A change to core or an adapter must keep `pnpm test` green: it runs real-mouse browser tests in all six frameworks (`tests/e2e`). Prefer real mouse input in tests; scripted `.click()` hides pointer bugs.
- Angular builds with ng-packagr (partial compilation) and needs TypeScript 6.0 (pinned in `packages/angular` only).
- Solid adapter is written without JSX so it ships as plain JS.
