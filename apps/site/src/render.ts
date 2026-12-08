// Every page as an HTML string, from the catalogue alone: the build pre-renders each route
// with these, and the browser re-renders with them when navigating.
import { KINDS, FRAMEWORK_LABELS, kindOf, type Entry, type Kind } from './catalog'
import { icon, fwMark, type IconName } from './icons'

export const REPO = 'https://github.com/zernonia/uiverse'
export const SITE = 'https://uiverse.zernonia.workers.dev'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export type Route =
  | { page: 'browse'; kind?: Kind; q?: string }
  | { page: 'detail'; slug: string }
  | { page: 'installation' }
  | { page: 'pricing' }
  | { page: 'preview'; slug: string }
  | { page: 'missing' }

export function parse(path: string, search = ''): Route {
  const parts = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  const q = new URLSearchParams(search).get('q') ?? undefined
  if (!parts.length) return { page: 'browse', q }
  if (parts[0] === 'browse') return { page: 'browse', kind: KINDS.some((k) => k.id === parts[1]) ? (parts[1] as Kind) : undefined, q }
  if (parts[0] === 'c' && parts[1]) return { page: 'detail', slug: parts[1] }
  if (parts[0] === 'preview' && parts[1]) return { page: 'preview', slug: parts[1] }
  if (parts[0] === 'installation') return { page: 'installation' }
  if (parts[0] === 'pricing') return { page: 'pricing' }
  return { page: 'missing' }
}

export const href = {
  browse: (kind?: Kind) => (kind ? `/browse/${kind}/` : '/'),
  detail: (slug: string) => `/c/${slug}/`,
  preview: (slug: string, fw = 'react') => `/preview/${slug}/?fw=${fw}`,
}

export function meta(catalog: Entry[], route: Route) {
  const count = catalog.length
  switch (route.page) {
    case 'detail':
    case 'preview': {
      const e = catalog.find((c) => c.slug === route.slug)
      if (!e) break
      return { title: `${e.title} · ${kindOf(e.kind).label} for React, Vue, Svelte, Solid, Angular | uiverse`, description: e.description }
    }
    case 'browse':
      if (route.kind) return { title: `${kindOf(route.kind).label} components | uiverse`, description: kindOf(route.kind).blurb }
      break
    case 'installation':
      return { title: 'Installation | uiverse', description: 'Add uiverse components to a React, Vue, Svelte, Solid, Angular or Web Components project.' }
    case 'pricing':
      return { title: 'Pricing | uiverse', description: 'Free MIT core; Pro adds 50 WebGL and Three.js scenes for $99 once.' }
    case 'missing':
      return { title: 'Not found | uiverse', description: 'This page does not exist.' }
  }
  return { title: 'uiverse · Motion-first components, Three.js shaders and WebGL for every framework', description: `${count} components (motion, UI, WebGL and Three.js shaders) that work the same in React, Vue, Svelte, Solid, Angular and Web Components.` }
}

// ---------------------------------------------------------------- framework switch

const FW_COLORS: Record<string, string> = { react: '#58c4dc', vue: '#42b883', svelte: '#ff3e00', solid: '#4f88c6', angular: '#e23237', web: '#e0b63e' }

/** The framework picker: a dropdown; the browser marks the chosen one (remembered per visitor). */
export const fwSwitch = (label = 'Framework') =>
  `<div class="fw-select" data-fw-select>
    <button type="button" class="fw-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="${label}">
      <span class="fw-logo" data-fw-logo style="--fw:${FW_COLORS.react}">${fwMark('react')}</span><span data-fw-label>React</span><span class="chevron" aria-hidden="true"></span>
    </button>
    <ul class="fw-menu" role="listbox" aria-label="${label}" tabindex="-1" hidden>${Object.entries(FRAMEWORK_LABELS)
      .map(([id, name]) => `<li role="option" data-fw="${id}" data-color="${FW_COLORS[id]}" aria-selected="${id === 'react'}"><span class="fw-logo" style="--fw:${FW_COLORS[id]}">${fwMark(id)}</span>${id === 'web' ? 'Web Components' : name}${icon('check', 'check')}</li>`)
      .join('')}</ul>
  </div>`

