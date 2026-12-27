// The ⌘K palette: one search over the whole site. Components, blocks and templates come from the
// catalogue the app already holds (with their card pictures); docs, handbook, guides, utilities,
// framework and comparison pages and each of their sections come from /search.json, which the
// build writes (vite.config.ts) and this fetches on first open. Actions (theme, framework, copy)
// live here too. Loaded the first time the palette opens, so the entry script stays small.
import { kindOf, smallPicture, FRAMEWORK_LABELS, type Entry, type Kind } from './catalog'
import { icon, fwMark, type IconName } from './icons'
import { kindIcon, cliCommand, CLI_FWS, REPO } from './render'

interface PageHit { u: string; t: string; d: string; g: string; x: string; s: { id: string; t: string; d: string; x: string }[] }

type Scope = 'all' | 'components' | 'blocks' | 'templates' | 'docs' | 'utilities' | 'actions'

interface Item {
  key: string
  scope: Exclude<Scope, 'all'>
  title: string
  /** Shown under the title: the kind, or the page a section is on. */
  sub: string
  /** Matched after the title: slug, kind, category, the page's name for a section… */
  alias: string
  /** API names: props and events. */
  api: string
  desc: string
  body: string
  href?: string
  run?: () => void | Promise<void>
  entry?: Entry
  page?: PageHit
  section?: PageHit['s'][number]
  ico: IconName | 'fw'
  fw?: string
  /** Browse items: the kind they open. */
  kind?: Kind
  /** Sections and actions only show once something is typed. */
  quiet?: boolean
  /** Opens a page of its own (framework, theme…): the palette slides to these items. */
  children?: () => Item[]
  /** That page's name in the breadcrumb, and what its search box asks. */
  pageName?: string
  pageHint?: string
  /** A page's item that is the setting now (marked with a tick). */
  current?: () => boolean
  /** The subtitle worked out when shown (a page's item tells what is chosen now). */
  subNow?: () => string
  /** One of a page's items: found from the top by search, but not listed there. */
  leaf?: boolean
  /** The page a leaf sits on, named beside it when it turns up in a search from the top. */
  under?: string
}

export interface PaletteHost {
  catalog: Entry[]
  navigate: (url: string) => void
  framework: () => string
  setFramework: (f: string) => void
  setTheme: (t: 'light' | 'dark' | 'system') => void
  toast: (text: string) => void
  /** A component page's Markdown in the chosen framework. */
  markdown: (slug: string) => Promise<string | null>
}

const SCOPES: [Scope, string][] = [['all', 'All'], ['components', 'Components'], ['blocks', 'Blocks'], ['templates', 'Templates'], ['docs', 'Docs'], ['utilities', 'Utilities'], ['actions', 'Actions']]
const GROUP_LABEL: Record<Exclude<Scope, 'all'>, string> = { components: 'Components', blocks: 'Blocks', templates: 'Templates', docs: 'Docs', utilities: 'Utilities', actions: 'Actions' }
const ORDER: Exclude<Scope, 'all'>[] = ['components', 'blocks', 'templates', 'docs', 'utilities', 'actions']
const RECENT_KEY = 'us-palette-recent'
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// ---------------------------------------------------------------- matching

interface Match { score: number; marks: [number, number][] }

/** How well one word of the query fits a title: whole title, its start, a word's start, inside
 *  it, or its letters in order (fuzzy, scored by how close together they sit). */
function matchTitle(title: string, word: string): Match | null {
  const t = fold(title)
  if (t === word) return { score: 100, marks: [[0, t.length]] }
  if (t.startsWith(word)) return { score: 80, marks: [[0, word.length]] }
  const words = t.matchAll(/[a-z0-9]+/g)
  for (const w of words) if (w[0].startsWith(word)) return { score: 66, marks: [[w.index!, w.index! + word.length]] }
  const at = t.indexOf(word)
  if (at >= 0) return { score: 46, marks: [[at, at + word.length]] }
  if (word.length < 3) return null
  const marks: [number, number][] = []
  let from = 0, first = -1, last = -1
  for (const ch of word) {
    const i = t.indexOf(ch, from)
    if (i < 0) return null
    if (first < 0) first = i
    if (marks.length && marks[marks.length - 1][1] === i) marks[marks.length - 1][1] = i + 1
    else marks.push([i, i + 1])
    last = i
    from = i + 1
  }
  const spread = (last - first + 1) / word.length
  if (spread > 3) return null
  return { score: Math.round(28 / spread) - marks.length, marks }
}

