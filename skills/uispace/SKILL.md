---
name: uispace
description: Find, add and restyle uispace components (motion-first UI, blocks, charts, maps and page templates) in a React, Vue, Svelte, Solid, Angular or Web Components project, and make the result operable by AI agents. Use when the user asks for a UI piece uispace has, names uispace, wants motion-rich components without writing them from scratch, or wants an interface an agent can use (agent-ready, WebMCP).
---

# uispace

uispace is a library of components that behave the same in React, Vue, Svelte, Solid, Angular
and Web Components. Each one is a small framework file (the adapter) over a framework-free
controller in `@uispace/core`, styled by one stylesheet, `@uispace/theme`.

Site: https://uispace.dev

## 1. Know the project

Before adding anything, find out:

- **The framework**: read `package.json` (react, vue, svelte, solid-js, @angular/core; none of
  these and plain HTML or Lit means Web Components).
- **Whether shadcn is set up**: a `components.json` at the root (React, Vue or Svelte).
- **Where components live**: uispace files go in `components/uispace/` unless the project has a
  clear place of its own.

## 2. Find the component

Pick the first of these that is available:

1. **The uispace MCP server** (tools `search_components`, `get_component`, `get_setup`). If it is
   connected, use it: search by what the user wants ("pricing", "carousel", "map"), then get the
   component for the project's framework. It returns the files, packages and usage.
2. **The installed docs**: `node_modules/@uispace/core/docs/` has the docs for the
   installed version (every `@uispace/*` package depends on core) (`llms.txt` is the index, `components.md` every component). Else
   fetch `https://uispace.dev/llms.txt`. Every component is
   listed with a one-line description and a link to its page as Markdown
   (`/c/<slug>/index.md`), which has props, events, slots, keyboard map and usage.
3. **The JSON registry**: `https://uispace.dev/r/index.json` lists every item;
   `/r/<framework>/<slug>.json` has its files (`react`, `vue`, `svelte`, `solid`, `angular`, `web`).

Choose by what the user described, not by name alone: read the description and the page's
props before deciding. Prefer one component that does the job over several stitched together.
Blocks (whole sections) and templates (whole pages) exist too: offer them when the user wants a
section or a page rather than a single control.

## 3. Add it

**With the shadcn CLI** (React, Vue, Svelte). Add the registry once to `components.json`:

```json
"registries": { "@uispace": "https://uispace.dev/r/{name}.json" }
```

(Vue: `/r/shadcn-vue/{name}.json`.) Then:

```sh
npx shadcn@latest add @uispace/<slug>          # React
npx shadcn-vue@latest add @uispace/<slug>      # Vue
npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/<slug>.json
```

The CLI writes the file, installs the packages and adds the theme import.

**By hand** (every framework, and Solid, Angular and Web Components always):

1. Install the item's `dependencies` exactly as listed (usually `@uispace/core`, `@uispace/theme`
   and `animejs`; a primitive's UI SDK package; `@uispace/web` for Web Components; tile maps
   pin `maplibre-gl@5`).
2. Load the theme once, from the global stylesheet: `@import "@uispace/theme";` (a CSS import in
   a `.ts` entry file fails TypeScript 6 without a declaration). It styles only uispace
   components, so it is safe beside shadcn/ui, Nuxt UI, MUI and other libraries. If uispace is the
   only library on the page, or you write UI SDK primitives by hand, put `data-us` on `<html>`.
   Recommended, once per project: add `"@uispace/theme/postcss": {}` to the PostCSS plugins
   (`.postcssrc.json`; in Nuxt `postcss.plugins` in nuxt.config.ts), so the build keeps only the
   CSS of the components in the project. Leave the import as it is. If a component then has no
   styles, list its folder in `content` or its slug in `safelist`.
3. Write the item's files at their `path`, exactly as given, then do the same for every slug in
   its `uses` (and a template's `blocks`): those are the uispace components its files import.
4. Use it with the props and events from its page.

Never rewrite a component's behaviour in the adapter or copy its logic into app code: the
behaviour belongs to `@uispace/core`, and the adapter only mounts it.

## 4. Make it fit

Restyle with CSS, not by editing the component:

- **Tokens**: colours, radius and motion are CSS variables (`--ui-primary`, `--ui-radius`,
  `--us-spring-bouncy`, …). Set them on `[data-us]`, the mark on
  every uispace component. To restyle a part of the page, set them on an element around it that
  has `data-us`.
- **A class**: every component takes `className` (React) or `class` (the rest) and puts it on its
  root. No `cn()` or `tailwind-merge`: the component carries no classes of its own to merge with.
- **Parts**: every part has a `data-slot`, e.g. `[data-slot="pricing-slider-thumb"]`; a part that is
  a UI SDK primitive (popover, radio group, tabs, tree, menu) is named by `data-part`.
- **Motion**: don't invent spring values. Use the three springs (snappy, bouncy, gentle), then tune
  the feel with `--us-motion-scale` (how long everything takes, 1 as designed) and
  `--us-motion-bounce` (0 to 0.95, how far the JavaScript springs overshoot), on `:root` or on one
  component. Transitions and entry animations are theme CSS: `transition` / `animation` on a part
  (`none` to turn one off). Which spring when: [references/restyle.md](references/restyle.md).
- **Light and dark**: the theme follows `color-scheme`. Force a scheme on part of a page with
  `data-us-scheme="light"` or `"dark"`.
- The theme sits in a cascade layer, so the project's own CSS always wins without `!important`.

House style, when you extend or build around uispace:

- Selected, pressed and current states are a tinted fill, `var(--us-selected-bg)`, with no
  outline, coloured border or left bar.
- Flat colours, no gradients.
- Motion through the spring tokens, which drop to zero under `prefers-reduced-motion`.

More tokens, the state attributes and the house style: [references/restyle.md](references/restyle.md).

Need keys, sizes, scroll, a spring, storage or dark mode around a component? Use uispace's utilities instead of writing listeners: `useMagicKeys`, `useHotkey`, `useElementSize`, `useScroll`, `useSpring`, `useLocalStorage`, `useDark` and more from `@uispace/react` / `vue` / `svelte` / `solid` (`injectX` from `@uispace/angular`, `createX` from `@uispace/core/utils`). List: https://uispace.dev/utilities/

Asked for interface sounds? Install `@uispace/sound` and call `createSound({ pack: 'felt', muted: true })` once in the browser: every uispace component is heard, nothing else is, and no component changes. Packs: `felt`, `kalimba`, `soft`. Give people a switch that calls `setMuted(false)`; never turn sound on by default. `data-sound="off"` silences an element. Details: https://uispace.dev/sound/

## 5. Make it agent-ready (when asked, or when the app has an assistant)

uispace components can be read and operated by an AI agent through one bridge, `createAgent`
from `@uispace/<framework>/agent`, which also covers UI SDK's primitives and registers with
WebMCP. Name every component and control, mark what needs a person with
`data-agent-confirm`, and prove it with a test. The checklist, the imports and the test:
[references/agent-ready.md](references/agent-ready.md).

## 6. Check it

- It renders in both light and dark.
- It works with the keyboard as the page's keyboard map says, and keeps visible focus.
- Nothing logs to the console.

Tell the user which component you added, where the file is, and the one or two props they are
most likely to change.
