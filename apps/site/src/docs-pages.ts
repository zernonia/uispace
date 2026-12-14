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
    <ul class="dp-arch-fws">${FW.map(([id, name, c]) => `<li style="--fw:${c}"><span class="fw-logo" style="--fw:${c}">${fwMark(id)}</span>${name}</li>`).join('')}</ul>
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
    <p class="dp-p">The theme declares every colour with <code>light-dark()</code> and sets <code>color-scheme: light dark</code>, so it follows the visitor's system setting with no script. To choose for them, set <code>color-scheme</code> on the page; to pin one part of a page, use <code>data-us-scheme</code>.</p>
    <div class="dp-2">${snippet(':root { color-scheme: dark; }       /* always dark */\n.light { color-scheme: light; }     /* or by class */', 'styles.css')}${snippet('<aside data-us-scheme="dark">\n  <!-- this part stays dark in a light page -->\n</aside>', 'index.html')}</div>
    <h2 class="doc-h2">${icon('palette')}Colours</h2>
    <p class="dp-p">These are the theme's own tokens, live: change them in <b>Customize theme</b> at the bottom of the sidebar and they change here too.</p>
    <div class="dp-swatches">${swatches.map(([v, l]) => `<div class="dp-swatch"><i style="background:var(${v})"></i><b>${l}</b><code>${v}</code></div>`).join('')}</div>
    <div class="dp-charts"><span>${charts}</span><small><code>--us-chart-1</code> to <code>--us-chart-6</code>: chart series, each at least 3:1 against the page in both schemes</small></div>
    ${snippet(':root {\n  --ui-primary: oklch(0.62 0.19 150);   /* a green accent */\n  --ui-radius: 14px;                     /* rounder corners */\n}', 'styles.css')}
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

