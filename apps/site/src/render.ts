// Every page as an HTML string, from the catalogue alone: the build pre-renders each route
// with these, and the browser re-renders with them when navigating. The browse and component pages
// are here; a docs page's text is fetched when it is opened (DOCS), so never import a docs-*.ts
// file at the top of this one, except docs-kit.ts.
import { KINDS, FRAMEWORK_LABELS, FW_PAGES, fwOf, fwSegment, kindOf, plainPath, pictureWidth, smallPicture, type Entry, type FwPage, type Kind, type Doc, type AnatomyNode } from './catalog'
import { icon, fwMark, type IconName } from './icons'
import { PRO } from '../flags.mjs'
import { sponsorCard } from './sponsors'

export const REPO = 'https://github.com/zernonia/uispace'
export const SITE = 'https://uispace.dev'

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export type Route =
  | { page: 'browse'; kind?: Kind; q?: string }
  | { page: 'detail'; slug: string; fw?: string }
  | { page: 'installation' }
  | { page: 'for'; fw: FwPage }
  | { page: 'compare'; slug?: string }
  | { page: 'pricing' }
  | { page: 'ai' }
  | { page: 'introduction' }
  | { page: 'philosophy' }
  | { page: 'styling' }
  | { page: 'css-frameworks' }
  | { page: 'getting-started' }
  | { page: 'animation' }
  | { page: 'composition' }
  | { page: 'customization' }
  | { page: 'core-functions' }
  | { page: 'map-functions' }
  | { page: 'scene-functions' }
  | { page: 'typescript' }
  | { page: 'dates-and-times' }
  | { page: 'server-rendering' }
  | { page: 'themes' }
  | { page: 'skill' }
  | { page: 'polish' }
  | { page: 'port-skill' }
  | { page: 'css-skill' }
  | { page: 'theme-studio' }
  | { page: 'agents' }
  | { page: 'accessibility' }
  | { page: 'compatibility' }
  | { page: 'package-sizes' }
  | { page: 'changelog' }
  | { page: 'cli' }
  | { page: 'dark-mode' }
  | { page: 'sound' }
  | { page: 'utilities' }
  | { page: 'util'; slug: string }
  | { page: 'forms' }
  | { page: 'guides' }
  | { page: 'guide'; slug: string }
  | { page: 'registry' }
  | { page: 'llms-txt' }
  | { page: 'preview'; slug: string }
  | { page: 'missing' }