// What people call a thing that the catalogue names otherwise: a word typed (left) also looks for
// these names (right), a little below a direct match.
const SYNONYMS: Record<string, string[]> = {
  modal: ['dialog', 'alert dialog', 'drawer'], popup: ['popover', 'dialog', 'hover card'], lightbox: ['image zoom', 'dialog'],
  dropdown: ['menu', 'select', 'combobox'], picker: ['select', 'combobox'], typeahead: ['autocomplete', 'combobox'], autosuggest: ['autocomplete', 'combobox'],
  sheet: ['drawer', 'dialog'], offcanvas: ['drawer', 'sidebar'], sidenav: ['sidebar', 'navigation menu'], navbar: ['navigation menu', 'menubar', 'header'],
  snackbar: ['toast'], notification: ['toast', 'notification list', 'notification bell'], notify: ['toast'],
  hint: ['tooltip'], info: ['tooltip', 'alert'], callout: ['alert'], banner: ['alert', 'announcement', 'cta banner'],
  toggle: ['switch', 'toggle group'], switcher: ['switch', 'segmented control', 'toggle group'], checkbox: ['checkbox group'],
  range: ['slider'], spinner: ['loader', 'spinner'], loading: ['loader', 'spinner', 'skeleton', 'progress'], placeholder: ['skeleton', 'empty'],
  chip: ['badge', 'token input'], tag: ['badge', 'token input'], pill: ['badge', 'pill tabs'], label: ['badge', 'label'],
  stepper: ['steps', 'number input'], wizard: ['steps', 'signup steps'], breadcrumbs: ['breadcrumb'], pagination: ['pagination'],
  slideshow: ['carousel', 'coverflow'], gallery: ['carousel', 'lightbox', 'coverflow'], table: ['data table', 'data list'], grid: ['data table', 'grid layout', 'bento'],
  graph: ['chart'], plot: ['chart'], textbox: ['input', 'textarea'], textfield: ['input'], form: ['field', 'input', 'contact form'],
  expander: ['accordion', 'collapsible'], disclosure: ['collapsible', 'accordion'], faq: ['accordion', 'faq'],
  hotkey: ['kbd', 'shortcut list', 'hotkey'], shortcut: ['kbd', 'shortcut list'], palette: ['command'], cmdk: ['command'], spotlight: ['command', 'spotlight'],
  dnd: ['sortable list', 'kanban'], drag: ['sortable list', 'kanban', 'swipe deck'], reorder: ['sortable list'], upload: ['file input', 'file upload'], dropzone: ['file input', 'file upload'],
  otp: ['otp input'], pin: ['otp input'], code: ['otp input', 'code block'], stars: ['rating'], review: ['rating', 'rating summary'],
  datepicker: ['date picker', 'calendar'], date: ['date picker', 'date input', 'calendar'], time: ['time input', 'relative time'], schedule: ['calendar', 'agenda'],
  colour: ['color picker', 'color palette'], color: ['color picker', 'color palette'], theme: ['theme toggle'], darkmode: ['theme toggle', 'dark mode'],
  profile: ['avatar'], user: ['avatar', 'member list'], card: ['card'], kpi: ['stat card', 'usage meter'], metric: ['stat card'], status: ['status', 'uptime bars'],
  editor: ['editable', 'prompt input'], chat: ['chat', 'prompt input'], ai: ['prompt input', 'reasoning', 'sources', 'chat'], landing: ['saas landing', 'hero'],
}

/** One word of the query against one item: the best of its title, aliases, API names,
 *  description and text. */
function wordScore(item: Item, word: string, f: { alias: string; api: string; desc: string; body: string }): { best: number; marks: [number, number][] } {
  const t = matchTitle(item.title, word)
  let best = t?.score ?? 0
  if (f.alias) best = Math.max(best, f.alias.split(/\s+/).some((x) => x.startsWith(word)) ? 44 : f.alias.includes(word) ? 26 : 0)
  if (f.api) {
    const names = f.api.split(' ')
    best = Math.max(best, names.includes(word) ? 40 : names.some((n) => n.startsWith(word)) ? 28 : 0)
  }
  if (best < 20 && f.desc) best = Math.max(best, new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(f.desc) ? 18 : f.desc.includes(word) ? 12 : 0)
  if (best < 10 && f.body.includes(word)) best = 8
  return { best, marks: t?.marks ?? [] }
}

function score(item: Item, words: string[], recent: string[]): Match | null {
  let total = 0
  const marks: [number, number][] = []
  const f = { alias: fold(item.alias), api: fold(item.api), desc: fold(item.desc), body: fold(item.body) }
  for (const word of words) {
    let { best, marks: m } = wordScore(item, word, f)
    // "modal" finds Dialog: a synonym matched in the title counts at a little under a direct hit.
    for (const syn of SYNONYMS[word] ?? []) {
      const t = matchTitle(item.title, syn)
      if (t && t.score >= 46 && Math.round(t.score * 0.85) > best) { best = Math.round(t.score * 0.85); m = [] }
    }
    if (!best) return null
    marks.push(...m)
    total += best
  }
  const whole = fold(item.title).startsWith(words.join(' ')) ? 40 : 0
  // An action that opens a page (Change framework…) beats a doc that only mentions the word; a
  // page's own choices sit a little under it when they turn up from the top.
  const boost = item.children ? 12 : item.leaf ? -4 : item.scope === 'components' ? 4 : item.scope === 'docs' && !item.section ? 3 : 0
  const seen = recent.indexOf(item.key)
  return { score: total + whole + boost + (seen >= 0 ? 12 - seen : 0) - (item.section ? 6 : 0), marks }
}

function highlight(text: string, marks: [number, number][]) {
  if (!marks.length) return esc(text)
  const sorted = [...marks].sort((a, b) => a[0] - b[0])
  let out = '', at = 0
  for (const [s, e] of sorted) {
    if (s < at) continue
    out += esc(text.slice(at, s)) + `<mark>${esc(text.slice(s, e))}</mark>`
    at = e
  }
  return out + esc(text.slice(at))
}