/** The six framework marks in a row, each in its colour. */
export const fwMarks = (cls = 'fw-row-marks') =>
  `<span class="${cls}" title="React, Vue, Svelte, Solid, Angular, Web Components">${Object.keys(FRAMEWORK_LABELS)
    .map((id) => `<span class="fw-logo" style="--fw:${FW_COLORS[id]}">${fwMark(id)}</span>`)
    .join('')}</span>`

const KIND_ICON: Record<Kind, IconName> = { ui: 'ui', three: 'three', webgl: 'webgl', animated: 'animated', primitive: 'primitive' }
export const kindIcon = (k: Kind) => icon(KIND_ICON[k])

// ---------------------------------------------------------------- sidebar

export function sidebar(catalog: Entry[], route: Route) {
  const active = route.page === 'detail' ? route.slug : ''
  const doc = (label: string, to: string, on: boolean, i: IconName) => `<a class="side-link" href="${to}"${on ? ' aria-current="page"' : ''}>${icon(i)}<span>${label}</span></a>`
  const groups = KINDS.map((k) => {
    const items = catalog.filter((c) => c.kind === k.id)
    const open = route.page === 'browse' ? route.kind === k.id : items.some((i) => i.slug === active)
    return `<details class="side-group" data-kind="${k.id}"${open ? ' open' : ''}>
      <summary>${kindIcon(k.id)}<span>${k.label}</span><small>${items.length}</small></summary>
      <div class="side-items">${items
        .map((i) => `<a class="side-item" href="${href.detail(i.slug)}" data-search="${esc(`${i.title} ${i.slug} ${k.label}`.toLowerCase())}"${i.slug === active ? ' aria-current="page"' : ''}><span>${esc(i.title)}</span>${i.pro ? '<i class="tag-pro">PRO</i>' : ''}</a>`)
        .join('')}</div>
    </details>`
  }).join('')
  return `<div class="side-top">
    <a class="brand" href="/"><span class="brand-mark" aria-hidden="true"></span>uiverse</a>
    <a class="gh" href="${REPO}" aria-label="GitHub repository"><span class="gh-icon" aria-hidden="true"></span>GitHub</a>
  </div>
  <label class="side-search">
    ${icon('search', 'search-icon')}
    <input id="side-search" type="search" placeholder="Search..." autocomplete="off" aria-label="Search components">
    <kbd>⌘ K</kbd>
  </label>
  <div class="side-fw"><span>Framework</span>${fwSwitch()}</div>
  <nav class="side-nav" aria-label="Site">
    <p class="side-heading">Documentation</p>
    ${doc('Browse', '/', route.page === 'browse' && !route.kind && !route.q, 'browse')}
    ${doc('Installation', '/installation/', route.page === 'installation', 'terminal')}
    ${doc('Pricing', '/pricing/', route.page === 'pricing', 'pricing')}
    <p class="side-heading">uiverse</p>
    ${groups}
  </nav>
  <div class="side-bottom">
    <a class="side-pro" href="/pricing/">${icon('gem')} Get Pro <b>$99 lifetime</b></a>
    <div class="theme-switch" role="radiogroup" aria-label="Theme">
      <button type="button" role="radio" data-theme-choice="light">${icon('sun')}Light</button>
      <button type="button" role="radio" data-theme-choice="dark">${icon('moon')}Dark</button>
      <button type="button" role="radio" data-theme-choice="system">${icon('monitor')}Auto</button>
    </div>
  </div>`
}

// ---------------------------------------------------------------- cards

export function card(e: Entry) {
  return `<a class="card" href="${href.detail(e.slug)}" data-slug="${e.slug}" data-kind="${e.kind}">
    <div class="card-preview" data-preview="${e.slug}" inert><span class="card-loading" aria-hidden="true"></span></div>
    <div class="card-meta">
      <span class="card-title">${esc(e.title)}</span>
      <i class="${e.pro ? 'tag-pro' : 'tag-free'}">${e.pro ? 'PRO' : 'FREE'}</i>
    </div>
    <div class="card-tags"><span class="tag-kind">${kindIcon(e.kind)}${kindOf(e.kind).label}</span>${fwMarks()}</div>
  </a>`
}

const grid = (list: Entry[]) => `<div class="grid">${list.map(card).join('')}</div>`

// ---------------------------------------------------------------- browse