// Intro paragraphs that say something the lede has not: one that mostly repeats it is dropped.
const words = (t: string) => t.replace(/`[^`]*`|\[[^\]]*\]\([^)]*\)/g, ' ').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2)
function fresh(intro: string[], lede: string) {
  const seen = new Set(words(lede))
  return intro.filter((p, i) => {
    if (i > 0) return true
    const ws = words(p)
    return !ws.length || ws.filter((w) => seen.has(w)).length / ws.length < 0.75
  })
}

export function parse(path: string, search = ''): Route {
  const parts = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  const q = new URLSearchParams(search).get('q') ?? undefined
  if (!parts.length) return { page: 'browse', q }
  if (parts[0] === 'browse') return { page: 'browse', kind: KINDS.some((k) => k.id === parts[1]) ? (parts[1] as Kind) : undefined, q }
  if (parts[0] === 'c' && parts[1]) return { page: 'detail', slug: parts[1] }
  if (parts[0] === 'preview' && parts[1]) return { page: 'preview', slug: parts[1] }
  if (parts[0] === 'installation') return { page: 'installation' }
  if (fwOf(parts[0]) && parts[1] && !parts[2]) return { page: 'detail', slug: parts[1], fw: fwOf(parts[0]) }
  if (FW_PAGES.includes(parts[0] as FwPage) && !parts[1]) return { page: 'for', fw: parts[0] as FwPage }
  if (parts[0] === 'compare') return parts[1] ? { page: 'compare', slug: parts[1] } : { page: 'compare' }
  if (parts[0] === 'pricing' && PRO) return { page: 'pricing' }
  if (parts[0] === 'ai') return { page: 'ai' }
  if (parts[0] === 'guides') return parts[1] ? { page: 'guide', slug: parts[1] } : { page: 'guides' }
  if (parts[0] === 'utilities' && parts[1]) return { page: 'util', slug: parts[1] }
  if (DOC_PAGES.includes(parts[0] as never)) return { page: parts[0] as (typeof DOC_PAGES)[number] }
  return { page: 'missing' }
}

/** The file name of a page's stylesheet (the build writes one per page: page-css.ts). A demo's own
 *  page uses its component's. */
export const sheetName = (path: string) => plainPath(path).replace(/^\/preview\/([\w-]+?)(?:--[\w-]+)?\/?$/, '/c/$1/').replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'home'

/** The Docs pages with no data of their own in the route, by their path segment. */
export const DOC_PAGES = ['introduction', 'getting-started', 'philosophy', 'styling', 'css-frameworks', 'animation', 'composition', 'customization', 'core-functions', 'map-functions', 'scene-functions', 'typescript', 'dates-and-times', 'server-rendering', 'themes', 'theme-studio', 'skill', 'polish', 'port-skill', 'css-skill', 'agents', 'accessibility', 'changelog', 'compatibility', 'package-sizes', 'cli', 'dark-mode', 'sound', 'utilities', 'forms', 'registry', 'llms-txt'] as const

export const href = {
  browse: (kind?: Kind) => (kind ? `/browse/${kind}/` : '/'),
  detail: (slug: string) => `/c/${slug}/`,
  preview: (slug: string, fw = 'react') => `/preview/${slug}/?fw=${fw}`,
}

/** A kind's name for one of its entries, as it reads in a page title. */
const KIND_NOUN: Partial<Record<Kind, string>> = { primitive: 'component', ui: 'component', animated: 'component', chart: 'chart', map: 'map', block: 'block', template: 'page template', three: 'Three.js scene', webgl: 'WebGL scene' }

/** The frameworks' names in a sentence or a title. */
export const FRAMEWORK_NAMES: Record<string, string> = { ...FRAMEWORK_LABELS, web: 'Web Components' }
/** Names people search for, where the component's own name isn't it, and what sets a component apart
 *  from a neighbour it would otherwise compete with. */
const SEARCH_AS: Record<string, { name?: string; says?: string }> = {
  kanban: { name: 'Kanban component', says: 'drag and drop columns' },
  'kanban-board': { name: 'Kanban board', says: 'a ready-made project board' },
  'heatmap-map': { name: 'Heat map', says: 'a density layer on a map' },
  'heatmap-chart': { name: 'Calendar heatmap', says: 'a contribution graph' },
  'store-locator': { name: 'Store locator', says: 'a searchable list and map' },
  'treemap-chart': { name: 'Treemap chart', says: 'with drill-down' },
  'candlestick-chart': { name: 'Candlestick chart', says: 'OHLC with volume' },
  'file-manager': { name: 'File manager component' },
  'event-calendar': { name: 'Event calendar component' },
  'data-grid': { name: 'Data grid component' },
}
/** A name inside a sentence keeps the capitals it needs (JSON viewer, 3D card). */
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)

const NOT_FOUND = { title: 'Not found | uispace', description: 'This page does not exist.' }

export async function meta(catalog: Entry[], route: Route): Promise<{ title: string; description: string }> {
  const count = catalog.length
  switch (route.page) {
    case 'detail':
    case 'preview': {
      const e = catalog.find((c) => c.slug === route.slug.split('--')[0])
      if (!e) return NOT_FOUND
      // What it is, in the words people search with ("tabs component for vue"), then what it does.
      const noun = KIND_NOUN[e.kind] ?? 'component'
      // "Area chart" is already a chart, and a "… landing page" only needs "template".
      const words = noun.split(' ')
      const lower = e.title.toLowerCase()
      const search = SEARCH_AS[e.slug]
      const fw = route.page === 'detail' ? route.fw : undefined
      const fwName = fw ? FRAMEWORK_NAMES[fw] : ''
      const named = search?.name ?? (lower.endsWith(words.at(-1)!) ? e.title : `${e.title} ${words.length > 1 && lower.endsWith(words[0]) ? words.slice(1).join(' ') : noun}`)
      if (fwName) {
        // One framework's page: "Vue Kanban component", as people type it.
        const name = fw === 'web' ? `${named.replace(/ component$/, '')} web component` : `${fwName} ${named}`
        const title = search?.says ? `${name}: ${search.says}` : `${name}, free and open source`
        const how = CLI_FWS.includes(fw!) ? `Add it with the ${CLI_NAME[fw!]} CLI` : 'Copy the file into your project'
        return { title: `${title} | uispace`, description: `${name}${e.pro ? '' : ', free and MIT'}. ${e.description} ${how} and make it yours.` }
      }
      // Every framework is named first, where a search result still shows it, then what it does.
      return { title: `${named} for React, Vue, Svelte, Solid, Angular | uispace`, description: `${named}${search?.says ? `: ${search.says}` : ''}, for React, Vue, Svelte, Solid, Angular and Web Components${e.pro ? '' : ', free and MIT'}. ${e.description}` }
    }
    case 'browse':
      if (route.kind) {
        const k = kindOf(route.kind)
        const n = catalog.filter((c) => c.kind === route.kind).length
        return { title: `${k.label} for React, Vue, Svelte, Solid, Angular | uispace`, description: `${n} ${k.label.toLowerCase() === 'ui components' ? 'UI components' : k.label === 'Three.js' || k.label === 'WebGL' ? `${k.label} scenes` : k.label === 'Motion' ? 'motion components' : k.label.toLowerCase()} for React, Vue, Svelte, Solid, Angular and Web Components, free to copy into your project. ${k.blurb}` }
      }
      break
    case 'for':
      return (await import('./docs-landing')).fwMeta(route.fw, count)
    case 'compare':
      return (await import('./docs-landing')).compareMeta(route.slug) ?? NOT_FOUND
    case 'installation':
      return { title: 'Installation | uispace', description: 'Add uispace components to a React, Vue, Svelte, Solid, Angular or Web Components project.' }
    case 'introduction':
      return { title: 'Introduction | uispace', description: `What uispace is: ${count} components, blocks and page templates written once and generated for React, Vue, Svelte, Solid, Angular and Web Components.` }
    case 'philosophy':
      return { title: 'Philosophy | uispace', description: 'How uispace works: one spec and a framework-free controller per component, generated adapters for six frameworks, springs on anime.js, one layered stylesheet, and what every package holds.' }
    case 'styling':
      return { title: 'Styling | uispace', description: 'Style uispace components with data-slot selectors, state attributes and CSS variables, alongside Tailwind, with no !important.' }
    case 'getting-started':
      return { title: 'Getting started: install, style and change a component | uispace', description: 'Add a uispace component with the shadcn CLI, then style it, tune its springs, change what it does and keep it updated, in six frameworks.' }
    case 'css-frameworks':
      return { title: 'CSS frameworks | uispace', description: 'Use uispace with Tailwind CSS, UnoCSS, Panda CSS, StyleX, vanilla-extract, CSS Modules or Bootstrap: the one-line setup for each, checked in fresh projects.' }
    case 'animation':
      return { title: 'Animation | uispace', description: 'The three theme springs, Motion and Presence in every framework, velocity-keeping springs and reduced motion.' }
    case 'composition':
      return { title: 'Composition | uispace', description: 'Fill slots, wire components together with props and events, and learn composition from the blocks, in six frameworks.' }
    case 'customization':
      return { title: 'Customization | uispace', description: "Add a variant, change a component's markup, take updates with your edits kept, or build your own markup on a uispace controller." }
    case 'core-functions':
      return { title: 'Core functions | uispace', description: 'The plain functions uispace components are made of: controllers, springs, gestures, keys and charts. Each with its signature and a tested example.' }
    case 'map-functions':
      return { title: 'Map functions | uispace', description: 'Draw your own map from country shapes with d3-geo, or add layers to a MapLibre map that follows light and dark. Each function with a tested example.' }
    case 'scene-functions':
      return { title: 'Scene functions | uispace', description: 'Write your own WebGL shader or Three.js scene on the uispace engine: theme colours, pointer, reduced motion and one shared context, with live examples.' }
    case 'typescript':
      return { title: 'TypeScript | uispace', description: 'Typed component files for every framework: props, slots, event payloads and controller types, checked in strict mode.' }
    case 'dates-and-times':
      return { title: 'Dates and times | uispace', description: 'Calendars, date pickers, time inputs, relative time and clocks: ISO values, locales, unavailable dates and time zones.' }
    case 'server-rendering':
      return { title: 'Server rendering | uispace', description: 'uispace in Next.js, Nuxt, SvelteKit, SolidStart and Angular SSR: what renders on the server and what waits for the browser.' }
    case 'themes':
      return { title: 'Themes and modes | uispace', description: 'Light and dark with no script, colour and radius tokens, spring motion tokens, and restyling any part with data-slot and cascade layers.' }
    case 'agents':
      return { title: 'Agents | uispace', description: 'Make an interface built with uispace operable by AI agents: one bridge for UI SDK primitives and uispace components, three tools, confirm, secret and hidden marks, and WebMCP.' }
    case 'skill':
      return { title: 'Agent skill | uispace', description: 'A SKILL.md that teaches Claude Code and other agents to find, add and restyle uispace components in your framework.' }
    case 'theme-studio':
      return { title: 'Theme studio: make a UI theme from your colour or logo | uispace', description: 'Turn a brand colour, a logo or a preset into a full UI theme with readable contrast, in light and dark, previewed on real components. Copy the CSS or share the link. Free.' }
    case 'polish':
      return { title: 'Polish skill: fix an unfinished UI with your agent | uispace', description: 'A free agent skill that measures your running app for missing focus, abrupt motion, layout jumps, weak contrast and mismatched styles, then fixes what you pick. Any framework.' }
    case 'port-skill':
      return { title: 'Port skill: move a component between React, Vue and Svelte | uispace', description: 'A free agent skill that converts a component to React, Vue, Svelte, Solid, Angular or Web Components, and runs the same mouse and keyboard checks on both to prove it.' }
    case 'css-skill':
      return { title: 'CSS skill: find out why a style is not applied | uispace', description: 'A free agent skill that asks the browser which CSS rule wins and why, fixes ignored Tailwind classes and library clashes without !important, and proves nothing else changed.' }
    case 'package-sizes':
      return { title: 'Package sizes | uispace', description: 'How big the uispace packages are to install, what each component adds to your bundle once tree-shaken, and the engines React, Vue, Svelte, Solid, Angular and Web Components apps share.' }
    case 'compatibility':
      return { title: 'Compatibility | uispace', description: 'Every release installed into new and existing React, Next.js, Vue, Nuxt, SvelteKit, Solid, Angular and Web Components projects with the shadcn CLIs, then built and rendered: the results, versions and workarounds.' }
    case 'accessibility':
      return { title: 'Accessibility | uispace', description: 'Keyboard maps, visible focus, ARIA roles, reduced motion and contrast in both schemes, for every uispace component.' }
    case 'cli':
      return { title: 'CLI | uispace', description: 'Add uispace components, blocks and templates with the shadcn CLI: components.json, add, flags, what gets installed and monorepos.' }
    case 'dark-mode':
      return { title: 'Dark mode | uispace', description: 'Follow the system, let people choose with useDark and data-us-scheme, and avoid a flash of the wrong colours on load.' }
    case 'sound':
      return { title: 'Sound for UI components | uispace', description: 'Interface sounds for React, Vue, Svelte, Solid, Angular and Web Components in one call: three packs, no audio files, under 4 kB, and only uispace components are heard.' }
    case 'utilities':
      return { title: 'Utilities | uispace', description: 'useMagicKeys, useHotkey, useElementSize, useScroll, useSpring, useInertia, useLocalStorage, useDark and more, the same in React, Vue, Svelte, Solid, Angular and Web Components.' }
    case 'util':
      return (await import('./docs-utils')).utilMeta(route.slug) ?? NOT_FOUND
    case 'guides':
    case 'guide':
      return (await import('./docs-howto')).guideMeta(route.page === 'guide' ? route.slug : undefined) ?? NOT_FOUND
    case 'forms':
      return { title: 'Forms | uispace', description: 'Live forms in React, Vue, Svelte, Solid, Angular and Web Components: plain, and with React Hook Form, TanStack Form, Formik, Conform, VeeValidate, Regle, Superforms, Formisch and Angular forms.' }
    case 'registry':
      return { title: 'Registry | uispace', description: 'uispace as data: shadcn registry items, per-framework JSON and an MCP server, generated from the same specs.' }
    case 'llms-txt':
      return { title: 'llms.txt | uispace', description: 'A plain-text index of every uispace item for language models, with each page as Markdown.' }
    case 'changelog':
      return { title: 'Changelog | uispace', description: 'What changed in uispace, day by day, with every new component shown the day it arrived.' }
    case 'ai':
      return { title: 'Using with AI | uispace', description: 'Add uispace components with your AI coding agent: a remote MCP server, Copy for AI on every page, a shadcn-compatible registry and llms.txt.' }
    case 'pricing':
      return { title: 'Pricing | uispace', description: 'Free MIT core; Pro adds 90 WebGL and Three.js scenes and 40 page templates built on them, for $99 once.' }
    case 'missing':
      return NOT_FOUND
  }
  return PRO
    ? { title: 'uispace · Animated UI for every framework', description: `${count} animated components, blocks and WebGL scenes for React, Vue, Svelte, Solid, Angular and Web Components. Copy them in and make them yours.` }
    : { title: 'uispace · Animated UI for every framework', description: `${count} animated components and blocks for React, Vue, Svelte, Solid, Angular and Web Components. Open source: copy them in and make them yours.` }
}

/** A uispace segmented control (UI SDK's, styled and animated by @uispace/theme): the site uses
 *  the same primitives it documents. Each item keeps a data attribute for the page script. */
export const seg = (label: string, attr: string, items: [value: string, text: string, ic?: IconName][], value = items[0][0], cls = '') =>
  `<ui-segmented-control class="seg${cls ? ` ${cls}` : ''}" data-slot="segmented-control" aria-label="${label}" default-value="${value}"><ui-segmented-control-indicator data-slot="segmented-control-indicator"></ui-segmented-control-indicator>${items
    .map(([v, text, ic]) => `<ui-segmented-control-item value="${v}" data-${attr}="${v}" data-slot="segmented-control-item"${v === value ? ' data-checked' : ' data-unchecked'}>${ic ? icon(ic) : ''}<span>${text}</span></ui-segmented-control-item>`)
    .join('')}</ui-segmented-control>`

// ---------------------------------------------------------------- framework switch

export const FW_COLORS: Record<string, string> = { react: '#58c4dc', vue: '#42b883', svelte: '#ff3e00', solid: '#4f88c6', angular: '#e23237', web: '#e0b63e' }

/** The framework picker: uispace's own select (UI SDK's, drawn and animated by @uispace/theme).
 *  One choice for the whole site; the script marks the visitor's (remembered) framework. */
export const fwSwitch = (label = 'Framework') =>
  `<ui-select class="fw-select" data-slot="select" data-fw-select default-value="react" aria-label="${label}">
    <ui-select-trigger><button type="button" class="fw-trigger" data-slot="select-trigger" aria-label="${label}">
      <span class="fw-logo" data-fw-logo style="--fw:${FW_COLORS.react}">${fwMark('react')}</span><span data-fw-label>React</span>
    </button></ui-select-trigger>
    <ui-select-content class="fw-menu" data-slot="select-content" hidden>${Object.entries(FRAMEWORK_LABELS)
      .map(([id, name]) => `<ui-select-item value="${id}" data-fw="${id}" data-color="${FW_COLORS[id]}"><span class="fw-logo" style="--fw:${FW_COLORS[id]}">${fwMark(id)}</span><span>${id === 'web' ? 'Web Components' : name}</span><ui-select-item-indicator>${icon('check', 'check')}</ui-select-item-indicator></ui-select-item>`)
      .join('')}</ui-select-content>
  </ui-select>`

/** The six framework marks in a row, each in its colour. */
export const fwMarks = (cls = 'fw-row-marks') =>
  `<span class="${cls}" title="React, Vue, Svelte, Solid, Angular, Web Components">${Object.keys(FRAMEWORK_LABELS)
    .map((id) => `<span class="fw-logo" style="--fw:${FW_COLORS[id]}">${fwMark(id)}</span>`)
    .join('')}</span>`

const KIND_ICON: Record<Kind, IconName> = { chart: 'chart', map: 'map', template: 'template', block: 'block', ui: 'ui', three: 'three', webgl: 'webgl', animated: 'animated', primitive: 'primitive' }
export const kindIcon = (k: Kind) => icon(KIND_ICON[k])

// ---------------------------------------------------------------- cards

// Blocks and templates are whole desktop layouts: their cards show a screenshot (light and dark,
// made by `pnpm shots`) instead of mounting the page, so a grid of them stays light on a phone.
const shot = (e: Entry) => `<div class="card-preview card-shot" inert>${(['light', 'dark'] as const).map((s) => `<img class="shot-${s}" src="/shots/${e.slug}-${s}.webp" srcset="${smallPicture(e, s)} 640w, /shots/${e.slug}-${s}.webp 1280w" sizes="(max-width: 767px) 84vw, (max-width: 1200px) 624px, 480px" alt="" loading="lazy" decoding="async" width="1280" height="880">`).join('')}</div>`

// Components show a picture too (pnpm shots): the demo at its own size, cropped round what it
// draws, on a transparent background, so it sits on the card in either theme without being
// squeezed into the card's width.
const pic = (e: Entry) => `<div class="card-preview card-pic" inert style="--pw:${e.pic![0]};--ar:${(e.pic![0] / e.pic![1]).toFixed(4)}">${(['light', 'dark'] as const).map((s) => `<img class="shot-${s}" ${pictureWidth(e) > 800 ? `srcset="${smallPicture(e, s)} 640w, /shots/${e.slug}-${s}.webp ${pictureWidth(e)}w" sizes="min(${e.pic![0]}px, 84vw)"` : `srcset="/shots/${e.slug}-${s}.webp 2x"`} alt="" loading="lazy" decoding="async" width="${e.pic![0]}" height="${e.pic![1]}">`).join('')}</div>`

export function card(e: Entry) {
  return `<a class="card" href="${href.detail(e.slug)}" data-slug="${e.slug}" data-kind="${e.kind}">
    <div class="card-frame">${e.kind === 'block' || e.kind === 'template' ? shot(e) : e.pic ? pic(e) : `<div class="card-preview" data-preview="${e.slug}" inert><span class="card-loading" aria-hidden="true"></span></div>`}</div>
    <div class="card-meta">
      <span class="card-title">${esc(e.title)}</span>
      ${PRO ? `<i class="${e.pro ? 'tag-pro' : 'tag-free'}" data-slot="badge" data-variant="${e.pro ? 'warning' : 'success'}">${e.pro ? 'PRO' : 'FREE'}</i>` : ''}
    </div>
    <div class="card-tags"><span class="tag-kind">${kindIcon(e.kind)}${e.category ?? kindOf(e.kind).label}</span></div>
  </a>`
}

const grid = (list: Entry[]) => `<div class="grid">${list.map(card).join('')}</div>`

// ---------------------------------------------------------------- browse

export function browse(catalog: Entry[], route: Extract<Route, { page: 'browse' }>) {
  const chips = `<nav class="chips" aria-label="Categories">
    <a class="chip" data-slot="button" data-variant="ghost" data-size="sm" href="/"${!route.kind ? ' aria-current="page"' : ''}>${icon('browse')}All</a>
    ${KINDS.map((k) => `<a class="chip" data-slot="button" data-variant="ghost" data-size="sm" href="${href.browse(k.id)}"${route.kind === k.id ? ' aria-current="page"' : ''}>${kindIcon(k.id)}${k.label}</a>`).join('')}
  </nav>`
  const search = `<div class="browse-tools">
    <label class="field-search" data-slot="input-group"><span data-slot="input-group-addon" data-side="start">${icon('search', 'search-icon')}</span><input data-slot="input" id="browse-search" type="search" placeholder="${route.kind ? `Search ${catalog.filter((c) => c.kind === route.kind).length} ${esc(kindOf(route.kind).label.toLowerCase())}` : `Search all ${catalog.length}`}" value="${esc(route.q ?? '')}" autocomplete="off"></label>
    ${seg('Sort', 'sort', [['recent', 'Recent', 'clock'], ['az', 'A–Z', 'az']])}
  </div>`
  const head = route.kind
    ? `<h1 class="with-icon"><span class="h-icon">${kindIcon(route.kind)}</span>${kindOf(route.kind).label}</h1><p class="lede">${kindOf(route.kind).blurb} ${catalog.filter((c) => c.kind === route.kind).length} ${route.kind === 'block' ? 'blocks' : route.kind === 'template' ? 'pages' : 'components'}, each in React, Vue, Svelte, Solid, Angular and Web Components.</p>`
    : hero(catalog)
  // Blocks: one wide grid in the order a page reads, with a filter per category.
  const READS = ['Banner', 'Navbar', 'Hero', 'Logos', 'Features', 'Stats', 'Testimonials', 'Pricing', 'Commerce', 'FAQ', 'Team', 'Careers', 'Blog', 'Resources', 'Media', 'Events', 'Changelog', 'Integrations', 'Onboarding', 'Dashboard', 'Maps', 'Application', 'Settings', 'Status', 'Contact', 'CTA', 'Login', 'Error', 'Footer']
  const byCategory = (list: Entry[]) => {
    // A category not placed above still shows, after the rest.
    const ORDER = [...READS, ...new Set(list.map((e) => e.category ?? '').filter((c) => c && !READS.includes(c)))]
    const sorted = [...list].sort((a, b) => ORDER.indexOf(a.category ?? '') - ORDER.indexOf(b.category ?? '') || a.title.localeCompare(b.title))
    const cats = ORDER.filter((c) => list.some((e) => e.category === c))
    return `<nav class="chips block-cats" aria-label="Block categories"><button type="button" class="chip" data-slot="button" data-variant="ghost" data-size="sm" data-block-cat="" aria-current="page">All ${list.length}</button>${cats.map((c) => `<button type="button" class="chip" data-slot="button" data-variant="ghost" data-size="sm" data-block-cat="${esc(c)}">${esc(c)} <small>${list.filter((e) => e.category === c).length}</small></button>`).join('')}</nav><div class="grid blocks">${sorted.map(card).join('')}</div>`
  }
  const body = route.kind === 'block'
    ? byCategory(catalog.filter((c) => c.kind === 'block'))
    : route.kind === 'template'
    ? `<div class="grid blocks">${catalog.filter((c) => c.kind === 'template').map(card).join('')}</div>`
    : route.kind
    ? grid(catalog.filter((c) => c.kind === route.kind))
    : KINDS.map((k) => {
        const items = catalog.filter((c) => c.kind === k.id)
        return `<section class="shelf"><header class="shelf-head"><h2>${kindIcon(k.id)}${k.latest}</h2><a href="${href.browse(k.id)}">View all ${items.length}${icon('arrow')}</a></header>${k.id === 'block' || k.id === 'template' ? `<div class="grid blocks">${items.slice(0, 4).map(card).join('')}</div>` : grid(items.slice(0, 4))}</section>`
      }).join('')
  return `<div class="page browse">
    <header class="page-head">${head}<div class="head-row">${chips}${search}</div></header>
    <div id="browse-body" data-mode="${route.kind ? 'kind' : 'shelves'}">${body}</div>
    <div id="browse-results" hidden></div>
  </div>`
}

// ---------------------------------------------------------------- home hero

/** Where each framework's tile sits around the headline (% of the hero), its size and when it
 *  builds. The label is the same component's file in that framework. */
const HERO_TILES: { id: string; file: string; x: number; y: number; size: number; at: number }[] = [
  { id: 'react', file: 'Button.tsx', x: 9, y: 20, size: 116, at: 0.15 },
  { id: 'vue', file: 'Button.vue', x: 50, y: 0, size: 100, at: 0.45 },
  { id: 'svelte', file: 'Button.svelte', x: 91, y: 22, size: 112, at: 0.3 },
  { id: 'solid', file: 'Button.jsx', x: 10, y: 80, size: 100, at: 0.6 },
  { id: 'angular', file: 'button.component.ts', x: 50, y: 100, size: 92, at: 0.9 },
  { id: 'web', file: 'us-button.ts', x: 88, y: 80, size: 96, at: 0.75 },
]

/** The hero badge's counts, from the catalogue: what is a component, a block and a page template. */
const heroCounts = (catalog: Entry[]) => {
  const n = (f: (e: Entry) => boolean) => catalog.filter(f).length
  return `<span><b>${n((e) => e.kind !== 'block' && e.kind !== 'template')}</b> components · <b>${n((e) => e.kind === 'block' || e.kind === 'template')}</b> blocks · open source</span>`
}

/** The home page's top: six framework tiles that draw in as blueprints and build into their
 *  logos around the headline, and double as the site's framework picker: the chosen one is lit
 *  (from <html data-fw>, set before first paint) and choosing another switches every preview.
 *  Under each tile is how many people picked it, and a pick sends a wave across the page
 *  (hero-picks.ts; without it the tiles still pick).
 *  The build-in is pure CSS (site.css, "home hero"), so it runs before any script and reserves
 *  its height; under reduced motion the tiles are simply there. */
const hero = (catalog: Entry[]) => `<div class="hero-wrap"><section class="hero" aria-labelledby="hero-title">
    <div class="hero-tiles" role="group" aria-label="Framework for previews and code">${HERO_TILES.map((t, i) => `
      <button type="button" class="ht" data-fw-pick="${t.id}" aria-pressed="false" aria-label="${t.id === 'web' ? 'Web Components' : FRAMEWORK_LABELS[t.id as keyof typeof FRAMEWORK_LABELS]}" style="--x:${t.x}%;--y:${t.y}%;--size:${t.size}px;--at:${t.at}s;--fw:${FW_COLORS[t.id]};--float:${(5.2 + i * 0.7).toFixed(1)}s">
        <span class="ht-frame"><span class="ht-tile"><span class="ht-logo"><span class="ht-turn">${fwMark(t.id)}</span></span></span></span>
        <span class="ht-count"><b class="ht-n"></b> <span class="ht-unit">picks</span></span>
      </button>`).join('')}
    </div>
    <div class="hero-copy">
      <p class="hero-badge">${heroCounts(catalog)}</p>
      <h1 id="hero-title">${'Animated UI for every framework'.split(' ').map((w) => `<span class="hero-w">${w}</span>`).join(' ')}</h1>
      <p class="hero-lede">Components and blocks for React, Vue, Svelte, Solid, Angular and Web Components. Copy them in and make them yours.</p>
      <p class="hero-actions"><a data-slot="button" data-variant="solid" data-size="lg" href="/installation/" data-hq-event="hero_get_started">${icon('install')}Get started</a><a data-slot="button" data-size="lg" href="#browse-body" data-hq-event="hero_browse">${icon('browse')}Browse components</a></p>
    </div>
  </section></div>`

// ---------------------------------------------------------------- detail

export const table = (head: string[], rows: string[][], cls = '') =>
  `<div class="api-table${cls ? ` ${cls}` : ''}"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

