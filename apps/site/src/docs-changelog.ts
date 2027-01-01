// The Changelog page: the releases, written here, and each day's commits (data/changelog.json).
import type { Entry } from './catalog'
import { icon } from './icons'
import { esc, longDate, mark, head, thumb } from './docs-kit'
import { PRO } from '../flags.mjs'
import changelogData from '../data/changelog.json'

const REPO = 'https://github.com/zernonia/uispace'

// ---------------------------------------------------------------- Changelog

type Day = { date: string; notes: { text: string; kind: 'new' | 'improved' | 'fixed'; pro: boolean; commit: string }[]; added: { slug: string; pro: boolean }[] }
// Releases, newest first: what to know when upgrading. CHANGELOG.md at the repo root says the same.
type Release = { version: string; date: string; summary: string; upgrade: [string, string][]; highlights: string[] }
export const RELEASES: Release[] = [
  {
    version: '0.8.1',
    date: '2027-01-01',
    summary: 'A person’s yes to an agent counts only for what they were shown.',
    upgrade: [
      ['Update core', 'That is the whole fix, for copies you added earlier too.'],
      ['Add three again if you copied them in', 'Agent run, clip timeline and event calendar now name the parts that move by themselves. An older copy is safe, but an agent can be told to ask again while a run or a clip is playing.'],
    ],
    highlights: [
      'Fixed: when a person approves an agent’s step, it runs only if the component is still what they were shown. If it changed while they decided, or the button is gone, the step stops and says so, and the agent asks again.',
      'New: `live` in a component’s `agent` names state that moves by itself, such as a playhead, so it doesn’t count as a change.',
      'Docs: how to compare a record’s revision in `allow`, for what only your app knows.',
    ],
  },
  {
    version: '0.8.0',
    date: '2026-12-31',
    summary: 'Agents ask before they press, uploads and keys are real, undo leaves other people’s rows alone, and two new skills for your agent.',
    upgrade: [
      ['Update core, theme and maps together', 'Then add these again if you copied them in: file upload, file manager, API key, developer settings, security settings, sign contract, ticket checkout and member list.'],
      ['File upload and file manager need `send`', 'They send nothing until you pass it (`postFile("/upload")` from `@uispace/core/media-upload`, or your own). They used to act as if they had. Without `send`, files are listed as added and the new `add` event hands you each one.'],
      ['API key and developer settings need your server', 'They no longer make a key in the browser. On `rotate`, get one from your server and pass it as `value` (`apiKey` in the block). The event now holds the key being replaced, as `previous`.'],
      ['Security settings need `secret`', 'It is the authenticator secret your server made for the account; without it there is no QR code. If you shipped the block, the code it drew was the same for everyone: have those people set up their authenticator again. `save` now holds the new `password`.'],
    ],
    highlights: [
      'Fixed: an agent that presses a button for something a person approves (pay, refund, send, delete, sign) is asked, as it was when it called the action by name. Copies you added earlier are covered once core is updated, except the pay button of ticket checkout.',
      'Fixed: passwords, one-time codes, card details and API keys are never in what an agent reads, even while shown.',
      'Fixed: two agent calls at once no longer share, or lose, each other’s `allow`.',
      'Fixed: undo in the data grid puts back only the cells it changed, so rows that arrived since stay. New rows are sorted by the column you chose.',
      'Fixed: copy buttons say "Copied" only when it was, and copy on pages without the Clipboard API.',
      'Fixed: the password strength event follows `minLength`, and carries the password as `value`.',
      'Sign contract hands over the signature as a picture.',
      'The MCP server can search maps.',
      'Fixed: a street map in a browser with WebGL off says so, and the page goes on. It used to throw, which in Solid stopped everything after it.',
      'New on the site, for your agent: the CSS skill finds why a style isn’t applied, and the Port skill moves a component to another framework and checks that it behaves the same.',
    ],
  },
  {
    version: '0.7.1',
    date: '2026-12-30',
    summary: 'One focus look for every field, your primary colour where a fixed one had been, and corners that follow one number.',
    upgrade: [
      ['Update the theme', 'Everything here is in `@uispace/theme`. Nothing in your code has to change.'],
    ],
    highlights: [
      'Focus: every text field turns its border to your primary colour and grows the same soft ring, with the same animation. The OTP input, token input, native select, search boxes and many forms in blocks had their own.',
      'Slider thumbs and tree rows show one focus ring, not two.',
      'Your primary colour is now used in file upload, the call-to-action and announcement banners, the selected row of a tree, mentions in notifications, and the ticks for finished, copied and added.',
      'New on the site: a theme studio that makes a whole theme from your colour, your logo or a preset, and a free polish skill for your agent that finds and fixes what feels unfinished in any app.',
      'Corners: `--ui-radius` now sets them everywhere, small parts included, so 0 is square and 20 is round. At the default nothing changes.',
      'Fixed: components in a `data-us-scheme` section keep its scheme on a page that says `.dark`, `.light` or `data-theme`.',
      '`--us-good` and `--us-bad` colour what rises and falls, apart from the chart series.',
      'Fixed: a field filled in by Chrome’s autofill keeps its own background and rounded corners.',
    ],
  },
  {
    version: '0.7.0',
    date: '2026-12-29',
    summary: 'A sidebar you can build a whole app around, and flatter, cleaner form controls.',
    upgrade: [
      ['Update core and theme together', 'The new sidebar needs both `@uispace/core` and `@uispace/theme` at 0.7.0.'],
      ['Look at your forms', 'Their look has changed with the theme: fields have no inner shadow, ticked checkboxes and radios are one solid shape, and a picked option card has a soft border in your primary colour. Nothing in your code has to change.'],
      ['If you use the sidebar', 'The one you copied keeps working. To get the new features, add it again. Its name at the top is now the `brand` prop, which is empty until you set it.'],
    ],
    highlights: [
      'Sidebar, new looks: plain, floating, inset, on the right, dark, or a card on its own.',
      'Sidebar, out of the way: it folds to icons whose names and sub-menus come out beside them, or hides and peeks back when the pointer reaches the edge. On a phone it is a drawer or a bar.',
      'Sidebar, more to it: a draggable edge, search, workspaces, an account menu, groups that fold, sub-menus that slide in, line icons, real links and shortcut hints.',
      'Sidebar as 14 parts, for a layout of your own.',
      'Inputs, selects and other fields are flat.',
      'Checkbox and radio: one solid shape when on, with the mark in the middle.',
      'Media upload: the tick on a finished file is your primary colour.',
      'Fixed: the password input lost its show and hide icon while the password was shown.',
    ],
  },
  {
    version: '0.6.0',
    date: '2026-12-29',
    summary: '16 new components: a photo editor, an uploader that takes files from anywhere, a masonry wall, tools for people who build tools, and a few just for fun.',
    upgrade: [
      ['Update core and theme together', 'The new components need both `@uispace/core` and `@uispace/theme` at 0.6.0.'],
      ['Look at your OTP inputs and grouped toggles', 'Their look has changed with the theme. OTP boxes stand apart and are a little larger; toggles in a group or a toolbar are flat until pressed. Nothing in your code has to change.'],
    ],
    highlights: [
      'Media upload: files dropped, pasted, chosen, fetched from a link, or made on the spot with the camera, the microphone or the screen. Photos, films and sound show and play at once; uploads try again by themselves, wait while offline, and large files carry on where they stopped (tus).',
      'Photo editor: crop, straighten, filters, colour, drawing, and hiding what shouldn’t be seen, all in the browser and all undoable. Edits can be saved and opened again.',
      'Flip counter: any number, a countdown or a stopwatch on split-flap cards.',
      'Masonry: tiles of any height in even columns that glide when they change, and `masonry()` for markup of your own.',
      'Virtual list, expanding card, slide to confirm and number scrubber.',
      'For people who build tools: image annotator, clip timeline, curve editor and gradient editor.',
      'For fun: flipbook, falling tags, scroll film and photo sphere.',
      'OTP input: boxes that stand apart, and digits that land as you type.',
    ],
  },
  {
    version: '0.5.0',
    date: '2026-12-28',
    summary: 'Ship only the CSS you use: a plugin for the theme that keeps the rules for your components and drops the rest.',
    upgrade: [
      ['Update core and theme together', 'The lightbox fix needs both `@uispace/core` and `@uispace/theme` at 0.5.0.'],
      ['Add the plugin (recommended)', 'Put `{ "plugins": { "@uispace/theme/postcss": {} } }` in `.postcssrc.json`, or add the line to the PostCSS config you have. In Nuxt it goes in `nuxt.config.ts`, under `postcss.plugins`. Your `@import "@uispace/theme"` stays as it is. Without the plugin you get the whole theme, as before.'],
      ['Re-add `lightbox` for screen readers', 'That it is announced as a dialog is in the component’s own file. The rest of the fix comes with the update.'],
    ],
    highlights: [
      'A landing page downloads about 13 kB of theme CSS instead of 141 kB, and a dashboard about 22 kB (minified and gzipped).',
      'One plugin for all six frameworks: tested in Vite, Next.js (Turbopack and webpack), Angular, Nuxt and SvelteKit, and beside Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract and Bootstrap.',
      'Monorepos work without options: it reads the workspace packages your app depends on.',
      'Checked on 385 components, 15 templates and 20 scenes: with only the rules it needs, each looks the same as with the whole theme.',
      'Lightbox opens over everything on the page, whatever the z-index. It is a proper dialog now: focus moves in, stays, and goes back to the photo.',
      'Image zoom: a click puts the lens away and the next brings it back, and press-and-hold works on touch.',
      'Gantt chart: the dates stay on one line in a narrow card.',
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-27',
    summary: '32 new components, and one theme that sits beside MUI, Vuetify, shadcn/ui and any other library.',
    upgrade: [
      ['Update core and theme together', 'The new components need both `@uispace/core` and `@uispace/theme` at 0.4.0.'],
      ['Add `data-us` to your `<html>`', 'The theme now styles only what is inside an element with `data-us`. New uispace components carry it; the copies you already have, UI SDK primitives you wrote by hand, and variables you set on `:root` don’t. `<html data-us>` keeps all of them exactly as they were.'],
      ['Beside another library, re-add your components instead', 'In a project with shadcn/ui, Nuxt UI or another library, leave `<html>` alone, add the uispace components you have again, and set uispace’s variables on `[data-us]`. The other library keeps its own look from then on.'],
      ['Rich text and the PDF viewer bring their own library', 'The registry installs Tiptap for `rich-text` and pdf.js for `pdf-viewer`. Both are optional peers of `@uispace/core` and load only when the component is on the page.'],
    ],
    highlights: [
      'The theme styles uispace components and nothing else, so another library keeps its look. Checked beside 29, from MUI and Chakra UI to Vuetify and Angular Material, with nothing to set up in 28 of them.',
      'A page-wide reset (Bootstrap’s, Tailwind’s, Vite’s starter CSS) no longer takes the padding or colours off a component, whichever loads first.',
      'Escape in a phone input, notification bell or reaction picker closes its popup and not the dialog of another library around it.',
      'Loading `@uispace/scenes` before the theme no longer turns components grey.',
      'Persona draws an avatar from a name: 13 styles, faces that follow the pointer, and states such as thinking or talking. Persona group puts several together.',
      'For work apps: event calendar, data grid, Gantt chart, org chart, Sankey chart, rich text editor and PDF viewer.',
      'For AI products: tool call, agent run, streaming message, inline citation and voice input.',
      'For forms: wheel picker, masked, phone and mention inputs, filter builder, schedule editor and barcode.',
      'Motion: stories, dynamic island, orbit, scroll stack, scroll beam, photo pile, split-flap and image lens.',
      'Blocks: waveform trimmer, quote calculator and seat picker.',
    ],
  },
  {
    version: '0.3.6',
    date: '2026-12-25',
    summary: 'Fixes from pressing every component, in all six frameworks, with a real mouse.',
    upgrade: [
      ['Update core and theme together', 'The kanban fix needs both `@uispace/core` and `@uispace/theme` at 0.3.6. If you use the scenes, update `@uispace/scenes` too. That covers everything below except the event fix.'],
      ['On Angular and Web Components, re-add components that send `change`, `select` or `copy`', 'The event fix is in the component’s own file, so a copy you already have keeps the fault until you add it again. The ones most likely to matter are `settings-list`, `settings-notifications`, `settings-appearance`, `theme-toggle`, `ratio-slider`, `compare-slider`, `pill-tabs`, `pricing-toggle`, `pricing-slider`, `pricing-dial`, `budget-planner`, `commit-list` and `api-key`. If you changed the file, add only the new `addEventListener` line from the registry’s copy.'],
    ],
    highlights: [
      'Angular and Web Components: a component’s `change`, `select` or `copy` arrives once, with its data. The browser’s own event of the same name used to arrive as well, without any.',
      'Tabs in Angular and Web Components no longer show the old and the new panel together for a moment, which made the page jump.',
      'A kanban board holds still while you drag: columns are as tall as their cards, heights change smoothly, and the place a card will land is an empty slot.',
      'A click on a side cover in the cover flow brings it to the front.',
      'Rating stars keep their colour under the pointer; they used to turn grey.',
      'A focused number input shows one ring round the whole field, not a second one inside it.',
      'The plus on a radial menu follows the theme’s `--ui-primary-foreground`, so it shows on a light primary colour too.',
      'Small buttons (send, close, the names on a colour palette) use the page’s font instead of the browser’s.',
      'The notes hero no longer makes a tablet page scroll sideways.',
      'WebGL and Three.js scenes follow the theme while they run: light and dark, a new accent, and a panel pinned to its own scheme. They used to keep the colours they started with.',
      'With reduced motion on, a scene shows a settled picture instead of the first frame of its entrance.',
      'Scenes no longer blink while their box is resized, and the galaxy stays visible on a tall phone screen.',
    ],
  },
  {
    version: '0.3.5',
    date: '2026-12-24',
    summary: 'More colour: four components take pictures, faces, icons and status dots, and the demos show real content.',
    upgrade: [
      ['Update core and theme together', 'The new fields need both `@uispace/core` and `@uispace/theme` at 0.3.5.'],
      ['Re-add a component to get its new fields', 'Copies you already have keep working. Re-add `kanban`, `sortable-list`, `spotlight` or `data-list` with your CLI.'],
      ['Rating stars are amber', 'Set `--us-star` to change them, for example `--us-star: var(--ui-primary)` for the old look.'],
    ],
    highlights: [
      'Kanban cards take an `image`, a tag `hue` and `people`. Sortable rows take an `image` and `meta`. Spotlight cards take an `icon` and `hue`. Data list rows take a `tone`.',
      'A listbox now shows its selected row.',
      'A closed branch in a tree points along its row, where it used to point up.',
      'A pressed toggle, or a button with `aria-pressed`, now looks pressed. A toast’s action sits at its far edge.',
      'Typing in a password field shows one focus ring, not two.',
      'A collapsible’s keyboard focus ring is no longer cut off by its card.',
      'The rotating word in the hero, and the 404 on the not-found page, can be seen again: both were transparent.',
      'A checked radio shows its dot: it was drawn in the same colour as the fill behind it.',
      'Fields: the open button of a combobox sits inside its input at one height, and a date range keeps its calendar button inside the second date.',
      'Progress with no known end now moves along its track.',
      'Text reveal, letter by letter, no longer breaks a line inside a word. Treemap tiles leave out what doesn’t fit instead of cutting it.',
      'A usage meter that is exactly full says "At the limit", not "Over the limit".',
      'In dark mode the pill behind a selected tab or segment is lighter than its track, as in light mode.',
      'Code blocks have no empty line above and below the code in Vue.',
      'Product page thumbnails show their photos, and a count-up no longer cuts the tail off its commas.',
      'In dark mode kanban cards sit above their column.',
      'A breadcrumb with `max` at 2 keeps the current page; it used to drop it.',
      'An agenda cut to a few hours no longer lets an event run past its end, and leaves out the ones outside it.',
      'In browser tabs, a small background tab hides its close button, so a click opens the tab instead of closing it.',
      'The window buttons in browser tabs no longer squash when there is little room.',
    ],
  },
  {
    version: '0.3.4',
    date: '2026-12-24',
    summary: 'Sound: a new optional package that gives every component a sound with one call.',
    upgrade: [
      ['Nothing to change', 'Sound is a separate package. Install `@uispace/sound` and call `createSound()` once; your components stay as they are.'],
      ['Update core and theme together for toast types', 'The new toast types need `@uispace/core` and `@uispace/theme` at 0.3.4. A Toaster you copied before gets them too, with no re-add.'],
    ],
    highlights: [
      'New package `@uispace/sound`: eleven cues in three packs (`felt`, `kalimba`, `soft`), made in the browser with no audio files, under 4 kB gzipped. Only uispace components are heard, in all six frameworks, and `data-sound` silences or changes any element.',
      'Toasts take a `type`: `info`, `success`, `warning` or `error`, with an icon in its colour and its own sound.',
    ],
  },
  {
    version: '0.3.3',
    date: '2026-12-23',
    summary: 'Five more heroes you can try, a complete sign-in page, and seven redesigned templates.',
    upgrade: [
      ['Update core and theme together', 'The new blocks need both `@uispace/core` and `@uispace/theme` at 0.3.3.'],
      ['Re-add a block to get its new options', 'Blocks you copied keep working. Re-add `hero-split`, `features-tabs`, `features-scroll`, `logos-cycle` or `logos-marquee` with your CLI to get pictures and marks.'],
    ],
    highlights: [
      'New blocks: `hero-answer` (an AI answer that arrives sentence by sentence, each number lighting the source behind it), `hero-issue` (a magazine whose pages you pull and turn), `hero-game` (tap numbers until they make ten), `hero-projects` (a portfolio list that wipes between full-height photos), `hero-notes` (scattered notes that sort themselves into findings) and `auth-split` (sign in, sign up and a lost password in one form that changes in place).',
      'Seven templates are redesigned around them: Company, Blog and changelog, Sign-in, AI research agent, Print magazine, Architecture practice and Kids learning. Developer tool now ends on its sign-up.',
      'Pictures where blocks used to draw: `hero-split` takes an `image`, `features-tabs` an `image` per tab, and `features-scroll` an `image` or a few `lines` per step.',
      '`logos-cycle` and `logos-marquee` draw a simple mark beside each name, or show your own files with `{ name, src }`.',
      'Easier to press and read: the dots in `hero-app` and the grips of the brush chart have 24px to press, and times on an amber event in the dark agenda are clearer. Tested with anime.js 5.1.',
    ],
  },
  {
    version: '0.3.2',
    date: '2026-12-22',
    summary: 'Three heroes you can try, safer layouts on phones, and faster WebGL.',
    upgrade: [
      ['Update core and theme together', 'The new heroes need both `@uispace/core` and `@uispace/theme` at 0.3.2 (and `@uispace/maps`, `@uispace/scenes` if you use them).'],
      ['Re-add a block to get its new options', 'Blocks you copied keep working. Re-add one with your CLI to get the props below.'],
    ],
    highlights: [
      'New blocks: `hero-request` (send an API request and watch it fall back from channel to channel), `hero-calendar` (drop a meeting on focus time and it springs to the nearest free slot) and `hero-booking` (book from a full-width photo).',
      'The API platform, Product launch and Surf school templates are redesigned, and the WebGL scenes behind template heroes show again.',
      'New options on blocks: photos in `features-alternating`, your own button text in `events-list`, a measured `uptime` in `status-page`, and more text you can set in `footer-newsletter`, `pricing-toggle`, `pricing-single`, `hero-terminal` and `onboarding-welcome`.',
      'Fixed: pages that scrolled sideways on phones, low contrast over photos, blocks that never went side by side on desktop, and wide tables in Safari, which now scroll with the arrow keys.',
      'WebGL scenes compile in the background and lower their resolution on slow machines, so they no longer hold up the page.',
    ],
  },
  {
    version: '0.3.1',
    date: '2026-12-19',
    summary: 'Tune every spring from CSS, and style any component with a class.',
    upgrade: [
      ['Nothing breaks', 'Update the packages to get the motion variables.'],
      ['Re-add a component to give it a root class', 'Every generated component now takes `className` (React) or `class` (everywhere else) on its root, added to its own. A copy from 0.3.0 still works; re-add it with your CLI to get the class.'],
    ],
    highlights: [
      '`--us-motion-scale` and `--us-motion-bounce` tune every spring in `@uispace/core` (sliding pills, reordering, the lightbox, deck, sheet, coverflow, toast swipe and `Motion`) from CSS, on `:root` or one component; the theme’s spring durations follow the scale. Reduced motion still wins.',
      'New docs: Getting started, with a live project for each framework; Styling and Animation rewritten; CSS frameworks (Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract, CSS Modules, Sass, Bootstrap), every setup checked in a fresh project.',
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-18',
    summary: 'Components that lean on UI SDK primitives for keyboard and focus, maps in their own package, and smaller installs.',
    upgrade: [
      ['Maps import from `@uispace/maps`', 'The nine maps and the nine map blocks moved out of `@uispace/core`. Install `@uispace/maps` and change `@uispace/core/<map>` to `@uispace/maps/<map>` (and `@uispace/core/blocks/<block>` to `@uispace/maps/blocks/<block>`), or re-add them with your CLI. `maplibre-gl` is now an optional peer of `@uispace/maps`.'],
      ['Re-add the components that now use UI SDK primitives', 'Their popovers, radio groups, tabs, trees and menus are UI SDK parts, styled by `data-part`, so a 0.2 copy loses its look under the 0.3 theme. Re-add them with your CLI; the registry also installs `@ui-sdk/<framework>`. Components: JSON viewer, notification bell, pill tabs, pricing toggle, product card, reaction bar, settings list, sketch canvas. Blocks: careers list, checkout summary, contact split, CTA download, dashboard orders, events list, feedback form, navbar, navbar mega, onboarding welcome, pricing single, product detail, product grid, resource library, settings billing, settings profile.'],
      ['The agent docs are in `@uispace/core` only', '`node_modules/@uispace/core/docs/` has `llms.txt`, `components.md` and `agents.md`, and `node_modules/@uispace/core/skills/` the skill. The framework packages keep a `docs/README.md` that points there.'],
      ['Form controls are 36px tall, and no text is smaller than 12px', 'Inputs, selects and buttons share one height, edge (`--ui-border`) and padding. Check layouts that relied on the old sizes.'],
    ],
    highlights: [
      'Keyboard and focus from UI SDK in 24 components and blocks: arrow keys through choices and tabs, Escape to close a popup, and focus back on the button that opened it.',
      'JSON viewer is a tree: arrow keys, Home/End and typeahead, with depth and position read out.',
      'Navbar and navbar mega are a navigation menu: real links in a landmark, one panel that resizes between menus.',
      'Sheet: the handle is a button (press, arrow keys, Home/End), Escape closes it, focus moves in and back, and a hidden sheet can’t be tabbed into.',
      '`@uispace/core` no longer depends on d3-geo or TopoJSON: an app without maps installs about 800 kB less.',
      'Each framework package is about 4 kB to download instead of 200 kB.',
      'Moving focus no longer replays a component’s entry animation.',
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-16',
    summary: 'Installs that work in every framework’s own project, components agents can operate, and generated code that passes strict checks.',
    upgrade: [
      ['Load the theme from your stylesheet', 'Put `@import "@uispace/theme";` at the top of your global CSS file, where Tailwind’s import is, instead of importing it from JavaScript.'],
      ['MapLibre 5 for the tile maps', 'The tile, route, cluster, GeoJSON and heatmap maps need `maplibre-gl@5`; version 6 is not supported yet. The registry now pins it.'],
      ['Templates added by hand move', 'A template copied from the registry JSON lands in `components/uispace/templates/<slug>/`, with its blocks beside it. Re-add it, then delete the old files.'],
      ['Vue templates: one content file', 'The content file is now `<slug>-content.ts`, next to the blocks it fills. Re-add the template with shadcn-vue to get the new layout.'],
      ['Charts and maps are applications', 'A focusable plot has `role="application"` with `aria-roledescription="chart"` (or `map`) instead of `role="img"`. Tests that query `getByRole("img")` for a chart should look for `application`.'],
    ],
    highlights: [
      'Registry items list the uispace components they import, so the shadcn CLIs install them too (87 items used to miss one).',
      'SvelteKit and Nuxt server rendering: the maps no longer crash on the server.',
      'Installs with npm, pnpm, yarn and bun: items list `@ui-sdk/core`, a peer dependency that yarn 1 does not install by itself.',
      'Generated code compiles under strict TypeScript, svelte-check and Angular with no unused imports and no warnings.',
      'An agent bridge for every framework (`@uispace/<framework>/agent`) with WebMCP tools.',
      'Arrow keys over a chart or map read the tooltip out to screen readers.',
      'Usage snippets on every page bring sample data, so they compile when pasted.',
      'A Compatibility page, written by `pnpm test:install`.',
    ],
  },
]

export function changelog(catalog: Entry[]) {
  const bySlug = new Map(catalog.map((c) => [c.slug, c]))
  const days = (changelogData as Day[]).map((d) => ({
    ...d,
    notes: d.notes.filter((n) => PRO || !n.pro),
    added: d.added.filter((a) => (PRO || !a.pro) && bySlug.has(a.slug)).map((a) => bySlug.get(a.slug)!),
  })).filter((d) => d.notes.length || d.added.length)
  const LABEL = { new: 'New', improved: 'Improved', fixed: 'Fixed' }
  return `<div class="page doc dp dp-log">
    ${head('Changelog', 'What changed, day by day, written from the project’s history. Every new component is shown on the day it arrived.')}
    <div class="dp-releases">${RELEASES.map((r) => `<section class="dp-release" id="v${r.version}">
      <div class="dp-release-head"><h2><a href="#v${r.version}">uispace ${r.version}</a></h2><small>${longDate(r.date)}</small></div>
      <p class="dp-p">${mark(r.summary)}</p>
      <h3>${icon('utils')}Upgrading</h3>
      <ol class="dp-upgrade">${r.upgrade.map(([t, d]) => `<li><b>${mark(t)}</b><span>${mark(d)}</span></li>`).join('')}</ol>
      <h3>${icon('sparkles')}Highlights</h3>
      <ul class="notes">${r.highlights.map((h) => `<li>${mark(h)}</li>`).join('')}</ul>
      <p class="dp-p"><a href="/compatibility/">Where this release was installed and tested</a></p>
    </section>`).join('')}</div>
    <ol class="dp-days">${days.map((d) => {
      const counts = (['new', 'improved', 'fixed'] as const).map((k) => [k, d.notes.filter((n) => n.kind === k).length] as const).filter(([, n]) => n)
      const shown = d.added.slice(0, 8)
      return `<li class="dp-day" id="${d.date}">
        <div class="dp-day-head"><h2><a href="#${d.date}">${longDate(d.date)}</a></h2><span class="dp-day-counts">${counts.map(([k, n]) => `<i class="dp-tag" data-kind="${k}">${n} ${LABEL[k].toLowerCase()}</i>`).join('')}${d.added.length ? `<i class="dp-tag" data-kind="added">${d.added.length} new component${d.added.length === 1 ? '' : 's'}</i>` : ''}</span></div>
        ${shown.length ? `<div class="dp-day-new">${shown.map((e) => `<a class="dp-new" href="/c/${e.slug}/" title="${esc(e.title)}"><span class="dp-thumb" inert>${thumb(e)}</span><small>${esc(e.title)}</small></a>`).join('')}${d.added.length > shown.length ? `<span class="dp-more">+${d.added.length - shown.length} more</span>` : ''}</div>` : ''}
        <ul class="dp-notes">${d.notes.map((n) => `<li><i class="dp-tag" data-kind="${n.kind}">${LABEL[n.kind]}</i><span>${esc(n.text)}</span><a class="dp-commit" href="${REPO}/commit/${n.commit}">${n.commit}</a></li>`).join('')}</ul>
      </li>`
    }).join('')}</ol>
  </div>`
}
