# Changelog

Release notes for the uispace packages. The day-by-day log is on the site: https://uispace.dev/changelog/

## 0.8.1 (1 January 2027)

A person's yes to an agent counts only for what they were shown.

### Upgrading from 0.8.0

1. **Update core.** That is the whole fix, for copies you added earlier too.
2. If you copied in agent run, clip timeline or event calendar, add them again. They now name the parts that move by themselves. An older copy is safe, but an agent can be told to ask again while a run or a clip is playing.

### Highlights

- Fixed: when a person approves an agent's step, it runs only if the component is still what they were shown. If it changed while they decided (someone else was added, another row was chosen), or the button is gone, the step stops and says so, and the agent asks again. Thanks to @joinwell52-AI for the question that led here ([#2](https://github.com/zernonia/uispace/issues/2)).
- New: `live` in a component's `agent` names state that moves by itself, such as a playhead, so it doesn't count as a change.
- Docs: how to compare a record's revision in `allow`, for what only your app knows: [While a person decides](https://uispace.dev/agents/).

## 0.8.0 (31 December 2026)

Agents ask before they press, uploads and keys are real, undo leaves other people's rows alone, and two new skills for your agent.

### Upgrading from 0.7.1

1. **Update core, theme and maps together**, then add these again if you copied them in: file upload, file manager, API key, developer settings, security settings, sign contract, ticket checkout and member list.
2. **File upload and file manager** send nothing until you pass `send` (`postFile('/upload')` from `@uispace/core/media-upload`, or your own). They used to act as if they had. Without `send`, files are listed as added and the new `add` event hands you each one.
3. **API key and developer settings** no longer make a key in the browser. On `rotate`, get one from your server and pass it as `value` (`apiKey` in the block). The event now holds the key being replaced, as `previous`.
4. **Security settings** need `secret`, the authenticator secret your server made for the account; without it there is no QR code. If you shipped the block, the code it drew was the same for everyone: have those people set up their authenticator again. `save` now holds the new `password`.

### Highlights