/** Inline docs text: `code`, **bold**, [[slug]] component links and [text](url) links. */
function inline(text: string, catalog: Entry[]) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[\[([\w-]+)\]\]/g, (_, slug) => {
      const c = catalog.find((x) => x.slug === slug)
      return c ? `<a href="${href.detail(slug)}">${esc(c.title)}</a>` : slug
    })
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="$2">$1</a>')
}

const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const LANG: Record<string, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
/** One code block per framework; CSS shows the chosen one (no script needed). */
const fwCode = (code: Record<string, string>, label: (f: string) => string) =>
  FWS.filter((f) => code[f])
    .map((f) => `<div class="snippet" data-fw-code="${f}"><div class="snippet-head"><span>${icon('file')}${esc(label(f))}</span><button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-text="${esc(code[f])}">${icon('copy')}<span>Copy</span></button></div><pre class="code" tabindex="0"><code>${esc(code[f])}</code></pre></div>`)
    .join('')

const PMS: [string, string][] = [['pnpm', 'pnpm add'], ['npm', 'npm install'], ['yarn', 'yarn add'], ['bun', 'bun add']]
function installBlock(d: Doc) {
  const cmds = PMS.map(([pm, cmd]) =>
    FWS.map((f) => `<pre class="code" data-pm-code="${pm}" data-fw-code="${f}"${pm === 'pnpm' ? '' : ' hidden'}><code>${esc(`${cmd} ${d.install[f].join(' ')}`)}</code></pre>`).join(''),
  ).join('')
  return `<div class="snippet install">
    <div class="snippet-head">${seg('Package manager', 'pm', PMS.map(([pm]) => [pm, pm] as [string, string]), PMS[0][0], 'pm-tabs')}<button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-install>${icon('copy')}<span>Copy</span></button></div>
    ${cmds}
  </div>`
}

