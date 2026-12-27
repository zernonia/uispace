// The Docs pages that aren't about one component: Introduction, Themes and modes, Agent skill,
// Accessibility and Changelog (Installation and Using with AI live in render.ts). Each page has
// a picture of what it explains, drawn in HTML and SVG so it pre-renders and follows the theme.
import { KINDS, type Entry, type Kind } from './catalog'
import { icon, fwMark, type IconName } from './icons'
import { kindIcon } from './render'
import { PRO } from '../flags.mjs'
import { PAGE_FAQ } from './seo'
import changelogData from '../data/changelog.json'
import springs from '../data/springs.json'
import compatData from '../data/compat.json'
import bundleData from '../data/bundle.json'

const SITE = 'https://uispace.dev'
const REPO = 'https://github.com/zernonia/uispace'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const FW: [string, string, string][] = [
  ['react', 'React', '#58c4dc'], ['vue', 'Vue', '#42b883'], ['svelte', 'Svelte', '#ff3e00'],
  ['solid', 'Solid', '#4f88c6'], ['angular', 'Angular', '#e23237'], ['web', 'Web Components', '#e0b63e'],
]

/** Questions and answers as the accordion the component pages use; the same pairs go in the page's JSON-LD (seo.ts). */
const mark = (t: string) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>')
export const faqList = (pairs: [string, string][]) =>
  `<ui-accordion class="faq" data-slot="accordion" default-value="q0">${pairs.map(([q, a], i) => {
    const st = i === 0 ? 'data-open=""' : 'data-closed=""'
    return `<ui-accordion-item value="q${i}" data-slot="accordion-item" ${st}><ui-accordion-header><h3 data-slot="accordion-header" ${st}><ui-accordion-trigger><button type="button" data-slot="accordion-trigger" ${st} aria-expanded="${i === 0}">${mark(q)}${icon('chevron', 'faq-chevron')}</button></ui-accordion-trigger></h3></ui-accordion-header><ui-accordion-panel data-slot="accordion-panel"${i === 0 ? ' data-open=""' : ' hidden'}><p>${mark(a)}</p></ui-accordion-panel></ui-accordion-item>`
  }).join('')}</ui-accordion>`

export const snippet = (code: string, label: string, plain = false, raw = false) =>
  `<div class="snippet"${plain || raw ? ' data-plain' : ''}><div class="snippet-head"><span>${icon(plain ? 'terminal' : 'file')}${esc(label)}</span><button type="button" class="snippet-copy" data-slot="button" data-variant="ghost" data-size="sm" data-copy-text="${esc(code)}">${icon('copy')}<span>Copy</span></button></div><pre class="code" tabindex="0"><code>${esc(code)}</code></pre></div>`

export const head = (title: string, lede: string) => `<header class="page-head"><h1>${title}</h1><p class="lede">${lede}</p></header>`
export const next = (links: [string, string, IconName, string][]) =>
  `<nav class="dp-next" aria-label="Read next">${links.map(([label, to, i, note]) => `<a href="${to}">${icon(i)}<span><b>${label}</b><small>${note}</small></span>${icon('arrow', 'dp-next-arrow')}</a>`).join('')}</nav>`

/** A component's card picture (pnpm shots), light and dark, for the pages that show components. */
export const thumb = (e: Entry) => {
  const tall = e.kind === 'block' || e.kind === 'template'
  if (!tall && !e.pic) return `<span class="dp-thumb-empty">${icon('sparkles')}</span>`
  return (['light', 'dark'] as const).map((s) => `<img class="shot-${s}" src="/shots/${e.slug}-${s}.webp" alt="" loading="lazy" decoding="async">`).join('')
}

// ---------------------------------------------------------------- Introduction