- Fixed: an agent that presses a button for something a person approves (pay, refund, send, delete, sign) is asked, as it was when it called the action by name. Copies you added earlier are covered once core is updated, except the pay button of ticket checkout.
- Fixed: passwords, one-time codes, card details and API keys are never in what an agent reads, even while shown.
- Fixed: two agent calls at once no longer share, or lose, each other's `allow`.
- Fixed: undo in the data grid puts back only the cells it changed, so rows that arrived since stay. New rows are sorted by the column you chose.
- Fixed: copy buttons say "Copied" only when it was, and copy on pages without the Clipboard API.
- Fixed: the password strength event follows `minLength`, and carries the password as `value`.
- Sign contract hands over the signature as a picture.
- The MCP server can search maps.
- Fixed: a street map in a browser with WebGL off says so, and the page goes on. It used to throw, which in Solid stopped everything after it.
- New on the site, for your agent: the [CSS skill](https://uispace.dev/css-skill/) finds why a style isn't applied, and the [Port skill](https://uispace.dev/port-skill/) moves a component to another framework and checks that it behaves the same.

## 0.7.1 (30 December 2026)

One focus look for every field, your primary colour where a fixed one had been, and corners that follow one number.

### Upgrading from 0.7.0

1. **Update the theme.** Everything here is in `@uispace/theme`. Nothing in your code has to change.

### Highlights

- Focus: every text field turns its border to your primary colour and grows the same soft ring, with the same animation. The OTP input, token input, native select, search boxes and many forms in blocks had their own.
- Slider thumbs and tree rows show one focus ring, not two.
- Your primary colour is now used in file upload, the call-to-action and announcement banners, the selected row of a tree, mentions in notifications, and the ticks for finished, copied and added.
- New on the site: a [theme studio](https://uispace.dev/theme-studio/) that makes a whole theme from your colour, your logo or a preset, and a free [polish skill](https://uispace.dev/polish/) for your agent that finds and fixes what feels unfinished in any app.
- Corners: `--ui-radius` now sets them everywhere, small parts included, so 0 is square and 20 is round. At the default nothing changes.
- Fixed: components in a `data-us-scheme` section keep its scheme on a page that says `.dark`, `.light` or `data-theme`.
- `--us-good` and `--us-bad` colour what rises and falls, apart from the chart series.
- Fixed: a field filled in by Chrome’s autofill keeps its own background and rounded corners.

## 0.7.0 (29 December 2026)

A sidebar you can build a whole app around, and flatter, cleaner form controls.

### Upgrading from 0.6.0

1. **Update core and theme together.** The new sidebar needs both `@uispace/core` and `@uispace/theme` at 0.7.0.
2. **Look at your forms.** Their look has changed with the theme: fields have no inner shadow, ticked checkboxes and radios are one solid shape, and a picked option card has a soft border in your primary colour. Nothing in your code has to change.
3. **If you use the sidebar.** The one you copied keeps working. To get the new features, add it again. Its name at the top is now the `brand` prop, which is empty until you set it.

### Highlights

- Sidebar, new looks: plain, floating, inset, on the right, dark, or a card on its own.
- Sidebar, out of the way: it folds to icons whose names and sub-menus come out beside them, or hides and peeks back when the pointer reaches the edge. On a phone it is a drawer or a bar.
- Sidebar, more to it: a draggable edge, search, workspaces, an account menu, groups that fold, sub-menus that slide in, line icons, real links and shortcut hints.
- Sidebar as 14 parts, for a layout of your own.
- Inputs, selects and other fields are flat.
- Checkbox and radio: one solid shape when on, with the mark in the middle.
- Media upload: the tick on a finished file is your primary colour.
- Fixed: the password input lost its show and hide icon while the password was shown.

## 0.6.0 (29 December 2026)

16 new components: a photo editor, an uploader that takes files from anywhere, a masonry wall, tools for people who build tools, and a few just for fun.

### Upgrading from 0.5.0

1. **Update core and theme together.** The new components need both `@uispace/core` and `@uispace/theme` at 0.6.0.
2. **Look at your OTP inputs and grouped toggles.** Their look has changed with the theme. OTP boxes stand apart and are a little larger; toggles in a group or a toolbar are flat until pressed. Nothing in your code has to change.

### Highlights

- Media upload: files dropped, pasted, chosen, fetched from a link, or made on the spot with the camera, the microphone or the screen. Photos, films and sound show and play at once; uploads try again by themselves, wait while offline, and large files carry on where they stopped (tus).
- Photo editor: crop, straighten, filters, colour, drawing, and hiding what shouldn’t be seen, all in the browser and all undoable. Edits can be saved and opened again.
- Flip counter: any number, a countdown or a stopwatch on split-flap cards.
- Masonry: tiles of any height in even columns that glide when they change, and `masonry()` for markup of your own.
- Virtual list, expanding card, slide to confirm and number scrubber.
- For people who build tools: image annotator, clip timeline, curve editor and gradient editor.
- For fun: flipbook, falling tags, scroll film and photo sphere.
- OTP input: boxes that stand apart, and digits that land as you type.

## 0.5.0 (28 December 2026)

Ship only the CSS you use: a plugin for the theme that keeps the rules for your components and drops the rest.

### Upgrading from 0.4.0

1. **Update core and theme together.** The lightbox fix needs both `@uispace/core` and `@uispace/theme` at 0.5.0.
2. **Add the plugin (recommended).** Put `{ "plugins": { "@uispace/theme/postcss": {} } }` in `.postcssrc.json`, or add the line to the PostCSS config you have. In Nuxt it goes in `nuxt.config.ts`, under `postcss.plugins`. Your `@import "@uispace/theme"` stays as it is.
   Without it you get the whole theme, as before.
3. **Re-add `lightbox`** if you want screen readers to announce it as a dialog: that part is in the component’s own file. The rest of the fix comes with the update.

### Highlights

- A landing page downloads about 13 kB of theme CSS instead of 141 kB, and a dashboard about 22 kB (minified and gzipped).
- One plugin for all six frameworks: tested in Vite, Next.js (Turbopack and webpack), Angular, Nuxt and SvelteKit, and beside Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract and Bootstrap.
- Monorepos work without options: it reads the workspace packages your app depends on.
- Checked on 385 components, 15 templates and 20 scenes: with only the rules it needs, each looks the same as with the whole theme.
- Lightbox opens over everything on the page, whatever the z-index. It is a proper dialog now: focus moves in, stays, and goes back to the photo.
- Image zoom: a click puts the lens away and the next brings it back, and press-and-hold works on touch.
- Gantt chart: the dates stay on one line in a narrow card.

## 0.4.0 (27 December 2026)

32 new components, and one theme that sits beside MUI, Vuetify, shadcn/ui and any other library.

### Upgrading from 0.3.6

1. **Update core and theme together.** The new components need both `@uispace/core` and `@uispace/theme` at 0.4.0.
2. **Add `data-us` to your `<html>`.** The theme now styles only what is inside an element with `data-us`. New uispace components carry it; the copies you already have, UI SDK primitives you wrote by hand, and variables you set on `:root` don’t. `<html data-us>` keeps all of them exactly as they were.
3. **Beside another library, re-add your components instead.** In a project with shadcn/ui, Nuxt UI or another library, leave `<html>` alone, add the uispace components you have again, and set uispace’s variables on `[data-us]`. The other library keeps its own look from then on.
4. **Rich text and the PDF viewer bring their own library.** The registry installs Tiptap for `rich-text` and pdf.js for `pdf-viewer`. Both are optional peers of `@uispace/core` and load only when the component is on the page.

### Highlights

- The theme styles uispace components and nothing else, so another library keeps its look. Checked beside 29, from MUI and Chakra UI to Vuetify and Angular Material, with nothing to set up in 28 of them.
- A page-wide reset (Bootstrap’s, Tailwind’s, Vite’s starter CSS) no longer takes the padding or colours off a component, whichever loads first.
- Escape in a phone input, notification bell or reaction picker closes its popup and not the dialog of another library around it.
- Loading `@uispace/scenes` before the theme no longer turns components grey.
- Persona draws an avatar from a name: 13 styles, faces that follow the pointer, and states such as thinking or talking. Persona group puts several together.
- For work apps: event calendar, data grid, Gantt chart, org chart, Sankey chart, rich text editor and PDF viewer.
- For AI products: tool call, agent run, streaming message, inline citation and voice input.
- For forms: wheel picker, masked, phone and mention inputs, filter builder, schedule editor and barcode.
- Motion: stories, dynamic island, orbit, scroll stack, scroll beam, photo pile, split-flap and image lens.
- Blocks: waveform trimmer, quote calculator and seat picker.

## 0.3.6 (25 December 2026)

Fixes from pressing every component, in all six frameworks, with a real mouse.

### Upgrading from 0.3.5

1. **Update core and theme together.** The kanban fix needs both `@uispace/core` and `@uispace/theme` at 0.3.6. If you use the scenes, update `@uispace/scenes` too. That covers everything below except the event fix.
2. **On Angular and Web Components, re-add components that send `change`, `select` or `copy`.** The event fix is in the component’s own file, so a copy you already have keeps the fault until you add it again. The ones most likely to matter are `settings-list`, `settings-notifications`, `settings-appearance`, `theme-toggle`, `ratio-slider`, `compare-slider`, `pill-tabs`, `pricing-toggle`, `pricing-slider`, `pricing-dial`, `budget-planner`, `commit-list` and `api-key`. If you changed the file, add only the new `addEventListener` line from the registry’s copy.

### Highlights

- Angular and Web Components: a component’s `change`, `select` or `copy` arrives once, with its data. The browser’s own event of the same name used to arrive as well, without any.
- Tabs in Angular and Web Components no longer show the old and the new panel together for a moment, which made the page jump.
- A kanban board holds still while you drag: columns are as tall as their cards, heights change smoothly, and the place a card will land is an empty slot.
- A click on a side cover in the cover flow brings it to the front.
- Rating stars keep their colour under the pointer; they used to turn grey.
- A focused number input shows one ring round the whole field, not a second one inside it.
- The plus on a radial menu follows the theme’s `--ui-primary-foreground`, so it shows on a light primary colour too.
- Small buttons (send, close, the names on a colour palette) use the page’s font instead of the browser’s.
- The notes hero no longer makes a tablet page scroll sideways.
- WebGL and Three.js scenes follow the theme while they run: light and dark, a new accent, and a panel pinned to its own scheme. They used to keep the colours they started with.
- With reduced motion on, a scene shows a settled picture instead of the first frame of its entrance.
- Scenes no longer blink while their box is resized, and the galaxy stays visible on a tall phone screen.

## 0.3.5 (24 December 2026)

More colour: four components take pictures, faces, icons and status dots, and the demos show real content.

### Upgrading from 0.3.4

1. **Update core and theme together.** The new fields need both `@uispace/core` and `@uispace/theme` at 0.3.5.
2. **Re-add a component to get its new fields.** Copies you already have keep working. Re-add `kanban`, `sortable-list`, `spotlight` or `data-list` with your CLI.
3. **Rating stars are amber.** Set `--us-star` to change them, for example `--us-star: var(--ui-primary)` for the old look.

### Highlights

- Kanban cards take an `image`, a tag `hue` and `people`. Sortable rows take an `image` and `meta`. Spotlight cards take an `icon` and `hue`. Data list rows take a `tone`.
- A listbox now shows its selected row.
- A closed branch in a tree points along its row, where it used to point up.
- A pressed toggle, or a button with `aria-pressed`, now looks pressed. A toast’s action sits at its far edge.
- Typing in a password field shows one focus ring, not two.
- A collapsible’s keyboard focus ring is no longer cut off by its card.
- The rotating word in the hero, and the 404 on the not-found page, can be seen again: both were transparent.
- A checked radio shows its dot: it was drawn in the same colour as the fill behind it.
- Fields: the open button of a combobox sits inside its input at one height, and a date range keeps its calendar button inside the second date.
- Progress with no known end now moves along its track.
- Text reveal, letter by letter, no longer breaks a line inside a word. Treemap tiles leave out what doesn't fit instead of cutting it.
- A usage meter that is exactly full says "At the limit", not "Over the limit".
- In dark mode the pill behind a selected tab or segment is lighter than its track, as in light mode.
- Code blocks have no empty line above and below the code in Vue.
- Product page thumbnails show their photos, and a count-up no longer cuts the tail off its commas.
- In dark mode kanban cards sit above their column.
- A breadcrumb with `max` at 2 keeps the current page; it used to drop it.
- An agenda cut to a few hours no longer lets an event run past its end, and leaves out the ones outside it.
- In browser tabs, a small background tab hides its close button, so a click opens the tab instead of closing it.
- The window buttons in browser tabs no longer squash when there is little room.

## 0.3.4 (24 December 2026)

Sound: a new optional package that gives every component a sound with one call.

### Upgrading from 0.3.3

1. **Nothing to change.** Sound is a separate package. Install `@uispace/sound` and call `createSound()` once; your components stay as they are.
2. **Update core and theme together for toast types.** The new toast types need `@uispace/core` and `@uispace/theme` at 0.3.4. A Toaster you copied before gets them too, with no re-add.

### Highlights

- New package `@uispace/sound`: eleven cues in three packs (`felt`, `kalimba`, `soft`), made in the browser with no audio files, under 4 kB gzipped. Only uispace components are heard, in all six frameworks, and `data-sound` silences or changes any element.
- Toasts take a `type`: `info`, `success`, `warning` or `error`, with an icon in its colour and its own sound.

## 0.3.3 (23 December 2026)

Five more heroes you can try, a complete sign-in page, and seven redesigned templates.

### Upgrading from 0.3.2

1. **Update core and theme together.** The new blocks need both `@uispace/core` and `@uispace/theme` at 0.3.3.
2. **Re-add a block to get its new options.** Blocks you copied keep working. Re-add `hero-split`, `features-tabs`, `features-scroll`, `logos-cycle` or `logos-marquee` with your CLI to get pictures and marks.

### Highlights

- New blocks: `hero-answer` (an AI answer that arrives sentence by sentence, each number lighting the source behind it), `hero-issue` (a magazine whose pages you pull and turn), `hero-game` (tap numbers until they make ten), `hero-projects` (a portfolio list that wipes between full-height photos), `hero-notes` (scattered notes that sort themselves into findings) and `auth-split` (sign in, sign up and a lost password in one form that changes in place).
- Seven templates are redesigned around them: Company, Blog and changelog, Sign-in, AI research agent, Print magazine, Architecture practice and Kids learning. Developer tool now ends on its sign-up.
- Pictures where blocks used to draw: `hero-split` takes an `image`, `features-tabs` an `image` per tab, and `features-scroll` an `image` or a few `lines` per step.
- `logos-cycle` and `logos-marquee` draw a simple mark beside each name, or show your own files with `{ name, src }`.
- Easier to press and read: the dots in `hero-app` and the grips of the brush chart have 24px to press, and times on an amber event in the dark agenda are clearer. Tested with anime.js 5.1.

## 0.3.2 (22 December 2026)

Three heroes you can try, safer layouts on phones, and faster WebGL.

### Upgrading from 0.3.1

1. **Update core and theme together.** The new heroes need both `@uispace/core` and `@uispace/theme` at 0.3.2 (and `@uispace/maps`, `@uispace/scenes` if you use them).
2. **Re-add a block to get its new options.** Blocks you copied keep working. Re-add one with your CLI to get the props below.

### Highlights

- New blocks: `hero-request` (send an API request and watch it fall back from channel to channel), `hero-calendar` (drop a meeting on focus time and it springs to the nearest free slot) and `hero-booking` (book from a full-width photo).
- The API platform, Product launch and Surf school templates are redesigned, and the WebGL scenes behind template heroes show again.
- New options on blocks: photos in `features-alternating`, your own button text in `events-list`, a measured `uptime` in `status-page`, and more text you can set in `footer-newsletter`, `pricing-toggle`, `pricing-single`, `hero-terminal` and `onboarding-welcome`.
- Fixed: pages that scrolled sideways on phones, low contrast over photos, blocks that never went side by side on desktop, and wide tables in Safari, which now scroll with the arrow keys.
- WebGL scenes compile in the background and lower their resolution on slow machines, so they no longer hold up the page.

## 0.3.1 (19 December 2026)

Tune every spring from CSS, and style any component with a class.

### Upgrading from 0.3.0

1. **Nothing breaks.** Update the packages to get the motion variables.
2. **Re-add a component to give it a root class.** Every generated component now takes `className` (React) or `class` (everywhere else) on its root, added to its own. A copy from 0.3.0 still works; re-add it with your CLI to get the class.

### Highlights

- `--us-motion-scale` and `--us-motion-bounce` tune every spring in `@uispace/core` (sliding pills, reordering, the lightbox, deck, sheet, coverflow, toast swipe and `Motion`) from CSS, on `:root` or one component; the theme's spring durations follow the scale. Reduced motion still wins.
- New docs: Getting started, with a live project for each framework; Styling and Animation rewritten; CSS frameworks (Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract, CSS Modules, Sass, Bootstrap), every setup checked in a fresh project.

## 0.3.0 (18 December 2026)

Components that lean on UI SDK primitives for keyboard and focus, maps in their own package, and smaller installs.

### Upgrading from 0.2

1. **Maps import from `@uispace/maps`.** The nine maps (choropleth, flow, globe, dot, tile, route, cluster, GeoJSON, heatmap) and the map blocks (analytics card, analytics map, choropleth report, community globe, delivery tracker, logistics network, quake watch, store locator, uptime monitor) moved out of `@uispace/core`. Install `@uispace/maps` and change `@uispace/core/<map>` to `@uispace/maps/<map>` (and `@uispace/core/blocks/<block>` to `@uispace/maps/blocks/<block>`), or re-add the component with your CLI. `maplibre-gl` is now an optional peer of `@uispace/maps`.
2. **Re-add the components that now use UI SDK primitives.** Their popovers, radio groups, tabs, trees and menus are UI SDK parts, styled by `data-part`, so a 0.2 copy loses its look under the 0.3 theme. Re-add them with your CLI; the registry also installs `@ui-sdk/<framework>` (`@ui-sdk/react`, `@ui-sdk/vue`, and so on). Components: JSON viewer, notification bell, pill tabs, pricing toggle, product card, reaction bar, settings list, sketch canvas. Blocks: careers list, checkout summary, contact split, CTA download, dashboard orders, events list, feedback form, navbar, navbar mega, onboarding welcome, pricing single, product detail, product grid, resource library, settings billing, settings profile.
3. **The agent docs are in `@uispace/core` only.** `node_modules/@uispace/core/docs/` has `llms.txt`, `components.md` and `agents.md`, and `node_modules/@uispace/core/skills/` the skill. The framework packages keep a `docs/README.md` that points there.
4. **Form controls are 36px tall, and no text is smaller than 12px.** Inputs, selects and buttons share one height, edge (`--ui-border`) and padding. Check layouts that relied on the old sizes.

### Highlights

- Keyboard and focus from UI SDK in 24 components and blocks: arrow keys through choices and tabs, Escape to close a popup, and focus back on the button that opened it.
- JSON viewer is a tree: arrow keys, Home/End and typeahead, with depth and position read out.
- Navbar and navbar mega are a navigation menu: real links in a landmark, one panel that resizes between menus.
- Sheet: the handle is a button (press, arrow keys, Home/End), Escape closes it, focus moves in and back, and a hidden sheet can't be tabbed into.
- `@uispace/core` no longer depends on d3-geo or TopoJSON: an app without maps installs about 800 kB less.
- Each framework package is about 4 kB to download instead of 200 kB.
- Moving focus no longer replays a component's entry animation.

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
