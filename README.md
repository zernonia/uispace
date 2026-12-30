<p align="center">
  <a href="https://uispace.dev">
    <img src="apps/site/public/og/home.jpg" alt="uispace: animated UI for every framework" width="720">
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@uispace/core"><img src="https://img.shields.io/npm/v/@uispace/core?label=%40uispace%2Fcore&color=0e7490" alt="npm version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0e7490" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://uispace.dev">Website</a> ·
  <a href="https://uispace.dev/installation/">Installation</a> ·
  <a href="https://uispace.dev/browse/ui/">Components</a> ·
  <a href="https://uispace.dev/changelog/">Changelog</a>
</p>

# uispace

**Animated UI for every framework.** 436 components, blocks, charts, maps and page templates for **React, Vue, Svelte, Solid, Angular and Web Components**. You copy them into your project and they are yours to change.

<p align="center">
  <a href="https://uispace.dev/c/swipe-deck/"><img src=".github/media/swipe-deck.gif" alt="A swipe deck: photo cards thrown to the side with a spring" width="49%"></a>
  <a href="https://uispace.dev/c/dock/"><img src=".github/media/dock.gif" alt="A dock whose icons grow as the pointer passes" width="49%"></a>
</p>

- **The same component in six frameworks.** Behaviour is written once in a framework-free core, so a swipe deck feels the same in Angular as it does in React.
- **You own the code.** A component is a small file in your project, not a dependency you wait on.
- **Motion is built in.** Springs, gestures and layout animation run on [anime.js](https://animejs.com) and stop under `prefers-reduced-motion`.
- **Accessible.** Every component is checked with axe (WCAG 2.2 AA) in light and dark and is tested with the keyboard.
- **Ready for AI agents.** There is an MCP server, an agent skill, `llms.txt`, and a bridge that lets an agent operate the components in your app.

## What's inside

| | Count | Examples |
| --- | --- | --- |
| [Primitives](https://uispace.dev/browse/primitive/) | 55 | dialog, combobox, calendar, drawer, command |
| [UI components](https://uispace.dev/browse/ui/) | 87 | data table, kanban, chat, file upload, code block |
| [Motion](https://uispace.dev/browse/animated/) | 29 | swipe deck, number ticker, dock, marquee, sortable list |
| [Charts](https://uispace.dev/browse/chart/) | 23 | area, bar, radar, gauge, funnel, heatmap |
| [Maps](https://uispace.dev/browse/map/) | 9 | choropleth, globe, route, cluster, heatmap |
| [Blocks](https://uispace.dev/browse/block/) | 150 | heroes, pricing, dashboards, settings, checkout |
| [Templates](https://uispace.dev/browse/template/) | 15 | SaaS landing, developer tool, analytics dashboard |
| Scenes ([Three.js](https://uispace.dev/browse/three/), [WebGL](https://uispace.dev/browse/webgl/)) | 20 | galaxy, aurora, silk, starfield, topography |

## Quick start

uispace is a [shadcn registry](https://ui.shadcn.com/docs/registry). The CLI writes the component into `components/uispace/`, installs its packages and adds `@import "@uispace/theme"` to your CSS. The theme styles uispace components only, so your own shadcn components stay as they are.

**React and Vue.** Add the registry to `components.json` once:

```jsonc
"registries": {
  "@uispace": "https://uispace.dev/r/{name}.json"               // React
  // "@uispace": "https://uispace.dev/r/shadcn-vue/{name}.json" // Vue
}
```

Then add anything by name:

```sh
npx shadcn@latest add @uispace/number-ticker       # React
npx shadcn-vue@latest add @uispace/number-ticker   # Vue
```

**Svelte.** Add by URL:

```sh
npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/number-ticker.json
```

**Ship only the CSS you use (recommended).** The theme covers every component; this plugin keeps the rules for yours. Put it in `.postcssrc.json` (in Nuxt, under `postcss.plugins` in `nuxt.config.ts`). Nothing else changes:

```json
{ "plugins": { "@uispace/theme/postcss": {} } }
```

**Solid, Angular and Web Components.** Copy the files from `https://uispace.dev/r/<framework>/<slug>.json` (`solid`, `angular` or `web`), or follow the steps on the component's page. The [installation guide](https://uispace.dev/installation/) covers every framework.

Then use it like any component of your own:

```tsx
import { NumberTicker } from '@/components/uispace/number-ticker'

export function Revenue() {
  return <NumberTicker value={48250} format={{ style: 'currency', currency: 'USD' }} />
}
```

## Make it yours

Styling comes from one stylesheet, `@uispace/theme`, and you restyle with CSS instead of editing components:

- **Tokens.** Colours, radius and motion are CSS variables (`--ui-primary`, `--ui-radius`, `--us-spring-bouncy`). Set them on `[data-us]`, the mark on every uispace component.
- **Parts.** Every part has a `data-slot`, such as `[data-slot="number-ticker-char"]`.
- **Light and dark.** The theme follows `color-scheme`; `data-us-scheme="dark"` forces a scheme on part of a page.
- **Beside another library.** The theme styles only uispace components, so MUI, Vuetify, shadcn/ui, Nuxt UI and others keep their look. Put `data-us` on `<html>` to dress the whole page, UI SDK primitives written by hand included.
- **Your CSS wins.** The theme sits in a cascade layer, so you never need `!important`.

See [Themes and modes](https://uispace.dev/themes/) and [Styling](https://uispace.dev/styling/).

## Built for AI agents

- **MCP server:** `claude mcp add --transport http uispace https://uispace.dev/mcp` gives an agent `search_components`, `get_component` and `get_setup`.
- **Agent skill:** [`skills/uispace`](skills/uispace/SKILL.md) teaches an agent to find, add and restyle components. Three more work on any app, uispace or not: [`uispace-polish`](https://uispace.dev/polish/) finds and fixes what feels unfinished, [`uispace-css`](https://uispace.dev/css-skill/) says why a style isn't applied, and [`uispace-port`](https://uispace.dev/port-skill/) moves a component to another framework and proves it behaves the same. This repo is also a Claude Code plugin.
- **Docs for models:** [`llms.txt`](https://uispace.dev/llms.txt), a Markdown twin of every page, and the docs for your installed version in `node_modules/@uispace/core/docs/`.
- **Agent bridge:** `createAgent` from `@uispace/<framework>/agent` lets an agent read and operate the components in your app, with WebMCP tools and confirmation for sensitive actions. See [Agents](https://uispace.dev/agents/).

Setup for each coding agent is on [Using with AI](https://uispace.dev/ai/).

## How it works

```
components (copied into your app)
        ↓
adapters: @uispace/react · vue · svelte · solid · angular · web   (mount, update, unmount)
        ↓
@uispace/core   controllers · motion · physics · gestures         (all behaviour)
        ↓
UI SDK (primitives, gesture input) · anime.js (motion)
```

Each component is one spec in `registry/<name>/<name>.spec.mjs`: its controller in `@uispace/core`, its props, events and slots, and a template. `pnpm generate` writes the file people copy for each of the six frameworks, so a fix in the core reaches all of them. The primitives are [UI SDK](https://github.com/vercel-labs/ui)'s, styled by the theme.

| Package | What it is |
| --- | --- |
| `@uispace/core` | Every component's controller, plus motion, physics, gestures and utilities |
| `@uispace/theme` | The stylesheet: tokens, motion, focus, light and dark |
| `@uispace/react` · `vue` · `svelte` · `solid` · `angular` · `web` | Thin adapters: motion and presence helpers, utilities such as `useSpring` and `useMagicKeys`, and the agent bridge |
| `@uispace/maps` | The maps and map blocks (d3-geo, with MapLibre as an optional peer) |
| `@uispace/sound` | Optional sound for the components: one call, no audio files |
| `@uispace/scenes` | The WebGL and Three.js engine and the open scenes |

The packages are ESM only and tree-shakable; sizes are on [Package sizes](https://uispace.dev/package-sizes/). The reasoning behind the design is on [Philosophy](https://uispace.dev/philosophy/).

## Contributing

Issues and pull requests are welcome. You need [pnpm](https://pnpm.io) and Chrome (set `CHROME_PATH` if it is not at `/usr/bin/google-chrome`).

```sh
pnpm install
pnpm build          # all packages
pnpm dev            # playground, in all six frameworks
pnpm generate       # specs → component files for each framework
pnpm test:changed   # browser tests affected by your uncommitted changes
pnpm test           # the full suite: real-mouse browser tests in all six frameworks
pnpm build:site     # the docs site, in apps/site/dist
```

Two rules matter most:

- **Behaviour goes in `packages/core`.** Adapters only mount, update and unmount.
- **Edit the spec, not the generated file.** Change `registry/<name>/<name>.spec.mjs`, then run `pnpm generate`.

| Folder | Contents |
| --- | --- |
| `packages/` | The published packages |
| `registry/` | Component specs, docs content and the generated component files |
| `apps/playground` | Every component running in all six frameworks; the tests drive it |
| `apps/site` | [uispace.dev](https://uispace.dev) |
| `tests/e2e` | Browser tests (Vitest) |
| `skills/` | The agent skills |

[CLAUDE.md](CLAUDE.md) holds the detailed conventions (for people as much as for agents), and [RELEASING.md](RELEASING.md) explains how packages are published.

## License

[MIT](LICENSE) © zernonia. `packages/pro` and `registry/pro` are not open source.

Credits:

- The primitives and their examples in `apps/playground/src/components` come from [UI SDK](https://github.com/vercel-labs/ui) (MIT).
- The Loader styles and the other components marked "Ported from Amicro" are ported from [Amicro](https://github.com/Subhan-code/Amicro--Micro-transitions-) by Syed Subhan Uddin (MIT, © 2026).
- The anatomy drawings use the Anatomy kit geometry (MIT), vendored in `tools/anatomy/kit`.