export function browse(catalog: Entry[], route: Extract<Route, { page: 'browse' }>) {
  const chips = `<nav class="chips" aria-label="Categories">
    <a class="chip" href="/"${!route.kind ? ' aria-current="page"' : ''}>${icon('browse')}All</a>
    ${KINDS.map((k) => `<a class="chip" href="${href.browse(k.id)}"${route.kind === k.id ? ' aria-current="page"' : ''}>${kindIcon(k.id)}${k.label}</a>`).join('')}
  </nav>`
  const search = `<div class="browse-tools">
    <label class="field-search">${icon('search', 'search-icon')}<input id="browse-search" type="search" placeholder="Search ${catalog.length} components" value="${esc(route.q ?? '')}" autocomplete="off"></label>
    <div class="seg" role="radiogroup" aria-label="Sort"><button type="button" data-sort="recent" aria-pressed="true">${icon('clock')}Recent</button><button type="button" data-sort="az" aria-pressed="false">${icon('az')}A–Z</button></div>
  </div>`
  const head = route.kind
    ? `<h1 class="with-icon"><span class="h-icon">${kindIcon(route.kind)}</span>${kindOf(route.kind).label}</h1><p class="lede">${kindOf(route.kind).blurb} ${catalog.filter((c) => c.kind === route.kind).length} components, each in React, Vue, Svelte, Solid, Angular and Web Components.</p>`
    : `<h1>Motion-first components, Three.js shaders and WebGL for every framework</h1><p class="lede">${catalog.length} components that feel the same in React, Vue, Svelte, Solid, Angular and Web Components: one behaviour core, springs from anime.js, generated adapters. Search the library or browse a category.</p>`
  const body = route.kind
    ? grid(catalog.filter((c) => c.kind === route.kind))
    : KINDS.map((k) => {
        const items = catalog.filter((c) => c.kind === k.id)
        return `<section class="shelf"><header class="shelf-head"><h2>${kindIcon(k.id)}${k.latest}</h2><a href="${href.browse(k.id)}">View all ${items.length}${icon('arrow')}</a></header>${grid(items.slice(0, 4))}</section>`
      }).join('')
  return `<div class="page browse">
    <header class="page-head">${head}<div class="head-row">${chips}${search}</div><div class="fw-row">${icon('eye')}<span>Previews and code in</span>${fwSwitch('Preview framework')}</div></header>
    <div id="browse-body" data-mode="${route.kind ? 'kind' : 'shelves'}">${body}</div>
    <div id="browse-results" hidden></div>
  </div>`
}

// ---------------------------------------------------------------- detail