export function introduction(catalog: Entry[]) {
  const count = (k: Kind) => catalog.filter((c) => c.kind === k).length
  // One picture per kind: its first entry that has one.
  const kinds = KINDS.filter((k) => count(k.id)).map((k) => {
    const pick = catalog.find((c) => c.kind === k.id && (c.pic || c.kind === 'block' || c.kind === 'template'))
    return `<a class="dp-kind" href="/browse/${k.id}/">
      <span class="dp-kind-pic" inert>${pick ? thumb(pick) : `<span class="dp-kind-icon">${kindIcon(k.id)}</span>`}</span>
      <span class="dp-kind-meta"><b>${k.label}</b><small>${count(k.id)}</small></span>
    </a>`
  }).join('')
  const diagram = `<figure class="doc-figure dp-arch" aria-label="One spec becomes a component in six frameworks">
    <div class="dp-arch-col">
      <div class="dp-box">${icon('braces')}<b>One spec</b><small>template, props, events, slots</small></div>
      <div class="dp-box accent">${icon('command')}<b>@uispace/core</b><small>behaviour, springs, gestures, keyboard</small></div>
    </div>
    <div class="dp-arch-fan" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <ul class="dp-arch-fws">${FW.map(([id, name, c]) => `<li data-for-fw="${id}" style="--fw:${c}"><span class="fw-logo" style="--fw:${c}">${fwMark(id)}</span>${name}</li>`).join('')}</ul>
    <div class="dp-arch-fan out" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <div class="dp-arch-col">
      <div class="dp-box">${icon('palette')}<b>@uispace/theme</b><small>one stylesheet for all six</small></div>
      <div class="dp-box">${icon('browse')}<b>Your app</b><small>the same component, the same motion</small></div>
    </div>
    <figcaption>Each component is written once, as a spec and a controller in <code>@uispace/core</code>. The framework files are generated from the spec and only mount it, so a fix or a new prop lands in all six at once.</figcaption>
  </figure>`
  const ideas: [IconName, string, string][] = [
    ['file', 'Open code', 'A component is a file in your project, not a black box in node_modules. Change its markup, its parts, its props: it is yours. Only the behaviour comes from a package, so fixes still reach you.'],
    ['command', 'One behaviour, six frameworks', 'Drag physics, keyboard maps, timers and state live in a framework-free controller in @uispace/core. React, Vue, Svelte, Solid, Angular and Web Components only render it, so all six act alike.'],
    ['animated', 'Motion first, never in the way', 'Every animation runs on three springs tuned once in the theme. Under reduced motion they finish at once and nothing loops.'],
    ['palette', 'Good defaults, easy to change', 'Components look right alone and together. Colours, radius and motion are CSS variables, every part has a data-slot, and the theme sits in a cascade layer so your CSS wins.'],
    ['registry', 'Easy to get', 'A shadcn registry, plain JSON for every framework, and an MCP server: install from the CLI, from your agent or by hand.'],
    ['a11y', 'Accessible, and checked', 'Roles, labels and keyboard maps come with each component; every one is tested with a real mouse and keyboard in all six frameworks and audited with axe in light and dark.'],
  ]
  return `<div class="page doc dp">
    ${head('Introduction', `uispace is a library of ${catalog.length} components, blocks and page templates that look and move the same in React, Vue, Svelte, Solid, Angular and Web Components. Copy one into your project and it is yours.`)}
    ${diagram}
    <h2 class="doc-h2">${icon('browse')}What's inside</h2>
    <div class="dp-kinds">${kinds}</div>
    <h2 class="doc-h2">${icon('sparkles')}Principles</h2>
    <div class="dp-ideas">${ideas.map(([i, t, d]) => `<div class="dp-idea"><span class="dp-idea-icon">${icon(i)}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
    <h2 class="doc-h2">${icon('browse')}Your framework</h2>
    <div class="ld-fws">${FW.map(([id, name, c]) => `<a href="/${id === 'web' ? 'web-components' : id}/" style="--fw:${c}"><span class="fw-logo" data-lit style="--fw:${c}">${fwMark(id)}</span>${name}</a>`).join('')}<a href="/compare/">${icon('compass')}shadcn/ui for every framework</a></div>
    <h2 class="doc-h2">${icon('faq')}Questions</h2>
    ${faqList(PAGE_FAQ.introduction)}
    <h2 class="doc-h2">${icon('docs')}Start here</h2>
    ${next([
      ['Philosophy', '/philosophy/', 'compass', 'How it works inside, and what each package does'],
      ['Installation', '/installation/', 'install', 'Add uispace with the shadcn CLI or by hand'],
      ['Themes and modes', '/themes/', 'palette', 'Light, dark and your own colours and motion'],
      ['Using with AI', '/ai/', 'sparkles', 'Let your agent find and add components'],
      ['Utilities', '/utilities/', 'utils', 'useMagicKeys, useSpring and 17 more'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Themes and modes

/** A spring's curve as an SVG path, from its linear() stops (overshoot shown above the line). */
function springPath(stops: number[], w = 220, h = 90) {
  const top = 14
  const y = (v: number) => (h - 8 - (v * (h - 8 - top))).toFixed(1)
  return stops.map((v, i) => `${i ? 'L' : 'M'}${((i / (stops.length - 1)) * w).toFixed(1)} ${y(v)}`).join(' ')
}

export function themes() {
  // The same small card, once in each scheme: data-us-scheme pins the tokens to one scheme.
  const sample = (scheme: 'light' | 'dark') => `<div class="dp-sample" data-us-scheme="${scheme}">
    <div class="dp-sample-head"><span class="dp-sample-dot"></span><b>${scheme === 'light' ? 'Light' : 'Dark'}</b><code>data-us-scheme="${scheme}"</code></div>
    <div class="dp-sample-card">
      <div class="dp-sample-row"><b>Pro plan</b><span class="dp-sample-chip">Popular</span></div>
      <p>Every block and template, in all six frameworks.</p>
      <div class="dp-sample-bar"><i style="width:68%"></i></div>
      <div class="dp-sample-row"><span class="dp-sample-switch" aria-hidden="true"><i></i></span><small>Billed yearly</small><span class="dp-sample-btn">Upgrade</span></div>
    </div>
  </div>`
  const swatches: [string, string][] = [
    ['--ui-background', 'Page'], ['--us-raised', 'Cards'], ['--ui-foreground', 'Text'], ['--ui-muted-foreground', 'Quiet text'],
    ['--ui-border', 'Borders'], ['--ui-primary', 'Accent'], ['--us-selected-bg', 'Selected'], ['--ui-destructive', 'Danger'],
  ]
  const charts = [1, 2, 3, 4, 5, 6].map((n) => `<i style="background:var(--us-chart-${n})" title="--us-chart-${n}"></i>`).join('')
  const curves = (springs as { name: string; stops: number[]; ms: number }[]).map((s) => `<div class="dp-spring" style="--ease:var(--us-spring-${s.name});--dur:var(--us-spring-${s.name}-duration)">
      <svg viewBox="0 0 220 90" aria-hidden="true"><line x1="0" x2="220" y1="14" y2="14" class="dp-spring-target"/><path d="${springPath(s.stops)}"/></svg>
      <div class="dp-spring-track" aria-hidden="true"><i></i></div>
      <b>${s.name[0].toUpperCase() + s.name.slice(1)}</b><small><code>--us-spring-${s.name}</code> · ${s.ms}ms</small>
    </div>`).join('')
  return `<div class="page doc dp">
    ${head('Themes and modes', 'One stylesheet styles every component in every framework. It follows light and dark on its own, and its colours, corners and motion are CSS variables you can change anywhere.')}
    <figure class="doc-figure dp-schemes" aria-label="The same card in the light and the dark scheme">${sample('light')}${sample('dark')}</figure>
    <h2 class="doc-h2">${icon('sun')}Light and dark</h2>
    <p class="dp-p">The theme declares every colour with <code>light-dark()</code>, so it follows the page's <code>color-scheme</code>, or a <code>dark</code> class, with no script. With <code>data-us</code> on <code>&lt;html&gt;</code> the page follows the visitor's system setting. To choose for them, set <code>color-scheme</code> on the page; to pin one part of a page, use <code>data-us-scheme</code>.</p>
    <div class="dp-2">${snippet(':root { color-scheme: dark; }       /* always dark */\n.light { color-scheme: light; }     /* or by class */', 'styles.css')}${snippet('<aside data-us-scheme="dark">\n  <!-- this part stays dark in a light page -->\n</aside>', 'index.html')}</div>
    <h2 class="doc-h2">${icon('palette')}Colours</h2>
    <p class="dp-p">These are the theme's own tokens, live: change them in <b>Customize theme</b> at the bottom of the sidebar and they change here too.</p>
    <div class="dp-swatches">${swatches.map(([v, l]) => `<div class="dp-swatch"><i style="background:var(${v})"></i><b>${l}</b><code>${v}</code></div>`).join('')}</div>
    <div class="dp-charts"><span>${charts}</span><small><code>--us-chart-1</code> to <code>--us-chart-6</code>: chart series, each at least 3:1 against the page in both schemes</small></div>
    ${snippet('[data-us] {\n  --ui-primary: oklch(0.62 0.19 150);   /* a green accent */\n  --ui-radius: 14px;                     /* rounder corners */\n}', 'styles.css')}
    <p class="dp-p">The variables live on <code>[data-us]</code>, the mark on every uispace component, so they never touch the rest of your page. With <code>data-us</code> on <code>&lt;html&gt;</code> they cover the whole page, and <code>:root</code> works too (<a href="/css-frameworks/#beside">beside other libraries</a>).</p>
    <h2 class="doc-h2">${icon('animated')}Motion</h2>
    <p class="dp-p">Three springs carry every animation. Each is a CSS <code>linear()</code> easing with its own duration, solved from real spring physics, so a CSS transition and an anime.js tween move alike. Point at a curve to play it.</p>
    <div class="dp-springs">${curves}</div>
    <p class="dp-p">Under <code>prefers-reduced-motion</code> the three durations drop to <code>0ms</code>: everything still reaches its end state, at once.</p>
    <h2 class="doc-h2">${icon('slots')}One part at a time</h2>
    <p class="dp-p">Every part of every component has a <code>data-slot</code>, listed on its page under Anatomy. The theme lives in the <code>uispace</code> cascade layer, so a plain selector of yours wins without <code>!important</code>.</p>
    ${snippet('[data-slot="pricing-slider-thumb"] {\n  border-radius: 6px;\n}\n.checkout {\n  --us-spring-bouncy-duration: 900ms; /* slower here only */\n}', 'styles.css')}
    ${next([
      ['Accessibility', '/accessibility/', 'a11y', 'Keyboard, screen readers and reduced motion'],
      ['Installation', '/installation/', 'install', 'Load the theme once at your entry point'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Agent skill

export function skill(text: string) {
  const steps: [IconName, string, string][] = [
    ['search', 'Know the project', 'Reads the framework, the shadcn setup and where components live.'],
    ['browse', 'Find the component', 'Uses the MCP server if connected, else llms.txt and the registry.'],
    ['install', 'Add it', 'With the shadcn CLI where it exists, by hand everywhere else.'],
    ['palette', 'Make it fit', 'Restyles with tokens and data-slots, never by rewriting behaviour.'],
    ['check', 'Check it', 'Light and dark, the keyboard map, a quiet console.'],
  ]
  const claudeCode = `mkdir -p ~/.claude/skills/uispace\ncurl -o ~/.claude/skills/uispace/SKILL.md ${SITE}/skill/SKILL.md`
  const project = `mkdir -p .claude/skills/uispace\ncurl -o .claude/skills/uispace/SKILL.md ${SITE}/skill/SKILL.md`
  const agents = `# AGENTS.md\nWhen adding UI, follow the uispace skill: ${SITE}/skill/SKILL.md`
  return `<div class="page doc dp">
    ${head('Agent skill', 'A skill teaches your coding agent how uispace works: where to look a component up, how to add it in your framework and how to make it fit, so it reaches for uispace instead of writing a carousel from scratch.')}
    <figure class="doc-figure dp-skill" aria-label="What the agent does with the skill">
      <div class="dp-skill-file">
        <div class="dp-skill-tree in2">${icon('markdown')}<span>skills/uispace/</span><b>SKILL.md</b></div>
        <p>Read by Claude Code, the Claude apps and any agent that loads skills, when a task calls for UI.</p>
      </div>
      <ol class="dp-pipe">${steps.map(([i, t, d], n) => `<li><span class="dp-pipe-n">${n + 1}</span><span class="dp-pipe-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    </figure>
    <h2 class="doc-h2">${icon('install')}Install it</h2>
    <div class="dp-install">
      <div class="ai-card"><b>${icon('terminal')}Any agent, with the skills CLI</b>${snippet('npx skills add zernonia/uispace', 'terminal', true)}</div>
      <div class="ai-card"><b>${icon('plug')}Claude Code, as a plugin</b>${snippet('/plugin marketplace add zernonia/uispace\n/plugin install uispace@uispace', 'Claude Code', true)}</div>
      <div class="ai-card"><b>${icon('terminal')}Claude Code, for every project</b>${snippet(claudeCode, 'terminal', true)}</div>
      <div class="ai-card"><b>${icon('terminal')}Claude Code, this project only</b>${snippet(project, 'terminal', true)}</div>
      <div class="ai-card"><b>${icon('bot')}Claude apps</b><p>Download the skill and upload it as a skill in Claude's settings.</p><a data-slot="button" href="/skill/uispace.skill" download>${icon('install')}Download uispace.skill</a></div>
      <div class="ai-card"><b>${icon('sparkles')}Cursor, Codex and others</b><p>Point the agent at it from your instructions file.</p>${snippet(agents, 'AGENTS.md')}</div>
    </div>
    <p class="dp-p">The skill works on its own, and works best with the <a href="/ai/">uispace MCP server</a> connected: then the agent gets each component's files, packages and usage straight from the registry.</p>
    <h2 class="doc-h2">${icon('markdown')}What it says</h2>
    <div class="dp-skill-text">${snippet(text, 'SKILL.md', false, true)}<a data-slot="button" href="/skill/SKILL.md">${icon('arrow')}Open SKILL.md</a></div>
    <p class="dp-p">It comes with two references the agent opens when it needs them: <a href="/skill/references/restyle.md">restyle.md</a> (tokens, state attributes, the house style) and <a href="/skill/references/agent-ready.md">agent-ready.md</a> (the <a href="/agents/">agent bridge</a>, its marks and a test). Every <code>@uispace/*</code> package also ships the skill and the docs for its own version, in <code>skills/</code> and <code>docs/</code>.</p>
    ${next([['Agents', '/agents/', 'bot', 'Make the interface itself operable by an agent'], ['Using with AI', '/ai/', 'sparkles', 'The MCP server, Copy for AI and llms.txt']])}
  </div>`
}

// ---------------------------------------------------------------- Accessibility

export function accessibility(catalog: Entry[]) {
  const withKeys = catalog.filter((c) => c.keys)
  const bindings = withKeys.reduce((n, c) => n + (c.keys ?? 0), 0)
  const top = [...withKeys].sort((a, b) => (b.keys ?? 0) - (a.keys ?? 0)).slice(0, 8)
  const keys: [string, string][] = [['Tab', 'Moves between controls'], ['← → ↑ ↓', 'Moves within one'], ['Enter', 'Chooses'], ['Space', 'Toggles'], ['Esc', 'Closes or cancels'], ['Home End', 'Jumps to the ends']]
  const promises: [IconName, string, string][] = [
    ['keyboard', 'Every action from the keyboard', 'Each component page lists its keyboard map. Lists, sliders, menus, canvases and maps all move with the arrows, and Escape backs out.'],
    ['eye', 'Visible focus', 'Keyboard focus shows as a ring in the theme’s --ui-ring colour; it is never hidden.'],
    ['docs', 'Names and roles', 'Native elements first, then ARIA roles, labels and live regions where a native element can’t say what something is or that it changed.'],
    ['animated', 'Reduced motion', 'Under prefers-reduced-motion the springs finish at once, loops stop, and canvases draw one still frame.'],
    ['palette', 'Contrast in both schemes', 'Text keeps 4.5:1 in light and dark: coloured text uses the ink tokens (--us-primary-ink, --us-ink-ok, --us-ink-warn, --us-ink-danger), and chart series keep at least 3:1 against the page.'],
    ['check', 'Audited with axe', 'Every component and block preview is checked with axe-core in both schemes; names match the visible text, and scroll areas can be reached from the keyboard.'],
    ['play', 'Tested with real input', 'Components are driven with a real mouse and keyboard in all six frameworks before they ship, and a console warning fails the run.'],
  ]
  return `<div class="page doc dp">
    ${head('Accessibility', 'Motion should never cost anyone the page. Every uispace component can be used with a keyboard, read by a screen reader and calmed by reduced motion, in all six frameworks.')}
    <figure class="doc-figure dp-keys" aria-label="The keys every component answers to">
      <div class="dp-keycaps">${keys.map(([k, a]) => `<div class="dp-key"><span>${k.split(' ').map((x) => `<kbd data-slot="kbd">${x}</kbd>`).join('')}</span><small>${a}</small></div>`).join('')}</div>
      <div class="dp-stats"><div><b>${withKeys.length}</b><small>components with a keyboard map</small></div><div><b>${bindings}</b><small>documented key bindings</small></div><div><b>6</b><small>frameworks, tested with real input</small></div></div>
    </figure>
    <h2 class="doc-h2">${icon('check')}What every component does</h2>
    <div class="dp-ideas">${promises.map(([i, t, d]) => `<div class="dp-idea"><span class="dp-idea-icon">${icon(i)}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
    <h2 class="doc-h2">${icon('animated')}Reduced motion, side by side</h2>
    <figure class="doc-figure dp-motion" aria-label="A spring compared with reduced motion">
      <div class="dp-motion-lane"><small>Default</small><div class="dp-motion-track"><i class="spring"></i></div></div>
      <div class="dp-motion-lane"><small>prefers-reduced-motion</small><div class="dp-motion-track"><i class="instant"></i></div></div>
      <figcaption>Both reach the same place; with reduced motion it gets there without the trip.</figcaption>
    </figure>
    <h2 class="doc-h2">${icon('keyboard')}The richest keyboard maps</h2>
    <div class="dp-keylist">${top.map((e) => `<a class="dp-keyitem" href="/c/${e.slug}/#accessibility"><span class="dp-thumb" inert>${thumb(e)}</span><span><b>${esc(e.title)}</b><small>${e.keys} key bindings</small></span></a>`).join('')}</div>
    <p class="dp-p">Found something that doesn’t work with your screen reader or keyboard? <a href="${REPO}/issues/new">Open an issue</a> with the component and the assistive technology you use.</p>
    ${next([['Themes and modes', '/themes/', 'palette', 'Contrast-safe colours and the motion tokens']])}
  </div>`
}

// ---------------------------------------------------------------- Changelog

type Day = { date: string; notes: { text: string; kind: 'new' | 'improved' | 'fixed'; pro: boolean; commit: string }[]; added: { slug: string; pro: boolean }[] }
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const longDate = (d: string) => {
  const [y, m, day] = d.split('-').map(Number)
  return `${day} ${MONTHS[m - 1]} ${y}`
}

// Releases, newest first: what to know when upgrading. CHANGELOG.md at the repo root says the same.
type Release = { version: string; date: string; summary: string; upgrade: [string, string][]; highlights: string[] }
export const RELEASES: Release[] = [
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


// ---------------------------------------------------------------- Compatibility

// Written by `pnpm test:install` (scripts/test-install.mjs): one report per package manager.
type CompatProject = { id: string; framework: string; state: 'new' | 'existing'; stack: string; via: string; ok: boolean; versions: Record<string, string>; workarounds?: string[]; render?: { mounted: number; of: number; blocks: number } }
type CompatReport = { checked: string; uispace: string; packages: string; registry: string; packageManager: string; items: string[]; projects: CompatProject[] }
const PMS = ['npm', 'pnpm', 'yarn', 'bun'] as const

export function compatibility() {
  const reports = compatData as unknown as Partial<Record<(typeof PMS)[number], CompatReport>>
  const pms = PMS.filter((m) => reports[m])
  const lead = reports.npm ?? reports[pms[0]]
  if (!lead) return `<div class="page doc dp">${head('Compatibility', 'No install check has been recorded yet: run <code>pnpm test:install</code>.')}</div>`
  const fw = (id: string) => FW.find(([x]) => x === id) ?? [id, id, 'currentColor']
  const name = (p: CompatProject) => `${fw(p.framework)[1]}${p.stack && p.framework !== 'web' ? ` + ${p.stack}` : p.framework === 'web' ? ` (${p.stack})` : ''}`
  const via = (p: CompatProject) => (p.via === 'by hand' || p.via === 'hand' ? 'by hand, from the registry JSON' : `the ${p.via} CLI`)
  const cell = (r: CompatReport | undefined, id: string) => {
    const p = r?.projects.find((x) => x.id === id)
    if (!p) return `<span class="cm-cell" data-state="none">Not run</span>`
    return `<span class="cm-cell" data-state="${p.ok ? 'pass' : 'fail'}">${icon(p.ok ? 'check' : 'close')}${p.ok ? 'Pass' : 'Fail'}</span>`
  }
  const list = (xs: readonly string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`)
  // One sentence for each version and day, so an older run is never passed off as this one.
  const checks = [...new Set(pms.map((m) => `${reports[m]!.uispace} ${reports[m]!.checked}`))].map((key) => {
    const own = pms.filter((m) => `${reports[m]!.uispace} ${reports[m]!.checked}` === key)
    const all = own.flatMap((m) => reports[m]!.projects), { uispace, checked, projects } = reports[own[0]]!
    return `uispace ${esc(uispace)}, checked ${longDate(checked)}: <b>${all.filter((p) => p.ok).length} of ${all.length}</b> runs pass, ${projects.length} projects with ${list(own)}.`
  })
  const steps: [IconName, string, string][] = [
    ['terminal', 'Create', 'A fresh app, or an existing one that already has shadcn components'],
    ['registry', 'Add the registry', 'The @uispace namespace in components.json'],
    ['install', `Add ${lead.items.length} items`, 'Components, a map, a data table and a whole template'],
    ['braces', 'Type-check and build', 'Strict TypeScript and the framework’s production build'],
    ['eye', 'Render in Chrome', 'Every item mounts, the theme loads, no console errors'],
  ]
  const workarounds = lead.projects.filter((p) => p.workarounds?.length)
  return `<div class="page doc dp">
    ${head('Compatibility', `Every release is installed into ${lead.projects.length} real projects, new and existing, through each framework’s shadcn CLI or by hand, then built and rendered in a browser. This page is that run’s report.`)}
    <figure class="doc-figure cm-run" aria-label="What each project goes through">
      <ol class="cm-steps">${steps.map(([i, t, d]) => `<li><span class="cm-step-icon">${icon(i)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
      <figcaption>${checks.join(' ')}</figcaption>
    </figure>
    <h2 class="doc-h2">${icon('check')}Results</h2>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Results by project and package manager"><table class="cm-table">
      <thead><tr><th scope="col">Project</th>${pms.map((m) => `<th scope="col">${m}</th>`).join('')}</tr></thead>
      <tbody>${lead.projects.map((p) => `<tr data-for-fw="${p.framework}"><th scope="row"><span class="cm-project"><span class="fw-logo" data-lit style="--fw:${fw(p.framework)[2]}">${fwMark(p.framework)}</span><span><b>${esc(name(p))}<span class="fw-yours">Your framework</span></b><small>${p.state === 'existing' ? 'Existing project' : 'New project'}, ${esc(via(p))}</small></span></span></th>${pms.map((m) => `<td>${cell(reports[m], p.id)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <p class="dp-p">The items: ${lead.items.map((i) => `<a href="/c/${i}/"><code>${i}</code></a>`).join(', ')}. Together they cover a plain component, a chart, a map that loads MapLibre, a data table, a gesture deck and a template that brings its own blocks.</p>
    <h2 class="doc-h2">${icon('layers')}Versions tested</h2>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Versions in each project"><table class="cm-table cm-versions">
      <thead><tr><th scope="col">Project</th><th scope="col">Versions</th></tr></thead>
      <tbody>${lead.projects.map((p) => `<tr data-for-fw="${p.framework}"><th scope="row">${esc(name(p))}<span class="fw-yours">Your framework</span></th><td><span class="cm-chips">${Object.entries(p.versions).map(([k, v]) => `<span class="cm-chip">${esc(k)} <b>${esc(v)}</b></span>`).join('')}</span></td></tr>`).join('')}</tbody>
    </table></div>
    ${workarounds.length ? `<h2 class="doc-h2">${icon('utils')}Known workarounds</h2>
    <p class="dp-p">Where a framework’s own tools disagree with each other, the check does what you would and notes it here. The fixes are on <a href="/installation/#troubleshooting">Installation, Troubleshooting</a>.</p>
    <ul class="notes">${workarounds.flatMap((p) => p.workarounds!.map((w) => `<li><b>${esc(name(p))}:</b> ${mark(w)}</li>`)).join('')}</ul>` : ''}
    <h2 class="doc-h2">${icon('terminal')}Run it yourself</h2>
    <p class="dp-p">The check lives in the repository as <code>scripts/test-install.mjs</code>. It writes the data this page is drawn from.</p>
    ${snippet('pnpm test:install                 # the published packages and registry\npnpm test:install --local         # this checkout, packed and served locally\npnpm test:install --pm pnpm       # with pnpm, yarn or bun instead of npm\npnpm test:install --only svelte-kit', 'Terminal', true)}
    ${next([['Installation', '/installation/', 'install', 'Add uispace to your project'], ['CLI', '/cli/', 'terminal', 'What the shadcn CLIs install']])}
  </div>`
}

// ---------------------------------------------------------------- Package sizes

// From `pnpm check:shake` (scripts/check-shake.mjs): npm pack for each package, esbuild for what an
// app ships.
type SizePkg = { name: string; version: string; packed: number; unpacked: number; files: number; parts: { code: number; docs: number; skill: number; other: number }; dependencies: string[]; peers: string[]; optional: string[] }
type SizeCost = { label: string; note: string; bytes: number; gzip: number }

export function packageSizes() {
  const b = bundleData as unknown as { bundler: string; packages?: SizePkg[]; whole?: SizeCost[]; theme: { bytes: number; gzip: number }; js: { label: string; pkg: string; gzip: number; whole: boolean }[] }
  const pkgs = b.packages ?? [], costs = b.whole ?? []
  const kB = (n: number) => (n >= 1024 * 100 ? Math.round(n / 1024) : Math.round((n / 1024) * 10) / 10).toLocaleString('en')
  const cost = (label: string) => costs.find((c) => c.label === label)
  const dock = cost('Dock in React'), deck = cost('Swipe deck in React'), both = cost('Dock and swipe deck together'), anime = cost('anime.js, as uispace uses it'), maps = cost('MapLibre GL')
  const docs = pkgs.find((p) => p.name === '@uispace/core')?.parts.docs ?? 0

  // 1. What each download is made of. Hovering (or focusing) a row opens what its parts are.
  const PARTS: [keyof SizePkg['parts'], string, string][] = [
    ['code', 'Code and types', 'dist/: the JavaScript and its type declarations'],
    ['docs', 'Docs for agents', 'docs/: components.md and llms.txt, read by coding agents, never bundled'],
    ['skill', 'Agent skill', 'skills/: the uispace skill for coding agents'],
    ['other', 'Other', 'README, licence and package.json'],
  ]
  const pct = (n: number, of: number) => (of ? Math.max(n / of < 0.01 && n ? 1 : 0, Math.round((n / of) * 100)) : 0)
  const maxU = Math.max(...pkgs.map((p) => p.unpacked))
  // The framework package of the framework picked in the header gets the selected tint (site.css).
  const forFw = (name: string) => { const f = name.replace('@uispace/', ''); return ['react', 'vue', 'svelte', 'solid', 'angular', 'web'].includes(f) ? ` data-for-fw="${f}"` : '' }
  const install = pkgs.map((p, i) => {
    const seg = (k: keyof SizePkg['parts']) => (p.parts[k] ? `<span class="sz-seg" data-part="${k}" style="width:${((p.parts[k] / maxU) * 100).toFixed(2)}%"></span>` : '')
    const rows = PARTS.filter(([k]) => p.parts[k]).map(([k, label, what]) => `<li data-row="${k}"><i data-part="${k}"></i><span><b>${label}</b><small>${esc(what)}</small></span><span class="sz-tip-num">${kB(p.parts[k])} kB<small>${pct(p.parts[k], p.unpacked)}%</small></span></li>`).join('')
    const tip = `<span class="sz-tip" role="tooltip" id="sz-tip-${i}"><b class="sz-tip-head"><code>${esc(p.name)}</code> ${esc(p.version)}</b>${p.description ? `<small class="sz-tip-desc">${esc(p.description)}</small>` : ''}<ul>${rows}</ul><small class="sz-tip-foot">${kB(p.packed)} kB to download, ${kB(p.unpacked)} kB on disk, ${p.files} files</small></span>`
    return `<li tabindex="0" aria-describedby="sz-tip-${i}"${forFw(p.name)}><span class="sz-name"><code>${esc(p.name)}</code><span class="fw-yours">Your framework</span></span><span class="sz-bar"><span class="sz-track">${PARTS.map(([k]) => seg(k)).join('')}</span>${tip}</span><span class="sz-num">${kB(p.unpacked)} kB</span></li>`
  }).join('')

  // 2. What a few imports add to an app, gzipped, on a square-root scale so small ones stay visible.
  const ships = costs.filter((c) => c.label !== 'Dock and swipe deck together')
  const maxG = Math.sqrt(Math.max(...ships.map((c) => c.gzip)))
  const shipBars = ships.map((c, i) => `<li tabindex="0" aria-describedby="sz-ship-${i}"><span class="sz-name">${esc(c.label)}<small>${esc(c.note)}</small></span><span class="sz-bar"><span class="sz-track"><span class="sz-seg" data-part="${c.label.startsWith('MapLibre') ? 'heavy' : 'code'}" style="width:${((Math.sqrt(c.gzip) / maxG) * 100).toFixed(2)}%"></span></span><span class="sz-tip" role="tooltip" id="sz-ship-${i}"><b class="sz-tip-head">${esc(c.label)}</b><ul><li><i data-part="${c.label.startsWith('MapLibre') ? 'heavy' : 'code'}"></i><span><b>Gzipped</b><small>What travels over the network</small></span><span class="sz-tip-num">${kB(c.gzip)} kB</span></li><li><i data-part="other"></i><span><b>Minified</b><small>What the browser parses</small></span><span class="sz-tip-num">${kB(c.bytes)} kB</span></li></ul><small class="sz-tip-foot">${c.label.startsWith('MapLibre') ? 'Only the tile maps load it, and only when one is on the page.' : 'Measured with esbuild, the framework itself left out.'}</small></span></span><span class="sz-num">${kB(c.gzip)} kB</span></li>`).join('')

  // 3. Two components share their engines.
  const shared = dock && deck && both ? `<figure class="doc-figure sz-shared" aria-label="Two components share their engines">
      <div class="sz-compare">
        <div><p class="sz-cap">Counted one by one</p><div class="sz-stack"><span style="flex:${dock.gzip}" data-part="code">Dock ${kB(dock.gzip)}</span><span style="flex:${deck.gzip}" data-part="docs">Swipe deck ${kB(deck.gzip)}</span></div><p class="sz-total">${kB(dock.gzip + deck.gzip)} kB</p></div>
        <div><p class="sz-cap">In one app</p><div class="sz-stack" style="width:${((both.gzip / (dock.gzip + deck.gzip)) * 100).toFixed(1)}%"><span style="flex:${both.gzip}" data-part="code">Both ${kB(both.gzip)}</span></div><p class="sz-total">${kB(both.gzip)} kB</p></div>
      </div>
      <figcaption>The dock and the swipe deck each look like 15 to 19 kB on their own, because each count includes anime.js and UI SDK. Together they add ${kB(both.gzip)} kB, not ${kB(dock.gzip + deck.gzip)}: the engines are paid for once.</figcaption>
    </figure>` : ''

  const rows = pkgs.map((p) => `<tr${forFw(p.name)}><th scope="row"><code>${esc(p.name)}</code><span class="fw-yours">Your framework</span><small>${esc(p.version)}</small></th><td>${kB(p.packed)} kB</td><td>${kB(p.unpacked)} kB</td><td>${kB(p.parts.code)} kB</td><td>${p.peers.length ? p.peers.map((x) => `<code>${esc(x)}</code>`).join(' ') : '<span class="muted">none</span>'}${p.optional.length ? `<br><small>optional: ${p.optional.map((x) => `<code>${esc(x)}</code>`).join(' ')}</small>` : ''}</td></tr>`).join('')

  return `<div class="page doc dp">
    ${head('Package sizes', 'How big the uispace packages are to install, and how little of that reaches your users. Two different numbers, and the second is the one that matters.')}
    <div class="sz-kpis">
      <div><b>${dock ? kB(dock.gzip) : '–'} kB</b><span>a springy component in your app, gzipped, engines included</span></div>
      <div><b>${b.js[0] ? kB(b.js[0].gzip) : '–'} kB</b><span>one controller on its own, gzipped</span></div>
      <div><b>${kB(b.theme.gzip)} kB</b><span>the whole theme stylesheet, gzipped, cached once</span></div>
    </div>
    <h2 class="doc-h2">${icon('package')}What you download</h2>
    <p class="dp-p">Each package ships its built code and its types. <code>@uispace/core</code> also carries the docs written for coding agents: <code>docs/components.md</code> (every component's API in one file, about ${(docs / 1048576).toFixed(1)} MB) and <code>llms.txt</code>, plus the agent skill. They ship once, in core, because every other package depends on it; the framework packages are their code, a few tens of kilobytes, and a note pointing to core's docs. None of the docs are imported, so none of them are bundled.</p>
    <figure class="doc-figure sz-chart" aria-label="What each package's files are, unpacked">
      <ul class="sz-bars">${install}</ul>
      <p class="sz-legend">${[['code', 'Code and types'], ['docs', 'Docs for agents'], ['skill', 'Agent skill'], ['other', 'Other']].map(([k, l]) => `<span class="sz-key"><i data-part="${k}"></i>${l}</span>`).join('')}</p>
      <figcaption>Unpacked size of each package on npm, by what its files are. Hover or focus a package for its parts.</figcaption>
    </figure>
    <div class="cm-table-wrap" tabindex="0" role="region" aria-label="Package sizes"><table class="cm-table sz-table">
      <thead><tr><th scope="col">Package</th><th scope="col">Download</th><th scope="col">On disk</th><th scope="col">Of it, code</th><th scope="col">Needs</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <h2 class="doc-h2">${icon('eye')}What your users download</h2>
    <p class="dp-p">An app ships only what it imports. Every package is ES modules, marked free of side effects, so a bundler drops every component you don't use; a component is its generated file plus its controller in <code>@uispace/core</code>. These are measured the way your bundler sees them (${esc(b.bundler)}, then gzipped), with the framework itself left out because your app has it already.</p>
    <figure class="doc-figure sz-chart" aria-label="What each import adds to an app, gzipped">
      <ul class="sz-bars sz-ship">${shipBars}</ul>
      <figcaption>Gzipped, on a square-root scale so the small ones stay visible. Hover or focus one for its minified size.</figcaption>
    </figure>
    <h2 class="doc-h2">${icon('layers')}Engines are shared</h2>
    <p class="dp-p">Most of a springy component's weight is anime.js and the UI SDK gesture helpers, not the component. Each component imports only the parts of anime.js it animates with (all of them together, as uispace uses it, come to ${anime ? kB(anime.gzip) : '20'} kB gzipped). Your first animated component brings them; every one after adds only its own code.</p>
    ${shared}
    <h2 class="doc-h2">${icon('map')}The heavy parts are opt-in</h2>
    <ul class="notes">
      <li><b>Tile maps:</b> the tile, route, cluster, GeoJSON and heatmap maps use MapLibre GL, about ${maps ? kB(maps.gzip) : '280'} kB gzipped. It is an optional peer, installed only when you add one of those maps, and loaded only by them. The drawn maps (choropleth, flow, globe, dot) don't use it.</li>
      <li><b>WebGL scenes</b> live in <code>@uispace/scenes</code>, a separate package, and each is a few kilobytes of shader on raw WebGL.</li>
      <li><b>The theme</b> is one stylesheet for every component, ${kB(b.theme.gzip)} kB gzipped. Bundlers can't tree-shake CSS, so it is loaded once and cached; see <a href="/philosophy/">Philosophy</a> for its parts.</li>
    </ul>
    <h2 class="doc-h2">${icon('ruler')}How these are measured</h2>
    <p class="dp-p">Every number on this page comes from <code>pnpm check:shake</code> in the repository, run on each release: <code>npm pack --dry-run</code> for each package, and esbuild bundles of real imports for what an app ships. The same script fails the build if importing one thing starts dragging in another.</p>
    ${next([['Philosophy', '/philosophy/', 'docs', 'Why it is built this way'], ['Installation', '/installation/', 'install', 'Add uispace to your project']])}
  </div>`
}
