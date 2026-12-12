---
name: uiverse
description: Find, add and restyle uiverse components (motion-first UI, blocks, charts, maps and page templates) in a React, Vue, Svelte, Solid, Angular or Web Components project. Use when the user asks for a UI piece uiverse has, names uiverse, or wants motion-rich components without writing them from scratch.
---

# uiverse

uiverse is a library of components that behave the same in React, Vue, Svelte, Solid, Angular
and Web Components. Each one is a small framework file (the adapter) over a framework-free
controller in `@uiverse/core`, styled by one stylesheet, `@uiverse/theme`.

Site: https://uiverse.zernonia.workers.dev

## 1. Know the project

Before adding anything, find out:

- **The framework**: read `package.json` (react, vue, svelte, solid-js, @angular/core; none of
  these and plain HTML or Lit means Web Components).
- **Whether shadcn is set up**: a `components.json` at the root (React, Vue or Svelte).
- **Where components live**: uiverse files go in `components/uiverse/` unless the project has a
  clear place of its own.

## 2. Find the component

Pick the first of these that is available:

1. **The uiverse MCP server** (tools `search_components`, `get_component`, `get_setup`). If it is
   connected, use it: search by what the user wants ("pricing", "carousel", "map"), then get the
   component for the project's framework. It returns the files, packages and usage.
2. **The index**: fetch `https://uiverse.zernonia.workers.dev/llms.txt`. Every component is
   listed with a one-line description and a link to its page as Markdown
   (`/c/<slug>/index.md`), which has props, events, slots, keyboard map and usage.
3. **The JSON registry**: `https://uiverse.zernonia.workers.dev/r/index.json` lists every item;
   `/r/<framework>/<slug>.json` has its files (`react`, `vue`, `svelte`, `solid`, `angular`, `web`).

Choose by what the user described, not by name alone: read the description and the page's
props before deciding. Prefer one component that does the job over several stitched together.
Blocks (whole sections) and templates (whole pages) exist too: offer them when the user wants a
section or a page rather than a single control.

## 3. Add it

**With the shadcn CLI** (React, Vue, Svelte). Add the registry once to `components.json`:

```json
"registries": { "@uiverse": "https://uiverse.zernonia.workers.dev/r/{name}.json" }
```

(Vue: `/r/shadcn-vue/{name}.json`.) Then:

```sh
npx shadcn@latest add @uiverse/<slug>          # React
npx shadcn-vue@latest add @uiverse/<slug>      # Vue
npx shadcn-svelte@latest add https://uiverse.zernonia.workers.dev/r/shadcn-svelte/<slug>.json
```

The CLI writes the file, installs the packages and adds the theme import.

**By hand** (every framework, and Solid, Angular and Web Components always):

1. Install `@uiverse/core`, `@uiverse/theme` and `animejs` (plus the adapter package the item
   lists, if any; tile maps also need `maplibre-gl`).
2. Import the theme once, at the app's entry: `import '@uiverse/theme'`.
3. Write the item's files from the registry into `components/uiverse/`, exactly as given.
4. Use it with the props and events from its page.

Never rewrite a component's behaviour in the adapter or copy its logic into app code: the
behaviour belongs to `@uiverse/core`, and the adapter only mounts it.

## 4. Make it fit

Restyle with CSS, not by editing the component:

- **Tokens**: colours, radius and motion are CSS variables (`--ui-primary`, `--ui-radius`,
  `--uv-spring-bouncy`, …). Set them on `:root` or on any element to restyle a part of the page.
- **Parts**: every part has a `data-slot`, e.g. `[data-slot="pricing-slider-thumb"]`.
- **Light and dark**: the theme follows `color-scheme`. Force a scheme on part of a page with
  `data-uv-scheme="light"` or `"dark"`.
- The theme sits in a cascade layer, so the project's own CSS always wins without `!important`.

House style, when you extend or build around uiverse:

- Selected, pressed and current states are a tinted fill, `var(--uv-selected-bg)`, with no
  outline, coloured border or left bar.
- Flat colours, no gradients.
- Motion through the spring tokens, which drop to zero under `prefers-reduced-motion`.

Need keys, sizes, scroll, a spring, storage or dark mode around a component? Use uiverse's utilities instead of writing listeners: `useMagicKeys`, `useHotkey`, `useElementSize`, `useScroll`, `useSpring`, `useLocalStorage`, `useDark` and more from `@uiverse/react` / `vue` / `svelte` / `solid` (`injectX` from `@uiverse/angular`, `createX` from `@uiverse/core/utils`). List: https://uiverse.zernonia.workers.dev/utilities/

## 5. Check it

- It renders in both light and dark.
- It works with the keyboard as the page's keyboard map says, and keeps visible focus.
- Nothing logs to the console.

Tell the user which component you added, where the file is, and the one or two props they are
most likely to change.