/** A few words round the first place the query shows up in a section's text. */
function snippet(text: string, words: string[]) {
  const t = fold(text)
  const at = Math.min(...words.map((w) => t.indexOf(w)).filter((i) => i >= 0), Infinity)
  if (!isFinite(at)) return text.slice(0, 120)
  const start = Math.max(0, text.lastIndexOf(' ', Math.max(0, at - 40)) + 1)
  const piece = text.slice(start, start + 130)
  const marks = words.flatMap((w) => [...fold(piece).matchAll(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'))].map((m) => [m.index!, m.index! + w.length] as [number, number]))
  return (start ? '…' : '') + highlight(piece, marks) + (start + 130 < text.length ? '…' : '')
}

// ---------------------------------------------------------------- the items

const COMPONENT_KINDS: Kind[] = ['primitive', 'ui', 'animated', 'chart', 'map', 'three', 'webgl']

function componentItems(catalog: Entry[]): Item[] {
  return catalog.map((e) => ({
    key: `c:${e.slug}`,
    scope: e.kind === 'block' ? 'blocks' : e.kind === 'template' ? 'templates' : 'components',
    title: e.title,
    sub: e.kind === 'block' && e.category ? `Block · ${e.category}` : kindOf(e.kind).label.replace(/s$/, '').replace(/^UI Component$/, 'UI component'),
    alias: `${e.slug} ${e.slug.replace(/-/g, '')} ${kindOf(e.kind).label} ${e.category ?? ''} ${e.parts ? 'parts' : ''} ${e.pro ? 'pro' : ''}`,
    api: [...e.props.map((p) => p.name), ...e.events.map((v) => v.name)].join(' '),
    desc: e.description,
    body: '',
    href: `/c/${e.slug}/`,
    entry: e,
    ico: 'browse',
  }))
}

function pageItems(pages: PageHit[]): Item[] {
  return pages.flatMap((p) => {
    const scope = p.g === 'Utilities' ? 'utilities' : 'docs'
    const page: Item = {
      key: `p:${p.u}`, scope, title: p.t, sub: p.g, alias: `${p.g} ${p.u.replace(/[/-]/g, ' ')}`, api: '', desc: p.d, body: p.x,
      href: p.u, page: p, ico: scope === 'utilities' ? 'utils' : p.g === 'Compare' ? 'scale' : p.g === 'Frameworks' ? 'code' : p.g === 'Browse' ? 'browse' : p.g === 'For tools' ? 'plug' : p.g === 'Handbook' ? 'docs' : 'info',
    }
    const sections: Item[] = p.s.map((s) => ({
      key: `s:${p.u}#${s.id}`, scope, title: s.t, sub: `${p.t}`, alias: p.t, api: '', desc: s.d, body: s.x,
      href: `${p.u}#${s.id}`, page: p, section: s, ico: 'steps', quiet: true,
    }))
    return [page, ...sections]
  })
}

const FW_NAME = (id: string) => (id === 'web' ? 'Web Components' : FRAMEWORK_LABELS[id] ?? id)
const THEME_NAME = { light: 'Light', dark: 'Dark', system: 'System' } as const

function actionItems(host: PaletteHost, catalog: Entry[]): Item[] {
  const themeNow = () => (document.documentElement.dataset.themeChoice ?? 'system') as keyof typeof THEME_NAME
  const themes: Item[] = (['light', 'dark', 'system'] as const).map((t) => ({
    key: `a:theme-${t}`, scope: 'actions', title: t === 'system' ? 'Follow the system' : `${THEME_NAME[t]} theme`, sub: t === 'system' ? 'Light or dark, as your device is set' : `Always ${t}`,
    alias: `theme mode appearance ${t} ${t === 'system' ? 'auto' : ''} ${t === 'dark' ? 'night' : t === 'light' ? 'day' : ''}`, api: '', desc: t === 'system' ? 'Light or dark as your device is set, and it changes when your device does.' : `The site in ${t} colours, whatever your device is set to.`, body: '',
    run: () => host.setTheme(t), ico: t === 'light' ? 'sun' : t === 'dark' ? 'moon' : 'monitor', current: () => themeNow() === t, leaf: true, under: 'Theme',
  }))
  const fws: Item[] = Object.keys(FRAMEWORK_LABELS).map((id) => ({
    key: `a:fw-${id}`, scope: 'actions', title: FW_NAME(id), sub: CLI_FWS.includes(id) ? 'Install with its shadcn CLI, or copy the files' : 'Copy the files in (CLI on the way)',
    alias: `framework ${id} ${FRAMEWORK_LABELS[id]} ${id === 'web' ? 'web components custom elements lit' : ''} switch code show`, api: '', desc: `Every example, install step and code block on the site shows ${FW_NAME(id)}.`, body: '',
    run: () => { host.setFramework(id); host.toast(`Showing ${FW_NAME(id)} code`) }, ico: 'fw', fw: id, current: () => host.framework() === id, leaf: true, under: 'Framework',
  }))
  const customize: Item = { key: 'a:customize', scope: 'actions', title: 'Customize the theme', sub: 'Accent, radius and fonts, with the CSS to copy', alias: 'theme colours colors radius font accent palette customise', api: '', desc: 'Pick an accent, the radius and the fonts, and copy the CSS.', body: '', run: () => (document.querySelector<HTMLElement>('[data-theme-panel-toggle]')?.click()), ico: 'palette' }
  const kinds: Item[] = COMPONENT_KINDS.concat(['block', 'template']).map((k) => {
    const n = catalog.filter((e) => e.kind === k).length
    return { key: `a:kind-${k}`, scope: 'actions', title: kindOf(k).label, sub: `${n} ${n === 1 ? 'item' : 'items'}`, alias: `browse category kind ${k} ${kindOf(k).label}`, api: '', desc: kindOf(k).blurb, body: '', href: `/browse/${k}/`, ico: 'browse', kind: k, leaf: true, under: 'Browse' } as Item
  }).filter((i) => Number(i.sub.split(' ')[0]) > 0)

  // The pages: an item that slides to its own list.
  const pages: Item[] = [
    { key: 'a:fw', scope: 'actions', title: 'Change framework…', sub: '', subNow: () => `Showing ${FW_NAME(host.framework())}`, alias: 'framework switch react vue svelte solid angular web components code language', api: '', desc: 'Pick the framework every example and install step on the site is shown in.', body: '',
      children: () => fws, pageName: 'Framework', pageHint: 'Pick a framework…', ico: 'code' },
    { key: 'a:theme', scope: 'actions', title: 'Change theme…', sub: '', subNow: () => `${THEME_NAME[themeNow()]} now`, alias: 'theme mode appearance light dark system auto colours', api: '', desc: 'Light, dark or as your device is set, or customize the colours, radius and fonts.', body: '',
      children: () => [...themes, customize], pageName: 'Theme', pageHint: 'Pick a theme…', ico: 'scheme' },
    { key: 'a:browse', scope: 'actions', title: 'Browse a category…', sub: `${COMPONENT_KINDS.length + 2} categories, ${catalog.length} items`, alias: 'browse category kinds all components blocks templates charts maps motion primitives', api: '', desc: 'Every primitive, UI component, chart, map, block and template, a shelf per kind.', body: '',
      children: () => kinds, pageName: 'Browse', pageHint: 'Pick a category…', ico: 'browse' },
  ]
  const copy = async (text: string, what: string) => {
    await navigator.clipboard.writeText(text)
    host.toast(`${what} copied`)
  }
  const onComponent = () => location.pathname.match(/^\/c\/([^/]+)\/$/)?.[1]
  const rest: Item[] = [
    { key: 'a:copy-link', scope: 'actions', title: 'Copy the link to this page', sub: 'Page', alias: 'copy url link share', api: '', desc: location.href, body: '', run: () => copy(location.href, 'Link'), ico: 'copy' },
    { key: 'a:markdown', scope: 'actions', title: 'Copy this page as Markdown', sub: 'Page', alias: 'copy markdown md llm ai prompt docs', api: '', desc: 'The component’s docs as Markdown, for an AI chat or your notes.', body: '', ico: 'markdown',
      run: async () => {
        const slug = onComponent()
        if (!slug) return host.toast('Open a component page first')
        const text = await host.markdown(slug)
        if (!text) return host.toast('This page has no Markdown')
        await copy(text, `${FW_NAME(host.framework())} Markdown`)
      } },
    { key: 'a:github', scope: 'actions', title: 'Open the GitHub repository', sub: 'Link', alias: 'github repo source code star issues', api: '', desc: REPO.replace('https://', ''), body: '', run: () => void open(REPO, '_blank', 'noopener'), ico: 'arrow' },
    { key: 'a:llms', scope: 'actions', title: 'Open llms.txt', sub: 'Link', alias: 'llms txt ai index markdown agents', api: '', desc: 'Every component in one index, for language models.', body: '', run: () => void open('/llms.txt', '_blank', 'noopener'), ico: 'bot' },
  ]
  return [...pages, customize, ...rest, ...fws, ...themes, ...kinds].map((a) => ({ ...a, quiet: true }))
}

// ---------------------------------------------------------------- the palette

let palette: ReturnType<typeof build> | undefined

export function openPalette(host: PaletteHost, query = '') {
  palette ??= build(host)
  palette.open(query)
}

function build(host: PaletteHost) {
  const dialog = document.createElement('dialog')
  dialog.className = 'cmdk'
  dialog.setAttribute('aria-label', 'Search uispace')
  dialog.innerHTML = `<div class="cmdk-box">
    <div class="cmdk-head">
      ${icon('search', 'cmdk-search-icon')}
      <button type="button" class="cmdk-crumb" hidden aria-label="Back">${icon('prev')}<span></span></button>
      <input class="cmdk-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Search components, docs, utilities…  ( > for actions )" aria-label="Search">
      <kbd data-slot="kbd" class="cmdk-esc">Esc</kbd>
    </div>
    <div class="cmdk-scopes" role="tablist" aria-label="Show">${SCOPES.map(([id, label]) => `<button type="button" role="tab" data-scope="${id}" aria-selected="${id === 'all'}">${label}<small></small></button>`).join('')}</div>
    <div class="cmdk-stage"><div class="cmdk-body">
      <div class="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results"><i class="cmdk-pill" aria-hidden="true"></i><div class="cmdk-rows"></div></div>
      <aside class="cmdk-preview" aria-live="polite"></aside>
    </div></div>
    <div class="cmdk-foot">
      <span><kbd data-slot="kbd">↑</kbd><kbd data-slot="kbd">↓</kbd> move</span>
      <span><kbd data-slot="kbd">↵</kbd> open</span>
      <span class="cmdk-top-only"><kbd data-slot="kbd">${isMac ? '⌘' : 'Ctrl'}</kbd><kbd data-slot="kbd">↵</kbd> new tab</span>
      <span class="cmdk-top-only"><kbd data-slot="kbd">Tab</kbd> next section</span>
      <span class="cmdk-sub-only"><kbd data-slot="kbd">⌫</kbd> back</span>
      <span class="cmdk-count"></span>
    </div>
  </div>`
  document.body.append(dialog)
  const input = dialog.querySelector<HTMLInputElement>('.cmdk-input')!
  const list = dialog.querySelector<HTMLElement>('.cmdk-list')!
  const rows = dialog.querySelector<HTMLElement>('.cmdk-rows')!
  const pill = dialog.querySelector<HTMLElement>('.cmdk-pill')!
  const preview = dialog.querySelector<HTMLElement>('.cmdk-preview')!
  const count = dialog.querySelector<HTMLElement>('.cmdk-count')!
  const tabs = [...dialog.querySelectorAll<HTMLButtonElement>('[data-scope]')]
  const body = dialog.querySelector<HTMLElement>('.cmdk-body')!
  const stage = dialog.querySelector<HTMLElement>('.cmdk-stage')!
  const crumb = dialog.querySelector<HTMLButtonElement>('.cmdk-crumb')!
  const TOP_HINT = input.placeholder

  let items: Item[] = [...componentItems(host.catalog), ...actionItems(host, host.catalog)]
  let pagesLoaded = false
  const loadPages = fetch('/search.json')
    .then((r) => (r.ok ? (r.json() as Promise<PageHit[]>) : []))
    .then((pages) => {
      const components = items.filter((i) => i.scope !== 'actions')
      items = [...components, ...pageItems(pages), ...items.filter((i) => i.scope === 'actions')]
      pagesLoaded = true
      if (dialog.open) update()
    })
    .catch(() => {})
  void loadPages

  // The pages opened from the top (framework, theme…), with the query and row to come back to.
  const stack: { item: Item; items: Item[]; query: string; active: number }[] = []
  let scope: Scope = 'all'
  let shown: Item[] = []
  let active = 0
  let words: string[] = []
  const recent = (): string[] => {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') } catch { return [] }
  }
  const remember = (key: string) => {
    try { localStorage.setItem(RECENT_KEY, JSON.stringify([key, ...recent().filter((k) => k !== key)].slice(0, 6))) } catch {}
  }

  // What shows when nothing is typed: where you were, a way in, and a few favourites.
  const SUGGESTED = ['p:/installation/', 'p:/ai/', 'c:button', 'c:dialog', 'c:data-table', 'c:area-chart', 'p:/themes/', 'a:customize']
  const byKey = (key: string) => items.find((i) => i.key === key)

  function results(): { label: string; items: Item[] }[] {
    const page = stack[stack.length - 1]
    if (page) {
      words = fold(input.value).trim().split(/\s+/).filter(Boolean)
      if (!words.length) return [{ label: page.item.pageName!, items: page.items }]
      const hits = page.items.map((item) => ({ item, m: score(item, words, []) })).filter((h): h is { item: Item; m: Match } => !!h.m).sort((a, b) => b.m.score - a.m.score)
      marksOf = new Map(hits.map((h) => [h.item, h.m.marks]))
      total = hits.length
      return [{ label: page.item.pageName!, items: hits.map((h) => h.item) }]
    }
    const raw = input.value.trim()
    const actionsOnly = raw.startsWith('>')
    const q = fold(actionsOnly ? raw.slice(1) : raw).trim()
    words = q.split(/\s+/).filter(Boolean)
    const pool = items.filter((i) => (actionsOnly ? i.scope === 'actions' : scope === 'all' || i.scope === scope))
    const r = recent()
    if (!words.length) {
      if (actionsOnly || scope === 'actions') return [{ label: 'Actions', items: pool.filter((i) => !i.leaf) }]
      if (scope !== 'all') return [{ label: SCOPES.find((s) => s[0] === scope)![1], items: pool.filter((i) => !i.quiet) }]
      const recents = r.map(byKey).filter((i): i is Item => !!i)
      return [
        { label: 'Recent', items: recents },
        { label: 'Suggested', items: SUGGESTED.map(byKey).filter((i): i is Item => !!i && !recents.includes(i)) },
      ].filter((g) => g.items.length)
    }
    const hits = pool
      .map((item) => ({ item, m: score(item, words, r) }))
      .filter((h): h is { item: Item; m: Match } => !!h.m)
      .sort((a, b) => b.m.score - a.m.score || a.item.title.length - b.item.title.length)
    marksOf = new Map(hits.map((h) => [h.item, h.m.marks]))
    total = hits.length
    if (scope !== 'all' || actionsOnly) return [{ label: actionsOnly ? 'Actions' : SCOPES.find((s) => s[0] === scope)![1], items: hits.slice(0, 60).map((h) => h.item) }]
    // All: the best hit on top, then up to six of each kind in the order they score.
    const top = hits[0]?.item
    const groups = ORDER.map((s) => ({ label: GROUP_LABEL[s], items: hits.filter((h) => h.item.scope === s && h.item !== top).slice(0, s === 'docs' ? 7 : 6).map((h) => h.item) }))
      .filter((g) => g.items.length)
      .sort((a, b) => scoreOf(b.items[0]) - scoreOf(a.items[0]))
    return top ? [{ label: 'Top result', items: [top] }, ...groups] : []
    function scoreOf(i: Item) { return hits.find((h) => h.item === i)!.m.score }
  }
  let marksOf = new Map<Item, [number, number][]>()
  let total = 0

  const counts = () => {
    const q = input.value.trim()
    for (const t of tabs) {
      const s = t.dataset.scope as Scope
      const n = !q || q.startsWith('>') ? 0 : items.filter((i) => (s === 'all' || i.scope === s) && score(i, words, []) ).length
      t.querySelector('small')!.textContent = n ? String(n) : ''
      t.toggleAttribute('data-none', !!words.length && !q.startsWith('>') && !n)
    }
  }

  const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const thumb = (i: Item) => {
    const e = i.entry
    if (e && e.kind !== 'three' && e.kind !== 'webgl') return `<span class="cmdk-thumb" data-kind="${e.kind}"><img src="${smallPicture(e, theme())}" alt="" loading="lazy" decoding="async"></span>`
    if (e) return `<span class="cmdk-thumb cmdk-ico">${kindIcon(e.kind)}</span>`
    if (i.ico === 'fw' && i.fw) return `<span class="cmdk-thumb cmdk-ico cmdk-fw">${fwMark(i.fw)}</span>`
    if (i.kind) return `<span class="cmdk-thumb cmdk-ico">${kindIcon(i.kind)}</span>`
    return `<span class="cmdk-thumb cmdk-ico">${icon(i.ico as IconName)}</span>`
  }
  const badges = (i: Item) => (i.entry?.pro ? '<i class="tag-pro" data-slot="badge" data-variant="warning">PRO</i>' : '') + (i.entry?.parts ? '<i class="tag-parts" data-slot="badge">PARTS</i>' : '')

  function update(keep = false) {
    const groups = results().filter((g) => g.items.length)
    shown = groups.flatMap((g) => g.items)
    if (!keep) active = 0
    active = Math.min(active, Math.max(0, shown.length - 1))
    let n = 0
    rows.innerHTML = groups.length
      ? groups.map((g, gi) => `<div role="group" aria-labelledby="cmdk-g${gi}"><p class="cmdk-group" id="cmdk-g${gi}">${esc(g.label)}</p>${g.items.map((i) => {
          const at = n++
          const marks = marksOf.get(i) ?? []
          const sub = i.section ? `${esc(i.sub)} <span aria-hidden="true">›</span> ${words.length ? snippet(i.body || i.desc, words) : esc(i.desc)}` : `${!stack.length && i.under ? `${esc(i.under)} · ` : ''}${esc(i.subNow?.() ?? i.sub)}`
          const on = i.current?.()
          const end = i.children ? `<span class="cmdk-go" aria-hidden="true">${icon('next')}</span>` : `<kbd data-slot="kbd" class="cmdk-enter" aria-hidden="true">↵</kbd>`
          return `<div class="cmdk-item" role="option" id="cmdk-o${at}" data-i="${at}" aria-selected="${at === active}"${i.section ? ' data-section' : ''}${on ? ' data-current' : ''}${i.children ? ' data-page' : ''}>${thumb(i)}<span class="cmdk-text"><b>${words.length ? highlight(i.title, marks) : esc(i.title)}</b><small>${sub}</small></span>${badges(i)}${on ? `<span class="cmdk-tick">${icon('check')}<small>Current</small></span>` : ''}${end}</div>`
        }).join('')}</div>`).join('')
      : `<div class="cmdk-empty">${icon('search')}<p>No results for “${esc(input.value.trim())}”</p><small>Try a component’s name, a prop like <code>onValueChange</code>, or a topic like <i>dark mode</i>.${pagesLoaded ? '' : ' Still loading the docs…'}</small></div>`
    count.innerHTML = !words.length ? '' : total > shown.length && scope === 'all' && !input.value.trim().startsWith('>')
      ? `Top ${shown.length} of ${total}<i class="cmdk-more"> · <kbd data-slot="kbd">Tab</kbd> for the rest</i>`
      : `${shown.length} result${shown.length === 1 ? '' : 's'}`
    const actionsOnly = input.value.trim().startsWith('>')
    for (const t of tabs) t.setAttribute('aria-selected', String(actionsOnly ? t.dataset.scope === 'actions' : t.dataset.scope === scope))
    counts()
    select(active, false)
  }

  function select(i: number, scroll = true) {
    active = i
    const el = rows.querySelector<HTMLElement>(`[data-i="${i}"]`)
    for (const o of rows.querySelectorAll('[aria-selected="true"]')) o.setAttribute('aria-selected', 'false')
    if (!el) {
      pill.style.opacity = '0'
      input.removeAttribute('aria-activedescendant')
      preview.innerHTML = ''
      return
    }
    el.setAttribute('aria-selected', 'true')
    input.setAttribute('aria-activedescendant', el.id)
    // The tinted pill slides to the active row (moved, not re-drawn, so it travels on the spring).
    pill.style.opacity = '1'
    // Rows measure from the rows box; the pill sits in the list, whose padding comes first.
    pill.style.transform = `translateY(${rows.offsetTop + el.offsetTop}px)`
    pill.style.height = `${el.getBoundingClientRect().height}px`
    if (scroll) {
      const y = rows.offsetTop + el.offsetTop
      const top = y - list.scrollTop, bottom = top + el.offsetHeight
      if (top < 36) list.scrollTop = y - 36
      else if (bottom > list.clientHeight - 8) list.scrollTop = y + el.offsetHeight - list.clientHeight + 8
    }
    showPreview(shown[i])
  }

  function showPreview(i?: Item) {
    if (!i) return (preview.innerHTML = '')
    const e = i.entry
    if (e) {
      const big = e.kind === 'block' || e.kind === 'template'
      const pic = e.kind === 'three' || e.kind === 'webgl'
        ? `<div class="cmdk-shot cmdk-shot-live">${kindIcon(e.kind)}<small>Live ${kindOf(e.kind).label} scene</small></div>`
        : `<div class="cmdk-shot"${big ? ' data-wide' : ''}><img src="${smallPicture(e, theme())}" alt="" decoding="async"></div>`
      const fw = host.framework()
      const cmd = CLI_FWS.includes(fw) ? cliCommand(fw, 'npx', e.slug) : ''
      // Its props and events, the ones the query names first (and marked).
      const hit = (n: string) => words.some((w) => fold(n).startsWith(w))
      const api = [...e.props.map((p) => p.name), ...e.events.map((v) => v.name)].sort((a, b) => Number(hit(b)) - Number(hit(a)))
      const facts = [
        `<span>${fwMark(fw)}${esc(FRAMEWORK_LABELS[fw] ?? fw)} and 5 more</span>`,
        e.props.length ? `<span>${icon('props')}${e.props.length} prop${e.props.length === 1 ? '' : 's'}</span>` : '',
        e.events.length ? `<span>${icon('events')}${e.events.length} event${e.events.length === 1 ? '' : 's'}</span>` : '',
        e.keys ? `<span>${icon('keyboard')}${e.keys} key${e.keys === 1 ? '' : 's'}</span>` : '',
        e.parts ? `<span>${icon('puzzle')}Parts</span>` : '',
      ].join('')
      preview.innerHTML = `${pic}
        <div class="cmdk-pv-head"><b>${esc(e.title)}</b>${badges(i)}</div>
        <p class="cmdk-pv-kind">${kindIcon(e.kind)}${esc(i.sub)}</p>
        <p class="cmdk-pv-desc">${esc(e.description)}</p>
        <div class="cmdk-facts">${facts}</div>
        ${cmd ? `<button type="button" class="cmdk-cmd" data-copy="${esc(cmd)}" title="Copy">${icon('terminal')}<code>${esc(cmd)}</code>${icon('copy')}</button>` : ''}
        ${api.length ? `<p class="cmdk-pv-label">API</p><p class="cmdk-pv-api">${api.slice(0, 10).map((n) => `<code${hit(n) ? ' data-hit' : ''}>${esc(n)}</code>`).join('')}${api.length > 10 ? `<small>+${api.length - 10}</small>` : ''}</p>` : ''}`
      return
    }
    if (i.page) {
      const p = i.page
      const sections = p.s.slice(0, 8)
      preview.innerHTML = `<div class="cmdk-pv-doc">${icon(i.ico as IconName)}<small>${esc(p.g)}</small></div>
        <div class="cmdk-pv-head"><b>${esc(p.t)}</b></div>
        ${i.section ? `<p class="cmdk-pv-kind">${icon('steps')}${esc(i.section.t)}</p><p class="cmdk-pv-desc">${words.length ? snippet(i.section.x, words) : esc(i.section.d)}</p>` : `<p class="cmdk-pv-desc">${esc(p.d)}</p>`}
        ${sections.length ? `<p class="cmdk-pv-label">On this page</p><ul class="cmdk-toc">${sections.map((s) => `<li${i.section?.id === s.id ? ' data-on' : ''}><a href="${p.u}#${s.id}" data-href="${p.u}#${s.id}">${esc(s.t)}</a></li>`).join('')}</ul>` : ''}`
      return
    }
    const mark = (x: Item) => (x.ico === 'fw' && x.fw ? fwMark(x.fw) : x.kind ? kindIcon(x.kind) : icon(x.ico as IconName))
    if (i.children) {
      const kids = i.children()
      preview.innerHTML = `<div class="cmdk-pv-doc">${mark(i)}<small>${esc(i.pageName!)}</small></div>
        <div class="cmdk-pv-head"><b>${esc(i.title)}</b></div>
        <p class="cmdk-pv-desc">${esc(i.desc)}</p>
        <ul class="cmdk-choices">${kids.map((k) => `<li${k.current?.() ? ' data-on' : ''}>${mark(k)}<span>${esc(k.title)}</span>${k.current?.() ? icon('check') : ''}</li>`).join('')}</ul>
        <p class="cmdk-pv-hint">Press <kbd data-slot="kbd">↵</kbd> or <kbd data-slot="kbd">→</kbd> to pick one.</p>`
      return
    }
    const page = stack[stack.length - 1]
    preview.innerHTML = `<div class="cmdk-pv-doc"${i.fw ? ' data-big' : ''}>${mark(i)}<small>${esc(page?.item.pageName ?? i.sub)}</small></div>
      <div class="cmdk-pv-head"><b>${esc(i.title)}</b>${i.current?.() ? '<i class="cmdk-now" data-slot="badge">Current</i>' : ''}</div>
      <p class="cmdk-pv-desc">${esc(i.desc)}</p>
      ${i.fw ? `<p class="cmdk-pv-desc">${esc(i.sub)}.</p>` : ''}
      <p class="cmdk-pv-hint">${i.current?.() ? 'Already chosen.' : `Press <kbd data-slot="kbd">↵</kbd> to ${i.href ? 'open it' : 'choose it'}.`}</p>`
  }

  async function choose(i: Item | undefined, newTab = false) {
    if (!i) return
    if (i.children) return push(i)
    remember(i.key)
    if (i.run) {
      close()
      await i.run()
      return
    }
    if (!i.href) return
    if (newTab) return void open(i.href, '_blank', 'noopener')
    close()
    go(i.href)
  }
  const go = (href: string) => {
    const u = new URL(href, location.href)
    if (u.pathname === location.pathname && u.hash) {
      history.pushState({}, '', u)
      document.getElementById(u.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else host.navigate(u.href)
  }

  function setScope(s: Scope) {
    scope = s
    for (const t of tabs) t.setAttribute('aria-selected', String(t.dataset.scope === s))
    dialog.querySelector<HTMLElement>(`[data-scope="${s}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    update()
  }

  input.addEventListener('input', () => update())
  input.addEventListener('keydown', (e) => {
    const n = shown.length
    if (e.key === 'ArrowRight' && shown[active]?.children && input.selectionStart === input.value.length) { e.preventDefault(); push(shown[active]) }
    else if ((e.key === 'Backspace' && !input.value) || (e.key === 'ArrowLeft' && !input.value)) { if (stack.length) { e.preventDefault(); pop() } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (n) select((active + 1) % n) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) select((active - 1 + n) % n) }
    else if (e.key === 'PageDown') { e.preventDefault(); if (n) select(Math.min(n - 1, active + 8)) }
    else if (e.key === 'PageUp') { e.preventDefault(); if (n) select(Math.max(0, active - 8)) }
    else if (e.key === 'Home' && e.altKey) { e.preventDefault(); select(0) }
    else if (e.key === 'End' && e.altKey) { e.preventDefault(); select(n - 1) }
    else if (e.key === 'Enter') { e.preventDefault(); void choose(shown[active], e.metaKey || e.ctrlKey) }
    else if (e.key === 'Tab') {
      e.preventDefault()
      if (stack.length) return
      const at = SCOPES.findIndex((s) => s[0] === scope)
      setScope(SCOPES[(at + (e.shiftKey ? -1 : 1) + SCOPES.length) % SCOPES.length][0])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      if (input.value) { input.value = ''; update() } else if (stack.length) pop(); else close()
    }
  })
  crumb.addEventListener('click', () => { pop(); input.focus() })

  /** Slides from the page showing now to the next (dir 1) or back to the last (dir -1): a copy
   *  of what was showing leaves one way while the new rows come in from the other. */
  function slide(dir: 1 | -1) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for (const g of stage.querySelectorAll('.cmdk-ghost')) g.remove()
    const ghost = body.cloneNode(true) as HTMLElement
    ghost.classList.add('cmdk-ghost')
    ghost.inert = true
    ghost.setAttribute('aria-hidden', 'true')
    for (const el of ghost.querySelectorAll('[id]')) el.removeAttribute('id')
    ghost.dataset.dir = String(dir)
    stage.append(ghost)
    ghost.querySelector<HTMLElement>('.cmdk-list')!.scrollTop = list.scrollTop
    ghost.addEventListener('animationend', () => ghost.remove(), { once: true })
    body.dataset.dir = String(dir)
    body.removeAttribute('data-enter')
    void body.offsetWidth
    body.setAttribute('data-enter', '')
  }
  body.addEventListener('animationend', (e) => { if (e.target === body) body.removeAttribute('data-enter') })

  function showPage() {
    const page = stack[stack.length - 1]
    dialog.toggleAttribute('data-sub', !!page)
    crumb.hidden = !page
    crumb.querySelector('span')!.textContent = page ? stack.map((p) => p.item.pageName).join(' › ') : ''
    input.placeholder = page?.item.pageHint ?? TOP_HINT
    input.setAttribute('aria-label', page ? `Search ${page.item.pageName}` : 'Search')
  }
  function push(i: Item) {
    slide(1)
    stack.push({ item: i, items: i.children!(), query: input.value, active })
    input.value = ''
    showPage()
    update()
    // Open on the setting chosen now, so ↵ right away keeps it.
    const on = shown.findIndex((x) => x.current?.())
    if (on > 0) select(on)
    list.scrollTop = 0
  }
  function pop() {
    const page = stack.pop()
    if (!page) return
    slide(-1)
    input.value = page.query
    showPage()
    active = page.active
    update(true)
  }

  for (const t of tabs) t.addEventListener('click', () => { setScope(t.dataset.scope as Scope); input.focus() })
  // Only a real pointer move picks a row: rows sliding under a still pointer while you type don't.
  let lastPointer = ''
  rows.addEventListener('pointermove', (e) => {
    const where = `${e.clientX},${e.clientY}`
    if (where === lastPointer) return
    lastPointer = where
    const row = (e.target as Element).closest<HTMLElement>('.cmdk-item')
    if (row && Number(row.dataset.i) !== active) select(Number(row.dataset.i), false)
  })
  rows.addEventListener('click', (e) => {
    const row = (e.target as Element).closest<HTMLElement>('.cmdk-item')
    if (row) void choose(shown[Number(row.dataset.i)], e.metaKey || e.ctrlKey)
  })
  preview.addEventListener('click', async (e) => {
    const t = e.target as Element
    const cmd = t.closest<HTMLElement>('[data-copy]')
    if (cmd) {
      await navigator.clipboard.writeText(cmd.dataset.copy!)
      host.toast('Install command copied')
      return
    }
    const a = t.closest<HTMLAnchorElement>('[data-href]')
    if (a) {
      e.preventDefault()
      remember(`s:${a.dataset.href}`)
      close()
      go(a.dataset.href!)
    }
  })
  // A press on the backdrop (outside the box) closes it.
  dialog.addEventListener('pointerdown', (e) => { if (e.target === dialog) close() })
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close() })

  let closing: ReturnType<typeof setTimeout> | undefined
  function open(query: string) {
    clearTimeout(closing)
    dialog.removeAttribute('data-closing')
    if (!dialog.open) {
      stack.length = 0
      showPage()
      dialog.showModal()
    }
    if (query) input.value = query
    input.select()
    update()
    input.focus()
  }
  function close() {
    if (!dialog.open || dialog.hasAttribute('data-closing')) return
    dialog.setAttribute('data-closing', '')
    const done = () => { dialog.removeAttribute('data-closing'); dialog.close() }
    closing = setTimeout(done, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 160)
  }
  return { open }
}
