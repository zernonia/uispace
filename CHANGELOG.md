# Changelog

Release notes for the uispace packages. The day-by-day log is on the site: https://uispace.dev/changelog/

## Unreleased

Smaller installs: the maps get their own package, and the agent docs ship once.

### Upgrading from 0.2

1. **Maps import from `@uispace/maps`.** The nine maps (choropleth, flow, globe, dot, tile, route, cluster, GeoJSON, heatmap) and the map blocks (analytics card, analytics map, choropleth report, community globe, delivery tracker, logistics network, quake watch, store locator, uptime monitor) moved out of `@uispace/core`. Install `@uispace/maps` and change `@uispace/core/<map>` to `@uispace/maps/<map>` (and `@uispace/core/blocks/<block>` to `@uispace/maps/blocks/<block>`), or re-add the component with your CLI. `maplibre-gl` is now an optional peer of `@uispace/maps`.
2. **The agent docs are in `@uispace/core` only.** `node_modules/@uispace/core/docs/` has `llms.txt`, `components.md` and `agents.md`, and `node_modules/@uispace/core/skills/` the skill. The framework packages keep a `docs/README.md` that points there.

### Highlights

- `@uispace/core` no longer depends on d3-geo or TopoJSON: an app without maps installs about 800 kB less.
- Each framework package is about 4 kB to download instead of 200 kB.

## 0.2.0 (16 December 2026)

Installs that work in every framework's own project, components agents can operate, and generated code that passes strict checks.

### Upgrading from 0.1

1. **Load the theme from your stylesheet.** Put `@import "@uispace/theme";` at the top of your global CSS file, where Tailwind's import is, instead of importing it from JavaScript.
2. **MapLibre 5 for the tile maps.** The tile, route, cluster, GeoJSON and heatmap maps need `maplibre-gl@5`; version 6 is not supported yet. The registry now pins it.
3. **Templates added by hand move.** A template copied from the registry JSON lands in `components/uispace/templates/<slug>/`, with its blocks beside it. Re-add it, then delete the old files.
4. **Vue templates: one content file.** The content file is now `<slug>-content.ts`, next to the blocks it fills. Re-add the template with shadcn-vue to get the new layout.
5. **Charts and maps are applications.** A focusable plot has `role="application"` with `aria-roledescription="chart"` (or `map`) instead of `role="img"`. Tests that query `getByRole("img")` for a chart should look for `application`.

### Highlights

- Registry items list the uispace components they import, so the shadcn CLIs install them too (87 items used to miss one).
- SvelteKit and Nuxt server rendering: the maps no longer crash on the server.
- Installs with npm, pnpm, yarn and bun: items list `@ui-sdk/core`, a peer dependency that yarn 1 does not install by itself.
- Generated code compiles under strict TypeScript, svelte-check and Angular with no unused imports and no warnings.
- An agent bridge for every framework (`@uispace/<framework>/agent`) with WebMCP tools.
- Arrow keys over a chart or map read the tooltip out to screen readers.
- Usage snippets on every page bring sample data, so they compile when pasted.
- A Compatibility page (https://uispace.dev/compatibility/), written by `pnpm test:install`.