// ---------------------------------------------------------------- shadcn CLI install
// React, Vue and Svelte install through the shadcn CLIs from uispace's registries (shadcn.mjs);
// Solid, Angular and Web Components copy by hand until uispace's own CLI.
export const CLI_FWS = ['react', 'vue', 'svelte']
const RUNNERS: [string, string][] = [['pnpm', 'pnpm dlx'], ['npm', 'npx'], ['yarn', 'yarn dlx'], ['bun', 'bunx --bun']]
const CLI_NAME: Record<string, string> = { react: 'shadcn', vue: 'shadcn-vue', svelte: 'shadcn-svelte' }
/** The registry's URL template, for components.json "registries". */
export const registryUrl = (f: string, name = '{name}') => `${SITE}/r/${f === 'react' ? '' : `shadcn-${f}/`}${name}.json`
/** shadcn-svelte has no `@namespace` names yet, so Svelte installs by URL. */
export const cliCommand = (f: string, runner: string, slug: string) => `${runner} ${CLI_NAME[f]}@latest add ${f === 'svelte' ? registryUrl(f, slug) : `@uispace/${slug}`}`
export const registriesJson = (f: string) => `"registries": {\n  "@uispace": "${registryUrl(f)}"\n}`

function cliBlock(slug: string) {
  const cmds = RUNNERS.map(([pm, runner]) =>
    CLI_FWS.map((f) => `<pre class="code" data-pm-code="${pm}" data-fw-code="${f}"${pm === 'pnpm' ? '' : ' hidden'}><code>${esc(cliCommand(f, runner, slug))}</code></pre>`).join(''),
  ).join('')
  const setup = CLI_FWS.map((f) => f === 'svelte'
    ? `<p class="install-note" data-fw-code="svelte">Installs with the shadcn-svelte CLI from uispace’s registry, with the theme and packages. It asks before adding the theme’s import to your CSS.</p>`
    : `<p class="install-note" data-fw-code="${f}">Adds the component to <code>components/uispace/</code>, with the theme and packages. First time? Add uispace to <code>components.json</code> once: <button type="button" class="link-btn" data-copy-text="${esc(registriesJson(f))}">copy the registries entry</button>, or see <a href="/installation/#cli">Installation</a>.</p>`).join('')
  return `<div class="snippet install">
    <div class="snippet-head">${seg('Package manager', 'pm', RUNNERS.map(([pm]) => [pm, pm] as [string, string]), RUNNERS[0][0], 'pm-tabs')}<button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-install>${icon('copy')}<span>Copy</span></button></div>
    ${cmds}
  </div>${setup}`
}

