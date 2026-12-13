# uispace

**Every component, every framework.** Primitives, UI components, blocks, charts and page templates, ready for **React, Vue, Svelte, Solid, Angular and plain Web Components**, with motion built in.
Every behaviour is written once in a framework-free core; each framework gets a thin adapter.

```
components (copied into your app)
        ↓
adapters: @uispace/react · vue · svelte · solid · angular · web   (mount, update, unmount)
        ↓
@uispace/core   motion · layout group · physics · gestures        (all behaviour)
        ↓
UI SDK (reads gestures) · anime.js (runs motion)
```

## Install with the shadcn CLI

uispace is a [shadcn registry](https://ui.shadcn.com/docs/registry). One command adds a component, block or whole page template to `components/uispace/`, installs its packages and adds `@import "@uispace/theme"` to your CSS.

**React** (`shadcn`) and **Vue** (`shadcn-vue`): add uispace to `components.json` once, then add by name.

```jsonc
// components.json
"registries": {
  "@uispace": "https://uispace.dev/r/{name}.json"            // React
  // "@uispace": "https://uispace.dev/r/shadcn-vue/{name}.json"  // Vue
}
```

```bash
npx shadcn@latest add @uispace/number-ticker @uispace/pricing-toggle
npx shadcn-vue@latest add @uispace/number-ticker
```

**Svelte** (`shadcn-svelte`, which doesn't read `@namespace` names yet): add by URL.

```bash
npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/number-ticker.json
```

The registries are built with the site (`apps/site/shadcn.mjs`): `/r/registry.json`, `/r/shadcn-vue/registry.json` and `/r/shadcn-svelte/registry.json` list every item. Solid, Angular and Web Components install by hand (below) until uispace's own CLI.

### Publishing the packages

Nine packages go to npm under `@uispace` (core, theme, scenes, web and the five framework packages; Pro stays private). Releases are published from GitHub with npm trusted publishing, so no npm token exists anywhere: `pnpm release <version | patch | minor | major>` bumps every package, tags `v<version>` and pushes, and `.github/workflows/release.yml` publishes. `pnpm release:check` packs and checks everything without publishing. First-time setup and details: [RELEASING.md](RELEASING.md).

## Packages

| Package | What it exports |
| --- | --- |
| `@uispace/core` | `createMotion`, `createLayoutGroup`, `spring`, `bindSwipeDeck`, `bindSheet`, `bindDragDismiss` (subpaths: `/motion`, `/layout`, `/physics`, `/gestures`) |
| `@uispace/react` | `Motion`, `Presence` |
| `@uispace/vue` | `Motion`, `Presence` |
| `@uispace/svelte` | `motion` attachment, `motionExit` transition |
| `@uispace/solid` | `Motion`, `Presence`, `motion` (Solid 2) |
| `@uispace/angular` | `MotionDirective` (`[uiMotion]`, exits via `animate.leave`) |
| `@uispace/web` | `<ui-motion>` (`defineUiMotion()`) |
| `@uispace/theme` | One stylesheet (soft & tactile, spring motion) that styles UI SDK's 55 components identically in all six frameworks: `import "@uispace/theme"` |

## Components: write once, generate six

Each uispace component is one spec, `registry/<name>/<name>.spec.mjs`: its core controller
(behaviour lives in `@uispace/core`), props, events, slots and a template made of `el`,
`text`, `each`, `when` and `slot` (see `registry/spec.mjs`). `pnpm generate` writes the file
users copy for each framework:

| Framework | Output | Slots become | Events become |
| --- | --- | --- | --- |
| React | `swipe-deck.tsx` | `renderCard` props | `onSwipe` |
| Vue | `swipe-deck.vue` | scoped slots | `@swipe` |
| Svelte 5 | `swipe-deck.svelte` | snippets | `onswipe` |
| Solid 2 | `swipe-deck.tsx` | `renderCard` props | `onSwipe` |
| Angular | `swipe-deck.ts` (`<us-swipe-deck>`) | `<ng-template #card let-item>` | `(swipe)` |
| Web Components | `swipe-deck.ts` (`<us-swipe-deck>`) | `renderCard` property | `swipe` CustomEvent |

So far (29 open): swipe deck, sheet, lightbox, number ticker, dock, toaster, magnetic, tilt card, text reveal, marquee, pill tabs, spotlight, coverflow, confetti, progress ring, typewriter, scramble text, ripple, theme toggle, avatar stack, shine border, steps, todo check, compare slider, expanding search, sortable list, hover preview, flip clock, radial menu. Slots without an argument are plain content: `children`/`<slot>`/`<ng-content>`, or child elements with `slot="name"` for Web Components. A spec's `demo` section generates its gallery example in all six frameworks (`scripts/generate-demos.mjs`); its optional `scene` puts static markup around the component (a settings field, an app bar, a dashboard card) so the example shows it in use. Gallery cards scale each example to fit, so nothing is cropped. Primitives use a fuller UI SDK example where one exists (`PREFER` in `scripts/extract-examples.mjs`).

## UI components

Everyday components, built the same way (spec + core controller + theme), working toward
the full shadcn catalogue: **alert**, **badge**, **breadcrumb** (folds long trails),
**button group**, **card**, **kbd** (keys press when the shortcut is typed), **skeleton**,
**spinner**, **empty**, **item**, **aspect ratio**, **native select**, **relative time**
(updates only when the wording changes), **clipboard**, **status**, **announcement**,
**data table** (sortable, rows glide into place), **QR code**, **context menu** (right-click,
long-press or Shift+F10, full keyboard), **prose**, **input group**, **toggle group** (sliding pill),
**file tree**, **kanban** (drag between columns, keyboard lift), **tour** (spotlight steps),
**table of contents** (scroll-spy marker), **timer**, **code block**, **terminal** (typed replay),
**signature pad**, **image zoom** (lens), **mini calendar**, **credit card** (3D tilt and flip),
**chat**, **limelight nav**, **animated tooltip**, **pin list** (items glide between groups),
**editable**, **angle slider**, **data list**, **device frame**, **audio player**, **bar / line /
donut charts** (draw in on first view), **animated beam**, **sidebar**, and the AI set:
**prompt input** (model picker, send/stop), **reasoning** (streams then folds) and **sources**.
A fourth set covers app chrome and tools: **notification list** and **bell**, **comment thread**,
**reaction bar**, **rating summary**, **stat card**, **usage meter**, **file upload**, **password
strength**, **shortcut list**, **agenda**, **weather card**, **video player**, **diff viewer**,
**JSON viewer**, **log viewer**, **API key** (scrambles into a new key), **colour palette**,
**onboarding checklist**, **invite form**, **member list** (undo on remove), **order summary**,
**product card**, **settings list**, **uptime bars**, **commit list**, **deploy pipeline**, **event
ticket** (tear the stub), **live cursors** and **browser tabs**. Small prop-driven controllers use
`define` (`@uispace/core/define`): a setter per prop, a view of props plus local state, and `on<Event>`
callbacks.
Presentational ones share `createView` (`@uispace/core/view`): props as state, a setter each,
and empty parts collapsed.

## Blocks

Page sections (`@uispace/core/blocks/<name>`, spec field `block: '<Category>'`), 72 in all:
announcement bar and cookie notice; navbar; heroes (centered, split, terminal, rotating word,
and **product**: a window of your app drawn in markup that rises and un-tilts as it scrolls in);
logos (cycle and marquee); features (grid, bento, tabs, steps, alternating rows, a **showcase**
whose app screens slide in per feature, and a **product bento** of live interface fragments); stats (counters
and cards with sparklines); testimonials (marquee, carousel, review wall); pricing (toggle,
compare, usage slider); FAQ (split and search); team; blog; changelog timeline; integrations;
contact; CTA (email, banner, countdown); login and sign-up steps; 404; footer; and a dashboard
set built from the charts (KPI row, revenue panel, traffic panel). The fourth set adds heroes for a
waitlist, a phone app and search; features told on scroll, compared and listed; a case study, review
summary, single-plan pricing and a download CTA; a featured blog, events, careers, podcast episodes
and a resource library; orders and live activity dashboards; profile, billing and notification
settings; a two-pane inbox, flipping team cards and a three-step welcome; product page, shop grid
and checkout; a newsletter footer, a mega-menu navbar, split contact and a status page. Each block is a container-query
root, so it lays itself out by its own width; the site previews them at desktop, tablet and
mobile widths and filters them by category.

## Charts

Fourteen charts, each with the same behaviour from `@uispace/core/chart-kit`: values tween,
so charts grow from the baseline on first view and new data morphs into place; legend entries
hide and show series; the pointer and the arrow keys move one active point with a tooltip;
and every plot is a focusable `role="img"` labelled with its values. Bar, line, donut, area
(stacked or overlapping), column (grouped or stacked), radar, radial bar, gauge, pie,
scatter, activity heatmap, funnel, bar list and sparkline. Colours come from
`--us-chart-1` … `--us-chart-6`, which keep 3:1 contrast in both schemes.

## Templates

Whole pages, each art-directed as a fictional product with its own accent, scheme, radius, type
and specific copy (`registry/templates.mjs`): Tally (SaaS landing), Kiln (developer tool),
Halo 2.0 (product launch), Fieldnote (company), Sidequest (blog and changelog), Tally's account
pages, and Northstar (analytics dashboard, an app layout with a sidebar). A template lists its
`brand` and its `sections` as `[block, props]`, with its data in `registry/template-content/`.
`pnpm generate` writes the page people copy (`registry/generated-templates/`: one page file that
sets the brand on its `<main>`, plus `content.ts`) and the live demo, which is the same page.

Forty more sit on live WebGL and Three.js scenes. Eight of them use only open scenes and are free:
Lumen, Ledgerline, Relay, Form & Field, Pebble, Swell, Lantern Row and Inkwell. The rest are Pro.
The first twenty: They are Lumen (AI research
agent, galaxy and nebula), Wavelength (music app, sound sphere), Orbital (space travel, black
hole and starfield), Ledgerline (fintech, silk and flow lines), Pixel Forge (game studio,
synthwave terrain), Still (meditation, breathing sphere and aurora), Kumo (travel in Japan,
torii at dusk and sakura) and Stride (shop, glass cubes). The rest are Monograph (agency, ink
smoke and kaleidoscope), Bastion (security, code rain and hex grid), Tidewater (ocean charity,
ocean and jellyfish), ShaderConf (conference, neon rings and light ribbons), Ember & Bean
(coffee roaster, god rays and caustics), Form & Field (architecture, topography), Nimbus
(weather app, rain on glass and birds), Relay (API platform, flow lines and constellation),
Afterlight (photographer, horizon sun and paper boat), Pulse (fitness app, plasma and ripples),
Skyline (city rentals, isometric city) and Pebble (kids learning, bubbles and voxels).

A second twenty go further:
- Swell (surf school, wave lines and dunes), Ferro (speakers, ferrofluid and metaballs) and Hearth
  (candles, flames and lanterns).
- Lantern Row (night market, lanterns and fireflies), Keystroke (keyboards, keycaps and neon grid)
  and Groove (record shop, dither gradient and a spinning record).
- Meridian Freight (logistics, globe and dot field), Helixa (biotech, DNA helix and Voronoi cells)
  and Fractal School (creative coding, Julia fractal and Truchet tiles).
- Lava Lounge (cocktail bar, lava lamps and a neon sign), Beacon House (hotel, lighthouse and wave
  lines) and Warpline (VPN, warp tunnel and neon grid).
- Inkwell (print magazine, halftone), Prismatic (design tool, iridescent knot and gradient mesh)
  and Orrery (planetarium, orrery and ringed planet).
- Stormfront (storm tours, tornado), Whitepeak (ski resort, snow globe) and Facet (game engine,
  low-poly planet and voxel text).
- Volta (EV charging, plasma ball and liquid chrome) and Fold (origami, crane and morphing
  particles).

On a scene, the split hero's interface cards step aside so the scene is the picture, and the CTA
banner turns to glass in the page's colours. On a plain section the banner takes the brand's
colour.
A section opts in with a third element, `[block, props, { backdrop: 'ocean', scene: { speed: '0.6' } }]`.
The scene fills the section behind the block, takes the page's accent and background, and
still answers the pointer wherever the block has nothing to press.

## Motion, focus and accessibility

- `packages/theme/src/motion.css` gives every part an expected motion: press springs,
  chevrons that turn, panels that slide by activation direction, tabs and toggle-group
  indicators that glide, drawers and toasts that enter from their edge. All of it stops under
  `prefers-reduced-motion`.
- `focus.css` is one focus system: a 2px ring that snaps in for controls, an inset ring for
  rows, and a border plus soft halo for fields (destructive colour when invalid). Restyle it
  with `--us-focus`.
- Every component passes axe (WCAG 2.2 AA) in light and dark: borders and tracks
  (`--ui-input`, `--us-track`) keep 3:1 against the surface, text keeps 4.5:1, and animated
  text has a plain reading for screen readers.

## Scenes (WebGL and Three.js)

`packages/scenes` (`@uispace/scenes`, MIT) holds the engine every scene shares (`gl.ts`, `three/*`)
and twenty open scenes, specced in `registry/<slug>/` like any open component:
- WebGL: **aurora**, **starfield**, **dot field**, **wave lines** and **halftone**.
- Three.js: **galaxy**, **nebula**, **flow lines**, **silk**, **constellation**, **topography**,
  **gradient mesh**, **bubbles**, **voxel wave**, **sand dunes**, **neon grid**, **fireflies**,
  **lanterns**, **sakura** and **ripple rings**.

Install `@uispace/scenes three` and load `@uispace/scenes/styles.css`.

## Pro (WebGL)

`packages/pro` (`@uispace/pro`, not open source) and `registry/pro/` hold the other seventy scenes,
built on `@uispace/scenes`. Of the components below, those named above are open; the rest are Pro: **aurora** (background of drifting colour curtains), **particle text** (a word
in particles that scatter from the pointer and re-form into the next word), **globe**
(dot globe you can spin), **metaballs** (liquid blobs that follow the pointer),
**dot field** (dots that swell near the pointer; clicks send ripples), **wave lines**,
**orb**, **halftone**, **cursor trail** and **starfield** (hold to warp).

Eighty more are Three.js scenes (`src/three/effect.ts` owns the renderer, camera,
theme palette, eased pointer / hover / press and disposal; each component describes only
its scene and GLSL): **glass blob**, **iridescent knot**, **particle morph** (click for the
next shape), **synth terrain**, **silk**, **warp tunnel**, **crystal**, **galaxy**,
**breathing sphere**, **neon grid**, **hologram card**, **gradient mesh**, **caustics**,
**voronoi**, **plasma**, **ink smoke**, **liquid chrome**, **kaleidoscope**, **ripple rings**
and **DNA helix**, then **black hole**, **code rain**, **topography**, **fireflies**,
**light ribbons**, **low-poly planet**, **god rays**, **dither gradient**, **Julia fractal**,
**bar field**, **nebula**, **truchet**, **flow lines**, **rain glass**, **flames**,
**hex grid**, **bubbles** (click to pop), **ocean**, **plasma ball** and **ferrofluid**, and a set of
fuller scenes: **horizon sun**, **sand dunes**, **point wave**, **glass cubes**, **cloth flag**,
**gel button**, **ringed planet**, **jelly cube**, **tornado**, **snow globe** (click to shake),
**constellation**, **shatter sphere** (click to break), **sound sphere**, **bird flock**,
**lanterns**, **isometric city**, **neon rings**, **sakura**, **voxel wave** and **jellyfish**; and
composed scenes built from geometry and the shared `three/shade` material: **torii at dusk**, **lighthouse**,
**desk lamp** (watches the pointer), **paper boat**, **retro TV**, **vinyl player**, **puzzle cube**,
**hourglass** (click to flip), **origami crane**, **voxel text** and **neon sign** (both take `text`),
**arcade button**, **keycaps**, **card fan**, **coin flip**, **dice roll**, **orrery**, **lava lamp**,
**gear train** and **pendulum wave**. All take `colors` (up to three, default the theme's primary and two
partners) and `speed`.

Every scene, open or Pro, shares one runtime (`@uispace/scenes/gl`): DPR sizing, frames only while on screen,
a still frame under reduced motion, and ONE WebGL context for the whole page: browsers keep
only about 16, so each component renders into a shared off-screen buffer and copies the
frame onto its own canvas. Any number of scenes can share a page. Pro ones generate into
`registry/pro/generated/`.
`packages/pro` and `registry/pro/` move to the private Pro repo before this repo goes public;
`packages/scenes` stays here.

## Site

`apps/site` is the public site, laid out like a component library's docs: a sidebar with
search (⌘K) and every component by category, a browse page with live previews, and a page
per component with a framework switcher (React, Vue, Svelte, Solid, Angular, Web), live
preview, the usage and source code (Pro source stays private), and its props, events and
slots. The catalogue is read from the registry specs at build time (`apps/site/catalog.mjs`)
and every route is pre-rendered to its own HTML file, with a sitemap, for search engines.

Each component page has the full docs set: installation (pnpm, npm, yarn, bun), anatomy,
usage per framework, accessibility with a keyboard table, extra demos, FAQ, an API reference
(props, events, slots, data attributes, CSS variables), pairings, related components and an
outline that follows the scroll. Written content lives in `registry/docs/*.mjs`; anatomy,
data attributes, CSS variables, usage and install steps are derived from the specs and the
theme (`apps/site/docs.mjs`), so they cannot drift from the code. A docs entry's `demos`
become extra example files (`<slug>--<demo>`) through `pnpm generate`. Every page is also
published as Markdown (`/c/<slug>/index.md`, Copy Markdown) and listed in `/llms.txt`.

**Edit props.** Every open component without slots has an Edit props panel: a control for each
prop (lists and objects get row editors you can add to, duplicate and remove, with a raw JSON
switch), the component mounted live in the chosen framework, an event log, and code that matches
what you see. **Customize theme** in the sidebar sets the accent, its strength, the radius and the
font for every preview on the site, remembers them, and copies the CSS. Add
`data-us-scheme="dark"` (or `"light"`) to any element to force a scheme inside it.

**AI.** Every page has Copy for AI (a prompt with the file, install and usage for your
framework). The build writes a registry to `/r/` (`/r/index.json`, `/r/<framework>/<slug>.json`,
and shadcn-compatible `/r/<slug>.json` for React), and `apps/site/worker.ts` serves a remote
MCP server at `/mcp` with `search_components`, `get_component` and `get_setup`
(`claude mcp add --transport http uispace https://uispace.dev/mcp`). The
`/ai/` page shows setup for each agent.

It deploys to Cloudflare Workers (`apps/site/wrangler.jsonc`): static assets, plus the small
Worker for `/mcp`:

```sh
pnpm build:site    # packages, then apps/site/dist
pnpm deploy:site   # wrangler deploy (builds first; run `npx wrangler login` once)
```

`wrangler deploy` runs the build itself (`build` in `wrangler.jsonc`), so on Cloudflare's Git
integration set the root directory to `/`, leave the build command empty, and use
`pnpm deploy:site` as the deploy command.

## Develop

```sh
pnpm install
pnpm build              # all packages
pnpm typecheck
pnpm dev                # playground: motion (index.html), gestures (gestures.html), components (components.html?fw=react|vue|svelte|solid|angular|web)
pnpm generate           # registry/*/*.spec.mjs → registry/generated/<framework>/, then strict-typecheck the output
pnpm examples           # refresh the 55 component examples × 6 frameworks from UI SDK's docs
pnpm test               # build + playground + real-mouse browser tests in all six frameworks (Vitest)
pnpm test:changed       # same, but only the test files affected by uncommitted changes (vitest --changed)
pnpm test:since         # only the test files whose code changed since they last ran (vitest --since-last-run)
pnpm shots              # card images for changed blocks and templates (needs pnpm build:site first)
```

Browser tests use headless Chrome; set `CHROME_PATH` if it is not at `/usr/bin/google-chrome`.
Each test file names the sources it exercises with a lazy `import.meta.glob([...])`, so Vitest's
module graph knows which tests a change reaches: editing a chart's controller runs the chart tests
(and the gallery smoke test), not the whole suite. Changes every component depends on (tokens,
generators, adapters, demo data) run everything; see `vitest.config.mjs`.

## License

MIT for everything in this repository.

Component examples in `apps/playground/src/components` come from [UI SDK](https://github.com/vercel-labs/ui)'s docs (MIT).

The Loader styles and the other components marked "Ported from Amicro" are ported from
[Amicro](https://github.com/Subhan-code/Amicro--Micro-transitions-) by Syed Subhan Uddin (MIT, © 2026).
