# AGENTS.md

Same notes as CLAUDE.md; the testing part, for any agent:

- After a change, run `pnpm test:changed`: it builds, then runs `vitest run --changed`, only the test files affected by uncommitted changes. `pnpm test:since` runs `vitest run --since-last-run`: test files whose code changed since they last ran (no Git needed).
- Run the full `pnpm test` before a release, or when the change touches every component (tokens, the generators, the adapters).
- Tests are real-mouse browser tests in all six frameworks (`tests/e2e/*.test.mjs`). A new test file lists the sources it exercises with a lazy `import.meta.glob([...])` so `--changed` can find it.
- `packages/core` holds all behaviour; adapters only mount, update and unmount. See CLAUDE.md for the rest.
- Block and template cards on the site are screenshots (`apps/site/public/shots`, light and dark). After a block, template or theme change: `pnpm build:site && pnpm shots` (only changed ones; `--all` for every one), then rebuild the site and commit the images.