/** Installation: the CLI and the manual steps, switched; frameworks without a CLI see the steps. */
function installWays(slug: string, manual: string, cli: boolean) {
  if (!cli) return manual
  return `<div class="install-ways" data-install-way="cli">
    ${seg('Install with', 'install-way', [['cli', 'CLI', 'terminal'], ['manual', 'Manual', 'file']], 'cli', 'install-way-tabs')}
    <div class="install-cli">${cliBlock(slug)}</div>
    <div class="install-manual">${manual}</div>
    <p class="install-note install-soon">A uispace CLI for Solid, Angular and Web Components is on the way. For now, copy it in with these steps.</p>
  </div>`
}

/** The anatomy drawing (scripts/anatomy.mjs draws it; anatomy.ts loads it): a wireframe of the
 *  component with each part labelled beside it. Its shape is reserved from the start. */
const anatomyMap = (slug: string, [w, h]: [number, number]) => `<div class="drafted anatomy-wrap">
  <figure class="anatomy-map" data-anatomy-src="/anatomy/${slug}.svg">
    <div class="anatomy-art" style="aspect-ratio: ${w} / ${h}; max-width: ${Math.round(w * 1.15)}px"></div>
  </figure>
  <ol class="anatomy-legend" aria-hidden="true"></ol>
</div>`

/** The anatomy as nested boxes: one box per part, lists and conditions marked. */
function anatomyDiagram(nodes: AnatomyNode[]): string {
  return nodes
    .map((n) => {
      if (n.user) return `<div class="anat user">${icon('slots')}<span>${n.user === 'default' ? 'your content' : `${n.user} slot`}</span>${n.arg ? '<i>receives item</i>' : ''}</div>`
      const badges = [n.repeat && '<i>each</i>', n.cond && '<i>if</i>', (n.count ?? 1) > 1 && `<i>×${n.count}</i>`].filter(Boolean).join('')
      return `<div class="anat${n.children.length ? '' : ' leaf'}"><div class="anat-label"><code>${esc(n.slot ?? '')}</code>${n.tag ? `<small>&lt;${n.tag}&gt;</small>` : ''}${badges}</div>${n.children.length ? `<div class="anat-kids">${anatomyDiagram(n.children)}</div>` : ''}</div>`
    })
    .join('')
}

// A block's stage keeps the block's shape (its height at 1280px, scaled with the width) until the
// live block mounts and fitDesktop sets the real height, so nothing below it jumps.
const reserve = (e: Entry) => (e.kind === 'block' && e.h ? ` style="--ar: 1280 / ${e.h}${e.hm ? `; --hm: ${e.hm}px` : ''}"` : '')

const demoBlock = (id: string, kind: Kind, h?: number) =>
  `<div class="drafted"><div class="demo" data-demo="${id}" data-kind="${kind}">
    <div class="demo-bar">${seg('View', 'demo-view', [['preview', 'Preview', 'eye'], ['code', 'Code', 'code']])}<a class="demo-open" href="${href.preview(id)}" target="_blank" rel="noopener" data-demo-open>${icon('expand')}<span>Full screen</span></a></div>
    <div class="stage-preview demo-preview" data-demo-stage${kind === 'block' && h ? ` style="--ar: 1280 / ${h}"` : ''}><span class="card-loading" aria-hidden="true"></span></div>
    <div class="stage-code demo-code" hidden><pre class="code"><code data-demo-code>Loading…</code></pre></div>
  </div></div>`