const table = (head: string[], rows: string[][]) =>
  `<div class="api-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

export function detail(catalog: Entry[], slug: string) {
  const e = catalog.find((c) => c.slug === slug)
  if (!e) return missing()
  const k = kindOf(e.kind)
  const related = catalog.filter((c) => c.kind === e.kind && c.slug !== e.slug).slice(0, 4)
  const api = [
    e.props.length ? `<h3>${icon('props')}Props</h3>${table(['Prop', 'Type', ''], e.props.map((p) => [`<code>${p.name}</code>`, `<code>${esc(p.type)}</code>`, p.optional ? '<span class="muted">optional</span>' : '<span class="req">required</span>']))}` : '',
    e.events.length ? `<h3>${icon('events')}Events</h3>${table(['Event', 'Payload'], e.events.map((v) => [`<code>${v.name}</code>`, `<code>${esc(v.type)}</code>`]))}` : '',
    e.slots.length ? `<h3>${icon('slots')}Slots</h3>${table(['Slot', 'Receives'], e.slots.map((s) => [`<code>${s.name}</code>`, s.arg ? `<code>${esc(s.arg)}</code>` : '<span class="muted">content</span>']))}` : '',
  ].join('')
  return `<div class="page detail" data-slug="${e.slug}" data-pro="${e.pro}" data-kind="${e.kind}">
    <header class="detail-head">
      <div class="detail-copy">
        <h1>${esc(e.title)}</h1>
        <p class="lede"><a class="kind-link" href="${href.browse(e.kind)}">${kindIcon(e.kind)}${k.label}</a> · ${esc(e.description)}</p>
        <div class="tags"><span class="tag-kind">${kindIcon(e.kind)}${k.label}</span><span class="tag-fws">${fwMarks('fw-row-marks')}6 frameworks</span>${e.pro ? `<span class="tag-pro">${icon('gem')}PRO</span>` : `<span class="tag-free">${icon('check')}FREE · MIT</span>`}${e.props.length ? `<span>${icon('props')}${e.props.length} props</span>` : ''}${e.events.length ? `<span>${icon('events')}${e.events.length} event${e.events.length > 1 ? 's' : ''}</span>` : ''}</div>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn primary" data-copy-code><span data-copy-icon>${icon('copy')}</span><span data-copy-label>Copy code</span></button>
        <a class="btn" href="${href.preview(e.slug)}" target="_blank" rel="noopener" data-open-preview>${icon('expand')}Open preview</a>
        <a class="btn" href="/installation/">${icon('terminal')}Installation</a>
        ${e.pro ? `<a class="btn pro" href="/pricing/">${icon('gem')} GET PRO <b>| $99 lifetime</b></a>` : ''}
      </div>
    </header>
    <div class="stage-bar">
      ${fwSwitch()}
      <div class="seg" role="group" aria-label="View"><button type="button" data-view="preview" aria-pressed="true">${icon('eye')}Preview</button><button type="button" data-view="code" aria-pressed="false">${icon('code')}Code</button></div>
    </div>
    <section class="stage" data-view="preview">
      <div class="stage-preview" data-stage></div>
      <div class="stage-code" hidden>
        <div class="code-tabs" role="tablist">
          <button type="button" role="tab" data-file="usage" aria-selected="true">${icon('file')}Usage</button>
          ${e.kind === 'primitive' ? '' : `<button type="button" role="tab" data-file="source" aria-selected="false">${icon('braces')}Component${e.pro ? ` ${icon('lock')}` : ''}</button>`}
          <span class="code-name" data-code-name></span>
        </div>
        <pre class="code"><code data-code>Loading…</code></pre>
      </div>
    </section>
    ${api ? `<section class="api"><h2>${icon('braces')}API</h2>${api}</section>` : ''}
    <section class="api how">
      <h2>${icon('flow')}How it works</h2>
      <div class="flow" aria-label="One spec, six frameworks">
        <div class="flow-node">${icon(e.kind === 'primitive' ? 'blocks' : 'file')}<b>${e.kind === 'primitive' ? 'UI SDK' : `${e.slug}.spec`}</b><small>${e.kind === 'primitive' ? 'accessible primitive' : 'template, props, events'}</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-node core">${icon(e.kind === 'primitive' ? 'palette' : 'command')}<b>${e.pro ? '@uiverse/pro' : e.kind === 'primitive' ? '@uiverse/theme' : '@uiverse/core'}</b><small>${e.kind === 'primitive' ? 'soft, tactile styles' : 'behaviour, springs, gestures'}</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-fan">${Object.entries(FRAMEWORK_LABELS).map(([id, l]) => `<span><span class="fw-logo" style="--fw:${FW_COLORS[id]}">${fwMark(id)}</span>${l}</span>`).join('')}</div>
      </div>
    </section>
    ${related.length ? `<section class="shelf"><header class="shelf-head"><h2>${kindIcon(e.kind)}More ${k.label}</h2><a href="${href.browse(e.kind)}">View all${icon('arrow')}</a></header>${grid(related)}</section>` : ''}
  </div>`
}

// ---------------------------------------------------------------- docs pages

const codeBlock = (code: string, label = '') => `<div class="snippet">${label ? `<div class="snippet-head"><span>${icon(label === 'terminal' ? 'terminal' : 'file')}${label}</span><button type="button" class="snippet-copy" data-copy-text="${esc(code)}">${icon('copy')}<span>Copy</span></button></div>` : ''}<pre class="code"><code>${esc(code)}</code></pre></div>`

export function installation() {
  const steps = [
    ['Install the core and theme', 'Behaviour lives in @uiverse/core; the look in @uiverse/theme. Add the adapter runtime for your framework if it has one.', codeBlock('pnpm add @uiverse/core @uiverse/theme animejs', 'terminal')],
    ['Load the theme once', 'One stylesheet styles every component in every framework. It sits in cascade layers, so your own CSS always wins.', codeBlock("import '@uiverse/theme'\n// Pro: import '@uiverse/pro/styles.css'", 'main.ts')],
    ['Copy a component', 'Open any component, pick your framework and press Copy code. Each file is a thin adapter: it renders the template and wires the core controller.', codeBlock("import { SwipeDeck } from './components/uiverse/swipe-deck'\n\n<SwipeDeck items={trips} onSwipe={(e) => console.log(e.direction)} />", 'App.tsx')],
    ['Restyle with slots and variables', 'Every part has a data-slot and every motion a CSS variable, so you can change the look without touching behaviour.', codeBlock('[data-slot="swipe-deck-card"] {\n  border-radius: 28px;\n}\n:root {\n  --uv-spring-bouncy-duration: 900ms;\n}', 'styles.css')],
  ]
  return `<div class="page doc">
    <header class="page-head"><h1>Installation</h1><p class="lede">uiverse works the same in React, Vue, Svelte, Solid, Angular and plain Web Components. Four steps, whichever you use.</p></header>
    <figure class="doc-figure" aria-label="How uiverse fits together">
      <div class="flow">
        <div class="flow-node">${icon('command')}<b>@uiverse/core</b><small>controllers · springs · gestures</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-node core">${fwMarks('fw-row-marks')}<b>your framework</b><small>a generated adapter per component</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-node">${icon('palette')}<b>@uiverse/theme</b><small>one stylesheet, cascade layers</small></div>
      </div>
    </figure>
    <ol class="steps">${steps.map(([t, d, c], i) => `<li><span class="step-n">${i + 1}</span><div><h2>${icon((['install', 'palette', 'copy', 'sparkles'] as IconName[])[i])}${t}</h2><p>${d}</p>${c}</div></li>`).join('')}</ol>
    <div class="callout">${icon('gem')}<div><b>Pro components</b> need <code>@uiverse/pro</code> (and <code>three</code> for the Three.js scenes). Every Pro component on a page shares one WebGL context, so you can use as many as you like. <a href="/pricing/">See pricing →</a></div></div>
  </div>`
}

export function pricing(catalog: Entry[]) {
  const free = catalog.filter((c) => !c.pro).length
  const pro = catalog.filter((c) => c.pro).length
  return `<div class="page doc pricing">
    <header class="page-head"><h1>Pricing</h1><p class="lede">The core is free and MIT. Pro is one payment for every WebGL and Three.js scene, now and later.</p></header>
    <div class="plans">
      <article class="plan">
        <h2>${icon('blocks')}Open source</h2>
        <p class="price">Free <small>MIT</small></p>
        <ul class="checks">${[`${free} components: UI, motion and primitives`, 'All six frameworks', 'Theme with spring tokens', 'Use in commercial projects'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        <a class="btn" href="/">${icon('browse')}Browse components</a>
      </article>
      <article class="plan featured">
        <h2>${icon('gem')}Pro <i class="tag-pro">PRO</i></h2>
        <p class="price">$99 <small>once · lifetime updates</small></p>
        <ul class="checks">${[`${pro} WebGL and Three.js scenes`, 'One shared WebGL context: any number per page', 'All six frameworks, full source', 'New scenes as they ship'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        <a class="btn primary" href="https://x.com/zernonia" data-checkout>${icon('gem')}Get Pro</a>
      </article>
    </div>
  </div>`
}

export function preview(catalog: Entry[], slug: string) {
  const e = catalog.find((c) => c.slug === slug)
  if (!e) return missing()
  return `<div class="preview-page" data-slug="${e.slug}"><div class="stage-preview" data-stage></div><a class="preview-back" href="${href.detail(e.slug)}">← ${esc(e.title)}</a></div>`
}

export function missing() {
  return `<div class="page doc"><header class="page-head"><h1>Nothing here</h1><p class="lede">That page doesn't exist. <a href="/">Browse components →</a></p></header></div>`
}

export function page(catalog: Entry[], route: Route) {
  switch (route.page) {
    case 'browse': return browse(catalog, route)
    case 'detail': return detail(catalog, route.slug)
    case 'installation': return installation()
    case 'pricing': return pricing(catalog)
    case 'preview': return preview(catalog, route.slug)
    default: return missing()
  }
}