type TocItem = { id: string; label: string; kids?: { id: string; label: string }[] }
const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** The frameworks a component can be read in, each at its own address; the one showing is lit. */
const fwRow = (e: Entry) => `<nav class="fw-row" aria-label="${esc(e.title)} in each framework">${FWS.map((f) => `<a href="/${fwSegment(f)}/${e.slug}/" data-fw-row="${f}"><span class="fw-logo" data-lit style="--fw:${FW_COLORS[f]}">${fwMark(f)}</span><span>${FRAMEWORK_LABELS[f]}</span></a>`).join('')}</nav>`

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
/** An event as each framework writes it. */
const EVENT: Record<string, (n: string) => string> = {
  react: (n) => `on${n[0].toUpperCase()}${n.slice(1)}`, solid: (n) => `on${n[0].toUpperCase()}${n.slice(1)}`,
  vue: (n) => `@${kebab(n)}`, svelte: (n) => `on${n.toLowerCase()}`, angular: (n) => `(${n})`, web: (n) => n.toLowerCase(),
}
/** What using it is like in one framework: the file, how props and events are written, where it runs. */
function inFramework(e: Entry, d: Doc, f: string, file: string) {
  const c = (t: string) => `<code>${esc(t)}</code>`
  const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`)
  const prop = d.props.find((p) => p.required) ?? d.props[0]
  const KIND: Record<string, string> = { react: 'a typed function component, marked <code>\'use client\'</code>', vue: 'a <code>&lt;script setup&gt;</code> single-file component with typed props and emits', svelte: 'a Svelte 5 component with typed props', solid: 'a typed Solid component, for Solid 2', angular: `a standalone component you add to <code>imports</code>, used as ${c(`<us-${e.slug}>`)}`, web: `a custom element: call its define function once, then use ${c(`<us-${e.slug}>`)}` }
  const RUNS: Record<string, string> = { react: 'It works in Next.js, React Router, TanStack Start and Vite.', vue: 'It works in Nuxt and Vite, and renders on the server.', svelte: 'It works in SvelteKit and Vite, and renders on the server.', solid: 'It works in SolidStart and Vite.', angular: 'It mounts after the first render, so it works with Angular SSR.', web: 'It works in plain HTML, Astro, Lit, Rails or Laravel, with no framework on the page.' }
  if (e.kind === 'primitive') return `In ${FRAMEWORK_NAMES[f]}, the parts come from ${c(`@ui-sdk/${f}`)} and the look from ${c('@uispace/theme')}. ${RUNS[f]}`
  const bind: Record<string, (n: string) => string> = { react: (n) => `${n}={…}`, solid: (n) => `${n}={…}`, svelte: (n) => `${n}={…}`, vue: (n) => `:${kebab(n)}="…"`, angular: (n) => `[${n}]="…"`, web: (n) => `element.${n} = …` }
  const events = d.events.slice(0, 3).map((v) => c(EVENT[f](v.name)))
  return `In ${FRAMEWORK_NAMES[f]}, ${esc(lowerFirst(e.title))} is one file, ${c(file)}: ${KIND[f]}.${prop ? ` Pass its data with ${c(bind[f](prop.name))}${events.length ? ` and listen with ${list(events)}` : ''}.` : ''} ${RUNS[f]}`
}

export function detail(catalog: Entry[], slug: string, d?: Doc, fw?: string) {
  const e = catalog.find((c) => c.slug === slug)
  if (!e) return missing()
  const k = kindOf(e.kind)
  const siblings = catalog.filter((c) => c.kind === e.kind)
  const at = siblings.findIndex((c) => c.slug === slug)
  const prev = siblings[(at - 1 + siblings.length) % siblings.length]
  const next = siblings[(at + 1) % siblings.length]
  const find = (s: string) => catalog.find((c) => c.slug === s)
  const pairs = (d?.pairs ?? []).map(find).filter(Boolean) as Entry[]
  const relatedList = ((d?.related.length ? d.related.map(find) : siblings.filter((c) => c.slug !== slug).slice(Math.max(0, at - 3), Math.max(0, at - 3) + 7).filter((c) => c.slug !== slug)).filter(Boolean) as Entry[]).slice(0, 6)
  const toc: TocItem[] = []
  const sections: string[] = []
  const section = (id: string, label: string, ic: IconName, body: string, kids?: TocItem['kids']) => {
    toc.push({ id, label, kids })
    sections.push(`<section class="doc-section" id="${id}"><h2><a href="#${id}">${icon(ic)}${label}</a></h2>${body}</section>`)
  }
  if (d && e.kind === 'template') {
    const blocks = (e.blocks ?? []).filter((b, i, l) => l.indexOf(b) === i).map(find).filter(Boolean) as Entry[]
    const scenes = (e.scenes ?? []).map(find).filter(Boolean) as Entry[]
    section('installation', 'Installation', 'install', installWays(slug, `
      ${installBlock(d)}
      <ol class="mini-steps">
        <li><b>Install the packages</b> above and load the theme once, from your global stylesheet: <code>@import "@uispace/theme";</code>${scenes.length ? ` and <code>@import "@uispace/scenes/styles.css";</code>${scenes.some((s) => s.pro) ? ` (plus <code>"@uispace/pro/styles.css"</code>)` : ''}` : ''}.</li>
        <li><b>Copy the ${blocks.length} blocks</b> below into <code>components/uispace/</code>; each block’s page has a Copy code button.</li>${scenes.length ? `
        <li><b>Add the ${scenes.length} scene${scenes.length > 1 ? 's' : ''}</b> behind the sections (<code>${scenes.some((s) => s.pro) ? '@uispace/pro' : '@uispace/scenes'}</code> and <code>three</code>) into <code>components/${scenes.some((s) => s.pro) ? 'uispace-pro' : 'uispace'}/</code>; each scene’s page has a Copy code button.</li>` : ''}
        <li><b>Copy the page</b> with <a href="#top" data-copy-source>Copy code</a>, and <b>the content file</b> beside it, then replace the sample copy with yours.</li>
      </ol>`, !e.pro))
    section('blocks-used', 'Blocks on this page', 'blocks', `<p class="section-lede">Top to bottom. Each one works on its own, so swap any of them for another block from the same category.</p><div class="grid blocks">${blocks.map(card).join('')}</div>`)
    if (scenes.length) section('scenes-used', 'Scenes behind it', 'gem', `<p class="section-lede">The scenes the sections sit on. They take the page’s accent colour, so they match the brand.</p><div class="grid">${scenes.map(card).join('')}</div>`)
    section('usage', 'Page', 'code', fwCode(d.usage, (f) => `${FRAMEWORK_LABELS[f]} · ${f === 'vue' ? 'Page.vue' : f === 'svelte' ? 'Page.svelte' : f === 'angular' ? 'page.component.ts' : f === 'web' ? 'page.ts' : 'Page.tsx'}`))
    if (d.content) section('content', 'Content', 'file', `<p class="section-lede">The sample copy the page imports, kept apart so you can change the words without touching the layout.</p>${codeBlock(d.content, 'content.ts')}`)
    const others = siblings.filter((c) => c.slug !== slug)
    if (others.length) section('related', 'More templates', 'template', `<div class="grid blocks">${others.slice(0, 4).map(card).join('')}</div>`)
  } else if (d) {
    const fileOf = (f: string) => (e.kind === 'primitive' ? `@ui-sdk/${f}` : `components/uispace/${slug}.${LANG[f] === 'tsx' ? 'tsx' : LANG[f]}`)
    section('installation', 'Installation', 'install', installWays(slug, `
      ${installBlock(d)}
      <ol class="mini-steps">
        <li><b>Install the packages</b> above${e.pro ? ' (Pro needs your licence; see <a href="/pricing/">pricing</a>)' : ''}.</li>
        <li><b>Load the theme once</b>, from your global stylesheet: <code>@import "@uispace/theme";</code>${e.pro ? ' and <code>@import "@uispace/pro/styles.css";</code>' : e.kind === 'three' || e.kind === 'webgl' ? ' and <code>@import "@uispace/scenes/styles.css";</code>' : ''}.</li>
        ${e.kind === 'primitive' ? '<li><b>Import the parts</b> from UI SDK, as in Usage below; the theme styles them by their <code>data-slot</code>, inside an element with <code>data-us</code> (on <code>&lt;html&gt;</code>: the whole page).</li>' : `<li><b>Copy the component</b> with <a href="#top" data-copy-source>Copy code</a> into <code data-fw-code-inline>${FWS.map((f) => `<span data-fw-code="${f}">${esc(fileOf(f))}</span>`).join('')}</code>.</li>`}
      </ol>`, !e.pro))
    section('anatomy', 'Anatomy', 'anatomy', `<p class="section-lede">Every part carries a <code>data-slot</code>, so you can style any of them with plain CSS.${d.anatomy.sdk ? ' The slot is the UI SDK part’s name in kebab case: the part you import in Usage below as <code>DialogContent</code> renders <code>data-slot="dialog-content"</code>.' : ''}</p>
      ${e.anat ? anatomyMap(slug, e.anat) : ''}
      <figure class="anatomy">${anatomyDiagram(d.anatomy.tree)}</figure>
      ${d.anatomy.code.html ? `<div class="snippet"><div class="snippet-head"><span>${icon('file')}Rendered parts</span></div><pre class="code" tabindex="0"><code>${esc(d.anatomy.code.html)}</code></pre></div>` : ''}`)
    section('usage', fw ? `Usage in ${FWS.map((f) => `<span data-fw-code="${f}">${FRAMEWORK_NAMES[f]}</span>`).join('')}` : 'Usage', 'code', FWS.map((f) => `<p class="section-lede" data-fw-code="${f}">${inFramework(e, d, f, fileOf(f))}</p>`).join('') + fwCode(d.usage, (f) => `${FRAMEWORK_LABELS[f]} · ${f === 'vue' ? 'App.vue' : f === 'svelte' ? 'App.svelte' : f === 'angular' ? 'app.component.ts' : f === 'web' ? 'main.ts' : 'App.tsx'}`))
    if (d.parts) section('parts', 'Parts', 'puzzle', `<p class="section-lede">The ${esc(e.title.toLowerCase())} also comes as parts, for when the ready-made layout isn’t the one you want. <code>${d.parts.list[0].name}</code> holds the behaviour; put the parts inside it in any order, wrap them in your own markup, put it in a popover, or leave a part out. Installing the component adds the part files beside it.</p>
      ${table(['Part', 'Content', 'What it does'], d.parts.list.map((p) => [`<code data-fw-name>${FWS.map((f) => `<span data-fw-code="${f}">${f === 'angular' || f === 'web' ? `&lt;${p.tag}&gt;` : p.name}</span>`).join('')}</code>`, p.content ? 'yes' : '<span class="muted">no</span>', inline(p.desc, catalog)]), 'props')}
      ${fwCode(d.parts.usage, (f) => `${FRAMEWORK_LABELS[f]} · ${f === 'vue' ? 'App.vue' : f === 'svelte' ? 'App.svelte' : f === 'angular' ? 'app.component.ts' : f === 'web' ? 'main.ts' : 'App.tsx'}`)}
      ${d.demos.some((v) => v.id.endsWith('--parts')) ? `<p class="section-lede">See <a href="#demo-your-own-layout">Your own layout</a> below for one running.</p>` : ''}`)
    section('accessibility', 'Accessibility', 'a11y', `<ul class="notes">${d.a11y.map((a) => `<li>${inline(a, catalog)}</li>`).join('')}</ul>${d.keys.length ? `<h3>${icon('keyboard')}Keyboard</h3>${table(['Key', 'Action'], d.keys.map(([key, act]) => [key.split(' / ').map((alt) => alt.split(' + ').map((x) => `<kbd data-slot="kbd">${esc(x)}</kbd>`).join(' + ')).join(' <span class="muted">/</span> '), inline(act, catalog)]), 'keys')}` : ''}`)
    if (d.demos.length) section('demos', 'Demos', 'play', d.demos.map((v) => `<div class="demo-item" id="demo-${slugId(v.name)}"><h3>${esc(v.name)}</h3>${v.text ? `<p>${inline(v.text, catalog)}</p>` : ''}${demoBlock(v.id, e.kind, e.h)}</div>`).join(''), d.demos.map((v) => ({ id: `demo-${slugId(v.name)}`, label: v.name })))
    if (d.faq.length) section('faq', 'FAQ', 'faq', `<ui-accordion class="faq" data-slot="accordion" default-value="q0">${d.faq.map(([q, a], i) => {
      // The parts' data-slot and state are written up front, so the theme styles them before
      // UI SDK upgrades the elements and nothing moves when it does.
      const st = i === 0 ? 'data-open=""' : 'data-closed=""'
      return `<ui-accordion-item value="q${i}" data-slot="accordion-item" ${st}><ui-accordion-header><h3 data-slot="accordion-header" ${st}><ui-accordion-trigger><button type="button" data-slot="accordion-trigger" ${st} aria-expanded="${i === 0}">${inline(q, catalog)}${icon('chevron', 'faq-chevron')}</button></ui-accordion-trigger></h3></ui-accordion-header><ui-accordion-panel data-slot="accordion-panel"${i === 0 ? ' data-open=""' : ' hidden'}>${a.split('\n\n').map((p) => `<p>${inline(p, catalog)}</p>`).join('')}</ui-accordion-panel></ui-accordion-item>`
    }).join('')}</ui-accordion>`)
    const api: string[] = []
    const apiKids: { id: string; label: string }[] = []
    const sub = (id: string, label: string, ic: IconName, body: string) => {
      apiKids.push({ id, label })
      api.push(`<h3 id="${id}">${icon(ic)}${label}</h3>${body}`)
    }
    if (e.kind === 'primitive') sub('api-ui-sdk', 'UI SDK parts', 'blocks', `<p class="section-lede">Props, events and data attributes are UI SDK’s; see its reference for each part. uispace adds only the theme.</p><p><a data-slot="button" href="https://ui-sdk.dev" rel="noopener">${icon('docs')}UI SDK reference</a></p>`)
    if (d.props.length) sub('api-props', 'Props', 'props', table(['Prop', 'Type', 'Default', 'What it does'], d.props.map((p) => [`<code>${p.name}</code>${p.required ? '<i class="req">required</i>' : ''}`, `<code>${esc(p.type)}</code>`, p.default ? `<code class="dflt">${esc(p.default)}</code>` : '<span class="muted">—</span>', inline(p.desc, catalog)]), 'props'))
    if (d.events.length) sub('api-events', 'Events', 'events', table(['Event', 'Payload', 'When'], d.events.map((v) => [`<code>${v.name}</code>`, `<code>${esc(v.type)}</code>`, inline(v.desc, catalog)]), 'props'))
    if (d.slots.length) sub('api-slots', 'Slots', 'slots', table(['Slot', 'Receives', 'What goes there'], d.slots.map((s) => [`<code>${s.name}</code>`, s.receives ? `<code>${esc(s.receives)}</code>` : '<span class="muted">content</span>', inline(s.desc, catalog)]), 'props'))
    if (d.dataAttrs.length) sub('api-data-attributes', 'Data attributes', 'attrs', table(['Attribute', 'On', 'Values'], d.dataAttrs.map((a) => [`<code>${a.attr}</code>`, a.part ? `<code class="part">${a.part}</code>` : '<span class="muted">root</span>', a.values.map((v) => `<code class="dflt">${esc(v)}</code>`).join(' ')])))
    if (d.cssVars.length) sub('api-css-variables', 'CSS variables', 'vars', table(['Variable', 'On', 'Type', 'Default', 'What it does'], d.cssVars.map((v) => [`<code>${v.name}</code>`, v.part ? `<code class="part">${v.part}</code>` : '<span class="muted">—</span>', `<span class="muted">${v.type}</span>`, v.default ? `<code class="dflt">${esc(v.default)}</code>` : '<span class="muted">—</span>', v.desc ? inline(v.desc, catalog) : v.setBy === 'component' ? '<span class="muted">Set by the component</span>' : '<span class="muted">Override in your CSS</span>'])))
    if (d.controller) {
      const c = d.controller, opts = d.props.filter((p) => p.required).map((p) => p.name)
      const use = `import { ${c.create} } from '${c.from}'\n\nconst controller = ${c.create}({ ${opts.length ? `${opts.join(', ')} ` : ''}})${d.events[0] ? ` // the props above, and ${`on${d.events[0].name[0].toUpperCase()}${d.events[0].name.slice(1)}`}` : ' // the props above'}\ncontroller.mount(root)${c.state.length ? '\nconst stop = controller.subscribe(() => draw(controller.getState()))' : ''}\n\n// When it goes away\n${c.state.length ? 'stop()\n' : ''}controller.destroy()`
      sub('api-controller', 'Controller', 'command', `<p class="section-lede">The behaviour, with no framework in it. Your copied file already does this; use it yourself for <a href="/customization/#own-markup">markup of your own</a>.${c.setters.length ? ` Each prop also has a setter, such as <code>${c.setters[0]}</code>.` : ''}</p>${codeBlock(use, `${e.slug}.ts`)}${c.actions.length ? table(['Action', 'Takes', 'What it does'], c.actions.map((a) => [`<code>${a.name}</code>`, `<code>${esc(a.sig)}</code>`, inline(a.text, catalog)]), 'props') : ''}${c.state.length ? `<details class="api-state"><summary>${icon('chevron')}What <code>getState()</code> gives you: ${c.state.length} ${c.state.length === 1 ? 'field' : 'fields'}</summary>${table(['Field', 'Type'], c.state.map((s) => [`<code>${s.name}</code>`, `<code>${esc(s.type)}</code>${s.text ? `<br><span class="muted">${inline(s.text, catalog)}</span>` : ''}`]))}</details>` : ''}`)
    }
    if (d.functions.length) sub('api-functions', 'Functions', 'braces', `<p class="section-lede">Plain functions from the same package. They need no framework, and most run on a server too.</p>${d.functions.map((f) => `<div class="fn-doc" id="fn-${f.name.split(',')[0]}">
        <h4><code>${esc(f.name)}</code></h4><code class="fn-sig">${esc(f.sig)}</code>
        <p>${inline(f.text, catalog)}</p>
        ${codeBlock(f.code, `${e.slug}.ts`)}
        ${f.pictures.length ? `<div class="fn-pictures">${f.pictures.map((x) => `<figure><img src="${esc(x.src)}" alt="${esc(x.alt)}" width="72" height="72" decoding="async"><figcaption>${esc(x.label)}</figcaption></figure>`).join('')}</div>` : ''}
      </div>`).join('')}`)
    if (api.length) section('api-reference', 'API Reference', 'braces', api.join(''), apiKids)
    if (pairs.length) section('with-other-components', 'With other components', 'puzzle', `<p class="section-lede">Components that work well alongside ${esc(e.title.toLowerCase())}.</p>${grid(pairs)}`)
    if (relatedList.length) section('related', 'Related', 'blocks', `${grid(relatedList)}<p class="all-link"><a href="${href.browse(e.kind)}">All ${siblings.length} ${k.label}${icon('arrow')}</a></p>`)
  }
  const tocHtml = toc.length
    ? `<aside class="toc" aria-label="On this page"><p class="toc-title">${icon('steps')}On this page</p><nav><span class="toc-marker" aria-hidden="true"></span>${toc
        .map((t) => (t.kids?.length ? `<details class="toc-group"${t.id === 'demos' ? ' open' : ''}><summary><a href="#${t.id}" data-toc="${t.id}">${t.label}</a><small>${t.kids.length}</small>${icon('chevron')}</summary>${t.kids.map((c) => `<a class="toc-sub" href="#${c.id}" data-toc="${c.id}">${esc(c.label)}</a>`).join('')}</details>` : `<a href="#${t.id}" data-toc="${t.id}">${t.label}</a>`))
        .join('')}</nav>${sponsorCard()}</aside>`
    : ''
  return `<div class="page detail" data-slug="${e.slug}" data-pro="${e.pro}" data-kind="${e.kind}">
    <div class="detail-main" id="top">
    <header class="detail-head">
      <div class="detail-copy">
        <div class="eyebrow"><a class="kind-link" href="${href.browse(e.kind)}">${kindIcon(e.kind)}${k.label}</a>${e.category ? `<span class="based">${esc(e.category)}</span>` : ''}${e.pro ? `<span class="tag-pro" data-slot="badge" data-variant="warning">${icon('gem')}PRO</span>` : `<span class="tag-free" data-slot="badge" data-variant="success">${PRO ? 'FREE · MIT' : 'MIT'}</span>`}${d ? `<span class="based">Built on ${esc(d.based)}</span>` : ''}</div>
        <h1>${fw ? FWS.map((f) => `<span data-fw-code="${f}">${FRAMEWORK_NAMES[f]} </span>`).join('') : ''}${esc(e.title)}</h1>
        <p class="lede">${esc(e.description)}</p>
        ${fwRow(e)}
        <nav class="neighbours" aria-label="Neighbouring components"><a data-slot="button" data-variant="outline" data-size="sm" href="${href.detail(prev.slug)}">${icon('prev')}${esc(prev.title)}</a><a data-slot="button" data-variant="outline" data-size="sm" href="${href.detail(next.slug)}">${esc(next.title)}${icon('next')}</a></nav>
      </div>
      <div class="detail-actions">
        <button type="button" data-slot="button" data-variant="solid" data-copy-code><span data-copy-icon>${icon('copy')}</span><span data-copy-label>Copy code</span></button>
        ${d ? `<button type="button" data-slot="button" data-copy-ai title="A prompt for your AI coding agent: the files, install and usage">${icon('bot')}<span>Copy for AI</span></button>` : ''}
        ${d ? `<button type="button" data-slot="button" data-copy-markdown>${icon('markdown')}<span>Copy Markdown</span></button>` : ''}
        <a data-slot="button" href="${href.preview(e.slug)}" target="_blank" rel="noopener" data-open-preview>${icon('expand')}Open preview</a>
        ${e.pro ? `<a class="btn-pro" data-slot="button" data-variant="outline" href="/pricing/">${icon('gem')} GET PRO <b>| $99 lifetime</b></a>` : ''}
      </div>
    </header>
    ${d && fresh(d.intro, e.description).length ? `<div class="intro">${fresh(d.intro, e.description).map((p) => `<p>${inline(p, catalog)}</p>`).join('')}</div>` : ''}
    <div class="stage-bar">
      ${e.kind === 'block' || e.kind === 'template' ? `${seg('Preview width', 'viewport', [['desktop', 'Desktop', 'monitor'], ['tablet', 'Tablet', 'tablet'], ['mobile', 'Mobile', 'phone']], 'desktop', 'viewport viewport-seg')}` : ''}
      ${seg('View', 'view', [['preview', 'Preview', 'eye'], ['code', 'Code', 'code']])}
      ${d?.live ? `<button type="button" class="customize-toggle" data-slot="button" data-size="sm" data-customize aria-pressed="false" aria-controls="customize-panel">${icon('props')}Edit props</button>` : ''}
    </div>
    <div class="drafted"><section class="stage" data-view="preview">
      <div class="stage-preview" data-stage${reserve(e)}></div>
      <aside class="customize" id="customize-panel" data-customize-panel aria-label="Props" hidden></aside>
      <div class="stage-code" hidden>
        <div class="code-tabs" role="tablist">
          <button type="button" role="tab" data-file="usage" aria-selected="true">${icon('file')}${e.kind === 'template' ? 'Page' : 'Example'}</button>
          ${e.kind === 'primitive' ? '' : `<button type="button" role="tab" data-file="source" aria-selected="false">${icon('braces')}${e.kind === 'template' ? 'Content' : 'Component'}${e.pro && e.kind !== 'template' ? ` ${icon('lock')}` : ''}</button>`}
          <span class="code-name" data-code-name></span>
        </div>
        <pre class="code"><code data-code>Loading…</code></pre>
      </div>
    </section></div>
    ${sections.join('')}
    <nav class="pager" aria-label="Previous and next">
      <a href="${href.detail(prev.slug)}"><small>${icon('prev')}Previous</small><b>${esc(prev.title)}</b></a>
      <a href="${href.detail(next.slug)}"><small>Next${icon('next')}</small><b>${esc(next.title)}</b></a>
    </nav>
    </div>
    ${tocHtml}
  </div>`
}

// ---------------------------------------------------------------- docs pages

export const codeBlock = (code: string, label = '') => `<div class="snippet"${label === 'terminal' ? ' data-plain' : ''}>${label ? `<div class="snippet-head"><span>${icon(label === 'terminal' ? 'terminal' : 'file')}${label}</span><button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-text="${esc(code)}">${icon('copy')}<span>Copy</span></button></div>` : ''}<pre class="code" tabindex="0"><code>${esc(code)}</code></pre></div>`

export function preview(catalog: Entry[], slug: string) {
  // Docs demos preview as <slug>--<demo>.
  const e = catalog.find((c) => c.slug === slug.split('--')[0])
  if (!e) return missing()
  return `<div class="preview-page" data-slug="${esc(slug)}" data-kind="${e.kind}"><nav class="preview-bar" aria-label="Back"><a class="preview-back" href="${href.detail(e.slug)}">← ${esc(e.title)}</a></nav><div class="stage-preview" data-stage></div></div>`
}

/** The 404 page: "404" drawn in rippling characters (not-found.ts), the address that missed, a
 *  way home, the ⌘K search, and a few pages its name looks like (filled in by app.ts). */
export function missing() {
  return `<div class="page nf">
    <canvas class="nf-canvas" aria-hidden="true"></canvas>
    <div class="nf-art"></div>
    <div class="nf-copy">
      <h1>Page not found</h1>
      <p class="lede">Nothing lives at <code class="nf-path">this address</code>. It may have moved, or the link has a typo.</p>
      <p class="nf-actions"><a data-slot="button" data-variant="solid" data-size="lg" href="/" data-hq-event="404_home">${icon('prev')}Back home</a><button type="button" data-slot="button" data-size="lg" data-palette data-hq-event="404_search">${icon('search')}Search<kbd data-slot="kbd" data-shortcut>⌘K</kbd></button></p>
      <div class="nf-suggest" hidden><p>Maybe you meant</p><ul></ul></div>
    </div>
  </div>`
}

// Docs pages get the same "On this page" outline as component pages, built from their
// section headings (every h2). A heading without an id gets one from its text.
const TOC_PAGES = new Set<string>(['installation', 'ai', 'util', 'for', 'compare', 'guide', ...DOC_PAGES.filter((p) => p !== 'getting-started' && p !== 'theme-studio')])
const slugify = (t: string) => t.toLowerCase().replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function withToc(html: string) {
  const items: { id: string; label: string }[] = []
  const used = new Set<string>()
  const out = html.replace(/<h2((?:\s[^>]*)?)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const label = inner.replace(/<svg[\s\S]*?<\/svg>|<small[\s\S]*?<\/small>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    const given = /\sid="([^"]*)"/.exec(attrs)?.[1]
    let id = given || slugify(label) || 'section'
    while (!given && used.has(id)) id += '-2'
    used.add(id)
    items.push({ id, label })
    return `<h2${given ? attrs : `${attrs} id="${id}"`}>${inner}</h2>`
  })
  const open = out.indexOf('>') + 1
  const close = out.lastIndexOf('</div>')
  if (items.length < 2 || !out.startsWith('<div class="page doc') || close < open) return out
  const toc = `<aside class="toc" aria-label="On this page"><p class="toc-title">${icon('steps')}On this page</p><nav><span class="toc-marker" aria-hidden="true"></span>${items.map((t) => `<a href="#${t.id}" data-toc="${t.id}">${t.label}</a>`).join('')}</nav>${sponsorCard()}</aside>`
  return `${out.slice(0, open - 1).replace('class="page doc', 'class="page doc has-toc')}><div class="doc-body">${out.slice(open, close)}</div>${toc}</div>${out.slice(close + 6)}`
}

type Body = (catalog: Entry[], route: never, doc?: Doc) => string | undefined
const body = <R extends Route>(fn: (catalog: Entry[], route: R, doc?: Doc) => string | undefined) => fn as Body

/** The docs pages, each fetched with the file that holds it. */
const DOCS: Partial<Record<Route['page'], () => Promise<Body>>> = {
  installation: async () => (await import('./docs-install')).installation,
  ai: async () => (await import('./docs-install')).ai,
  pricing: async () => (await import('./docs-install')).pricing,
  for: async () => { const m = await import('./docs-landing'); return body<Extract<Route, { page: 'for' }>>((c, r, d) => m.frameworkPage(c, r.fw, d)) },
  compare: async () => { const m = await import('./docs-landing'); return body<Extract<Route, { page: 'compare' }>>((_, r) => (!r.slug ? m.compareIndex() : m.compareMeta(r.slug) && m.comparePage(r.slug))) },
  introduction: async () => (await import('./docs-pages')).introduction,
  themes: async () => (await import('./docs-pages')).themes,
  accessibility: async () => (await import('./docs-pages')).accessibility,
  skill: async () => { const [m, text] = await Promise.all([import('./docs-pages'), import('../data/skill.json')]); return () => m.skill(text.default.text) },
  polish: async () => (await import('./docs-polish')).polish,
  'port-skill': async () => (await import('./docs-skills')).port,
  'css-skill': async () => (await import('./docs-skills')).css,
  'theme-studio': async () => (await import('./docs-studio')).studio,
  changelog: async () => (await import('./docs-changelog')).changelog,
  compatibility: async () => (await import('./docs-measured')).compatibility,
  'package-sizes': async () => (await import('./docs-measured')).packageSizes,
  philosophy: async () => (await import('./docs-philosophy')).philosophy,
  styling: async () => (await import('./docs-handbook')).styling,
  'css-frameworks': async () => (await import('./docs-handbook')).cssFrameworks,
  animation: async () => (await import('./docs-handbook')).animation,
  composition: async () => (await import('./docs-handbook')).composition,
  customization: async () => (await import('./docs-handbook')).customization,
  typescript: async () => (await import('./docs-handbook')).typescript,
  'dates-and-times': async () => (await import('./docs-handbook')).datesAndTimes,
  'server-rendering': async () => (await import('./docs-handbook')).serverRendering,
  'core-functions': async () => (await import('./docs-core')).coreFunctions,
  'map-functions': async () => (await import('./docs-core')).mapFunctions,
  'scene-functions': async () => (await import('./docs-core')).sceneFunctions,
  agents: async () => (await import('./docs-agents')).agents,
  sound: async () => (await import('./docs-sound')).soundPage,
  'getting-started': async () => (await import('./docs-guides')).gettingStarted,
  cli: async () => (await import('./docs-guides')).cli,
  'dark-mode': async () => (await import('./docs-guides')).darkMode,
  utilities: async () => (await import('./docs-guides')).utilities,
  forms: async () => (await import('./docs-guides')).forms,
  guides: async () => (await import('./docs-howto')).guides,
  guide: async () => { const m = await import('./docs-howto'); return body<Extract<Route, { page: 'guide' }>>((_, r) => m.guidePage(r.slug)) },
  registry: async () => (await import('./docs-guides')).registry,
  'llms-txt': async () => { const m = await import('./docs-guides'); return (c) => m.llmsTxt(c.length) },
  util: async () => { const m = await import('./docs-utils'); return body<Extract<Route, { page: 'util' }>>((_, r) => m.utilMeta(r.slug) && m.utilPage(r.slug)) },
}

/** Fetches a docs page's text ahead of time: a link calls it when it is pointed at. */
export const warm = (route: Route) => void DOCS[route.page]?.().catch(() => {})

export async function page(catalog: Entry[], route: Route, doc?: Doc): Promise<string> {
  switch (route.page) {
    case 'browse': return browse(catalog, route)
    case 'detail': return detail(catalog, route.slug, doc, route.fw)
    case 'preview': return preview(catalog, route.slug)
  }
  const html = (await DOCS[route.page]?.())?.(catalog, route as never, doc)
  if (!html) return missing()
  return TOC_PAGES.has(route.page) ? withToc(html) : html
}
