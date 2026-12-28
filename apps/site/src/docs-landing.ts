// Landing pages people search their way to: one per framework ("Vue components", "Angular
// component library") and the comparisons with the libraries uispace is weighed against. Each
// answers its question in the first lines, shows it (a figure, real code, pictures of the
// components) and ends with the questions asked about it, which also go in the page's JSON-LD
// (PAGE_FAQ in seo.ts). Facts about other libraries are theirs to change: each comparison says
// when it was checked and links to the source.
import { FW_PAGES, KINDS, pathIn, type Doc, type Entry, type FwPage, type Kind } from './catalog'
import { icon, fwMark, type IconName } from './icons'
import { FW, faqList, head, next, snippet, thumb } from './docs-kit'
import { PAGE_FAQ } from './seo'

const SITE = 'https://uispace.dev'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const an = (name: string) => (/^[AEIO]/.test(name) ? 'an' : 'a')

// ---------------------------------------------------------------- frameworks

/** The page's framework as the rest of the site names it. */
export const fwId = (page: FwPage) => (page === 'web-components' ? 'web' : page)

interface FwInfo {
  name: string
  /** How a component arrives in this framework. */
  file: string
  /** Meta frameworks it is used in. */
  apps: string
  cli: 'name' | 'url' | 'hand'
  cliName?: string
  /** What is particular to this framework, as short facts. */
  notes: [IconName, string, string][]
}

const INFO: Record<FwPage, FwInfo> = {
  react: {
    name: 'React', file: 'a <code>.tsx</code> file', apps: 'Next.js, React Router, TanStack Start and Vite', cli: 'name', cliName: 'shadcn',
    notes: [
      ['file', 'A typed .tsx file', 'Props, slots and event payloads are typed. The file is marked <code>\'use client\'</code>, so it drops into the Next.js App Router.'],
      ['command', 'State outside React', 'The controller is read with <code>useSyncExternalStore</code>, so a drag or a spring never re-renders more than the part that moves.'],
      ['utils', 'Hooks', 'Utilities are hooks: <code>useSpring</code>, <code>useMagicKeys</code>, <code>useElementSize</code> and the rest, from <code>@uispace/react</code>.'],
    ],
  },
  vue: {
    name: 'Vue', file: 'a single-file <code>.vue</code> component', apps: 'Nuxt and Vite', cli: 'name', cliName: 'shadcn-vue',
    notes: [
      ['file', 'A single-file component', '<code>&lt;script setup lang="ts"&gt;</code> with typed props and emits; events are plain <code>@event</code> listeners and slots are Vue slots.'],
      ['command', 'Vue reactivity at the edge', 'The controller holds the behaviour; the component turns its state into refs, so templates and watchers work as usual.'],
      ['utils', 'Composables', 'Utilities are composables: <code>useSpring</code>, <code>useMagicKeys</code>, <code>useDark</code> and the rest, from <code>@uispace/vue</code>.'],
    ],
  },
  svelte: {
    name: 'Svelte', file: 'a <code>.svelte</code> component', apps: 'SvelteKit and Vite', cli: 'url', cliName: 'shadcn-svelte',
    notes: [
      ['file', 'A .svelte file', '<code>&lt;script lang="ts"&gt;</code> with typed props; events are callback props and slots are snippets you pass in.'],
      ['command', 'No extra runtime', 'The component mounts the shared controller and renders its state; nothing else is added to your bundle.'],
      ['utils', 'Reactive helpers', 'Utilities come from <code>@uispace/svelte</code>: <code>useSpring</code>, <code>useScroll</code>, <code>useLocalStorage</code> and the rest.'],
    ],
  },
  solid: {
    name: 'Solid', file: 'a <code>.tsx</code> file', apps: 'SolidStart and Vite', cli: 'hand',
    notes: [
      ['file', 'A typed .tsx file', 'Props and event payloads are typed, and the component reads like any other Solid component in your project.'],
      ['command', 'Fine-grained by nature', 'The controller’s state becomes signals, so only the text or attribute that changed is touched.'],
      ['utils', 'Primitives', 'Utilities come from <code>@uispace/solid</code> as <code>useX</code> functions that return accessors.'],
    ],
  },
  angular: {
    name: 'Angular', file: 'a standalone component', apps: 'the Angular CLI and Angular SSR', cli: 'hand',
    notes: [
      ['file', 'A standalone component', 'Add it to <code>imports</code> and use its <code>us-…</code> selector, with inputs in <code>[brackets]</code> and outputs in <code>(parentheses)</code>.'],
      ['command', 'Mounted after render', 'The controller mounts in <code>afterNextRender</code>, so the component renders on the server and wakes up in the browser.'],
      ['utils', 'Injectables', 'Utilities are <code>injectX</code> functions from <code>@uispace/angular</code>: <code>injectSpring</code>, <code>injectMagicKeys</code> and the rest.'],
    ],
  },
  'web-components': {
    name: 'Web Components', file: 'a custom element', apps: 'plain HTML, Astro, Lit, Rails, Laravel or any page with a script tag', cli: 'hand',
    notes: [
      ['file', 'A custom element', 'Call its <code>define…()</code> once and use <code>&lt;us-…&gt;</code> anywhere; set properties and listen for events like on any element.'],
      ['command', 'No framework needed', 'The element mounts the same controller the framework versions use, so it behaves the same without React or Vue on the page.'],
      ['utils', 'Plain functions', 'Utilities are <code>createX</code> functions from <code>@uispace/web</code>, with <code>get</code> and <code>subscribe</code>.'],
    ],
  },
}

/** The questions each framework page answers; seo.ts puts the same pairs in the page's JSON-LD. */
const fwFaq = (page: FwPage): [string, string][] => {
  const f = INFO[page]
  const n = f.name
  const install = f.cli === 'name' ? `With the ${f.cliName} CLI: add the \`@uispace\` registry to \`components.json\`, then run \`npx ${f.cliName}@latest add @uispace/<slug>\`.` : f.cli === 'url' ? `With the ${f.cliName} CLI, by the component's URL: \`npx ${f.cliName}@latest add ${SITE}/r/shadcn-svelte/<slug>.json\`.` : `Install \`@uispace/core\`, \`@uispace/theme\` and \`animejs\`, import the theme once, then copy the component's file from its page. A uispace CLI for ${n} is on the way.`
  return [
    [`Does uispace work with ${n}?`, `Yes. Every component, block, chart and template on this site comes as ${f.file.replace(/<[^>]+>/g, '`')} for ${n}, generated from the same spec as the other five frameworks. It runs in ${f.apps}.`],
    [`How do I add a uispace component to ${an(n)} ${n} project?`, `${install} The file lands in your project and is yours to edit.`],
    ...(page === 'react' ? [] : [[`Is there a shadcn/ui for ${n}?`, SHADCN_FOR[page]] as [string, string]]),
    [`Is it a wrapper around a React library?`, `No. The behaviour (state, keyboard, gestures, springs) is written once in a framework-free controller in \`@uispace/core\`. The ${n} file only renders that controller's state, so there is no React, and no second runtime, in your bundle.`],
    [`Do the ${n} components animate the same as the others?`, 'Yes. Every animation runs through anime.js on three springs set in the theme, so a sheet, a tab indicator or a chart moves the same in every framework, and stops under reduced motion.'],
    ['Do I need Tailwind CSS?', 'No. One stylesheet, `@uispace/theme`, styles every component with CSS variables and `data-slot` selectors in cascade layers. It also works alongside Tailwind v4.'],
  ]
}

const SHADCN_FOR: Record<FwPage, string> = {
  react: '',
  vue: 'shadcn/ui’s own components are written for React. For Vue the usual answer is shadcn-vue, a separate community port built on Reka UI and Tailwind CSS. uispace is another route: the same copy-and-own model, with every component generated for Vue and five other frameworks from one spec, and it installs with the shadcn-vue CLI.',
  svelte: 'shadcn/ui’s own components are written for React. For Svelte the usual answer is shadcn-svelte, a separate community port built on Bits UI and Tailwind CSS. uispace is another route: the same copy-and-own model, with every component generated for Svelte and five other frameworks from one spec, and it installs with the shadcn-svelte CLI.',
  solid: 'shadcn/ui’s own components are written for React. For Solid there are community ports such as SolidUI and shadcn-solid, built on Kobalte and Tailwind CSS. uispace is another route: the same copy-and-own model, with every component generated for Solid and five other frameworks from one spec.',
  angular: 'shadcn/ui’s own components are written for React. For Angular the usual answer is spartan/ui, which pairs headless primitives from npm with shadcn-style styles you copy in. uispace is another route: the same copy-and-own model, with every component generated for Angular and five other frameworks from one spec, and no Tailwind needed.',
  'web-components': 'shadcn/ui’s own components are written for React, and it has no custom-element version of its own. uispace components come as custom elements that work in any page or framework, generated from the same spec as the React, Vue, Svelte, Solid and Angular versions.',
}

const POPULAR = ['tabs', 'dialog', 'select', 'date-picker', 'combobox', 'data-table', 'command', 'toast', 'sheet', 'area-chart', 'pricing-toggle', 'kanban', 'file-upload', 'swipe-deck', 'number-ticker', 'sidebar']

export function frameworkPage(catalog: Entry[], page: FwPage, doc?: Doc) {
  const f = INFO[page]
  const id = fwId(page)
  const color = FW.find(([x]) => x === id)![2]
  const count = (k: Kind) => catalog.filter((c) => c.kind === k).length
  const usage = doc?.usage?.[id]
  const packages = (doc?.install as Record<string, string[]> | undefined)?.[id] ?? ['@uispace/core', '@uispace/theme', 'animejs']
  const figure = `<figure class="doc-figure dp-arch ld-arch" aria-label="One spec becomes ${an(f.name)} ${esc(f.name)} component">
    <div class="dp-arch-col">
      <div class="dp-box">${icon('braces')}<b>One spec</b><small>template, props, events, slots</small></div>
      <div class="dp-box accent">${icon('command')}<b>@uispace/core</b><small>behaviour, springs, gestures, keyboard</small></div>
    </div>
    <div class="dp-arch-fan" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <ul class="dp-arch-fws">${FW.map(([x, name, c]) => `<li style="--fw:${c}"${x === id ? ' data-on' : ''}><span class="fw-logo" style="--fw:${c}"${x === id ? ' data-lit' : ''}>${fwMark(x)}</span>${name}</li>`).join('')}</ul>
    <div class="dp-arch-fan out" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <div class="dp-arch-col">
      <div class="dp-box">${icon('palette')}<b>@uispace/theme</b><small>one stylesheet, no Tailwind needed</small></div>
      <div class="dp-box">${icon('browse')}<b>Your ${esc(f.name)} app</b><small>${f.file}, yours to edit</small></div>
    </div>
    <figcaption>The ${esc(f.name)} file is generated from the same spec as the other five. It only renders the controller in <code>@uispace/core</code>, so a fix or a new prop reaches ${esc(f.name)} the day it reaches the rest.</figcaption>
  </figure>`
  const kinds = KINDS.filter((k) => count(k.id)).map((k) => {
    const pick = catalog.find((c) => c.kind === k.id && (c.pic || c.kind === 'block' || c.kind === 'template'))
    return `<a class="dp-kind" href="/browse/${k.id}/" data-fw-pick="${id}">
      <span class="dp-kind-pic" inert>${pick ? thumb(pick) : `<span class="dp-kind-icon">${icon('sparkles')}</span>`}</span>
      <span class="dp-kind-meta"><b>${k.label}</b><small>${count(k.id)}</small></span>
    </a>`
  }).join('')
  const popular = POPULAR.map((s) => catalog.find((c) => c.slug === s)).filter((c): c is Entry => !!c).slice(0, 12)
  const cards = popular.map((c) => `<a class="dp-kind" href="${pathIn(`/c/${c.slug}/`, id)}">
      <span class="dp-kind-pic" inert>${thumb(c)}</span>
      <span class="dp-kind-meta"><b>${esc(c.title)} for ${esc(f.name)}</b></span>
    </a>`).join('')
  const install = f.cli === 'name'
    ? `${p(`uispace is a shadcn registry, so the <code>${f.cliName}</code> CLI you may already use adds its components. Name the registry once in <code>components.json</code>:`)}
      ${snippet(`"registries": {\n  "@uispace": "${SITE}/r/${id === 'react' ? '' : `shadcn-${id}/`}{name}.json"\n}`, 'components.json')}
      ${p('Then add what you need by name. The file, its packages and the theme import are put in place:')}
      ${snippet(`npx ${f.cliName}@latest add @uispace/tabs @uispace/pricing-toggle`, 'Terminal', true)}`
    : f.cli === 'url'
      ? `${p(`uispace is a shadcn registry, and the <code>${f.cliName}</code> CLI adds its components by URL (it doesn’t read <code>@uispace/</code> names yet). The file, its packages and the theme import are put in place:`)}
      ${snippet(`npx ${f.cliName}@latest add ${SITE}/r/shadcn-svelte/tabs.json`, 'Terminal', true)}`
      : `${p(`Install the packages, import the theme once, then copy a component’s file from its page (pick ${esc(f.name)} in the sidebar and press Copy code). A uispace CLI for ${esc(f.name)} is on the way.`)}
      ${snippet(`pnpm add ${packages.join(' ')}`, 'Terminal', true)}
      ${snippet('@import "@uispace/theme";', 'styles.css')}`
  return `<div class="page doc dp ld" style="--fw:${color}">
    ${head(`${esc(f.name)} components, with motion built in`, `uispace is a free, MIT library of ${catalog.length} components, blocks, charts and page templates for ${esc(f.name)}. Each one arrives as ${f.file} in your project, with its keyboard, focus and spring animation already done, and looks and moves the same as it does in five other frameworks.`)}
    <p class="ld-actions"><a data-slot="button" href="/browse/ui/" data-fw-pick="${id}">Browse the ${esc(f.name)} components${icon('arrow')}</a><a data-slot="button" data-variant="outline" href="/installation/" data-fw-pick="${id}">Installation</a></p>
    ${figure}
    ${h2('install', `Add one to ${an(f.name)} ${esc(f.name)} project`, 'install')}
    ${install}
    ${usage ? `${h2('file', `What it looks like in ${esc(f.name)}`, 'usage')}${p(`A component is a file in your project, not a black box in <code>node_modules</code>. This is the rating summary in ${esc(f.name)}; every component page shows its own.`)}${snippet(usage, id === 'vue' ? 'App.vue' : id === 'svelte' ? 'App.svelte' : id === 'angular' ? 'app.component.ts' : id === 'web' ? 'main.ts' : 'App.tsx')}` : ''}
    ${h2('sparkles', `Made for ${esc(f.name)}`, 'native')}
    <div class="dp-ideas">${f.notes.map(([i, t, d]) => `<div class="dp-idea"><span class="dp-idea-icon">${icon(i)}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
    ${h2('scale', `shadcn/ui for ${esc(f.name)}`, 'shadcn')}
    ${shadcnFor(page)}
    ${h2('browse', `What you get in ${esc(f.name)}`, 'inside')}
    ${p(`Everything on this site is available for ${esc(f.name)}. Open a group to browse it with ${esc(f.name)} code.`)}
    <div class="dp-kinds">${kinds}</div>
    ${h2('play', `Popular ${esc(f.name)} components`, 'popular')}
    <div class="dp-kinds">${cards}</div>
    ${h2('docs', `Every ${esc(f.name)} component`, 'all')}
    ${p(`All ${catalog.length}, by name. Each opens with its ${esc(f.name)} code, install command and a live example.`)}
    <div class="ld-all">${KINDS.filter((k) => count(k.id)).map((k) => `<section><h3>${esc(f.name)} ${k.id === 'ui' ? 'UI components' : k.id === 'animated' ? 'motion components' : k.id === 'three' || k.id === 'webgl' ? `${k.label} scenes` : k.label.toLowerCase()}<small>${count(k.id)}</small></h3><ul>${catalog.filter((c) => c.kind === k.id).sort((a, b) => a.title.localeCompare(b.title)).map((c) => `<li><a href="${pathIn(`/c/${c.slug}/`, id)}">${esc(c.title)}</a></li>`).join('')}</ul></section>`).join('')}</div>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(PAGE_FAQ[`for-${page}`])}
    ${h2('docs', 'Other frameworks', 'others')}
    <div class="ld-fws">${FW_PAGES.filter((x) => x !== page).map((x) => { const c = FW.find(([y]) => y === fwId(x))!; return `<a href="/${x}/" style="--fw:${c[2]}"><span class="fw-logo" data-lit style="--fw:${c[2]}">${fwMark(c[0])}</span>${INFO[x].name}</a>` }).join('')}</div>
    ${next([
      ['Installation', '/installation/', 'install', 'The CLI, or four steps by hand'],
      ['Introduction', '/introduction/', 'info', 'What uispace is and how it is built'],
      ['shadcn/ui for every framework', '/compare/', 'compass', 'uispace next to shadcn/ui, its ports and others'],
    ])}
  </div>`
}

/** Where shadcn/ui stands in this framework, and how uispace relates: the question people arrive with. */
function shadcnFor(page: FwPage) {
  const f = INFO[page]
  const r = RIVALS.find((x) => x.port === page)
  const link = r ? `<a href="/compare/${r.slug}/">uispace vs ${esc(r.name)}</a>` : ''
  const lead = page === 'react'
    ? `shadcn/ui is written for React, so here you can use either, or both: uispace installs with the same <code>shadcn</code> CLI and sits beside your shadcn/ui components. What it adds is motion built in, a look that doesn’t depend on Tailwind, and the same components in five more frameworks when you need them.`
    : r
      ? `shadcn/ui’s own components are written for React. In ${esc(f.name)} the usual route is ${esc(r.name)}, ${r.what}. uispace is the other route: the same copy-and-own model, but each component is generated for ${esc(f.name)} from the spec it shares with five other frameworks, styled by one stylesheet instead of Tailwind classes, with spring animation built in.`
      : `shadcn/ui’s own components are written for React, and it has no custom-element version of its own. uispace gives you the same copy-and-own model as custom elements: <code>&lt;us-…&gt;</code> tags that work in any page or framework, generated from the spec the React, Vue, Svelte, Solid and Angular versions share.`
  return `${p(lead)}<div class="ld-fws">${link ? `<a href="/compare/${r!.slug}/">${icon('scale')}uispace vs ${esc(r!.name)}</a>` : ''}<a href="/compare/">${icon('compass')}shadcn/ui for every framework</a></div>`
}

export const fwMeta = (page: FwPage, count: number) => ({
  title: `${INFO[page].name} components: a shadcn-style UI library with motion built in | uispace`,
  description: `${count} free, MIT components, blocks, charts and page templates for ${INFO[page].name}. Copy and own them like shadcn/ui, with keyboard, focus and spring animation built in. No Tailwind needed.`,
})
export const fwName = (page: FwPage) => INFO[page].name

// Filled here, once, so seo.ts and the page print the same pairs.
for (const page of FW_PAGES) PAGE_FAQ[`for-${page}`] = fwFaq(page)

// ---------------------------------------------------------------- comparisons

const CHECKED = 'December 2026'

interface Rival {
  slug: string
  name: string
  url: string
  /** One line on what it is, in its own terms. */
  what: string
  /** Frameworks its own components are written for (ids as in FW). */
  fws: string[]
  /** The project it suits, as in "choose it for …". */
  stack: string
  /** A port of shadcn/ui to one framework: that framework's page links here. */
  port?: FwPage
  rows: [string, string, string][] // topic, uispace, them
  pickThem: string[]
  pickUs: string[]
  together: string
  faq: [string, string][]
}

const US = {
  license: 'MIT, free',
  styling: 'One stylesheet (<code>@uispace/theme</code>): CSS variables, <code>data-slot</code> selectors, cascade layers. No Tailwind needed; works beside Tailwind v4',
  motion: 'Built in: every animation runs on anime.js, on three springs set in the theme',
  install: 'shadcn CLI and registry for React, Vue and Svelte; copy the file for Solid, Angular and Web Components',
  own: 'You own the file; behaviour stays in <code>@uispace/core</code>, so fixes still reach you',
}

export const RIVALS: Rival[] = [
  {
    slug: 'shadcn-ui', name: 'shadcn/ui', url: 'https://ui.shadcn.com',
    what: 'the open-code React component collection and CLI that made copying components into your project the norm',
    fws: ['react'], stack: 'a React and Tailwind project', port: 'react',
    rows: [
      ['Frameworks', 'React, Vue, Svelte, Solid, Angular and Web Components, generated from one spec', 'React. Vue, Svelte, Solid and Angular have separate community ports'],
      ['Primitives underneath', 'UI SDK, in every framework', 'Base UI by default since July 2026, with Radix and React Aria as other bases'],
      ['Styling', US.styling, 'Tailwind CSS classes in each component file'],
      ['Motion', US.motion, 'Light CSS transitions; richer motion is yours to add'],
      ['What is in it', 'Primitives, UI components, blocks, charts, maps, motion components and page templates', 'Components, blocks and charts, in several built-in styles'],
      ['Installing', US.install, 'The <code>shadcn</code> CLI; its registry format is what uispace publishes in'],
      ['Updates', US.own, 'You own the whole file, behaviour included; updates are re-added or merged by hand'],
      ['Licence', US.license, 'MIT, free'],
    ],
    pickThem: ['Your team is on React and Tailwind and plans to stay there.', 'You want the largest ecosystem: third-party registries, templates and tutorials mostly target it.', 'You want every line of a component, behaviour included, in your own repository.'],
    pickUs: ['You work in Vue, Svelte, Solid, Angular or without a framework, or across more than one.', 'You want springs, gestures and layout animation done, and the same in every framework.', 'You would rather not depend on Tailwind for a component’s look.'],
    together: 'They share a CLI and a registry format, so a React project can use both: <code>npx shadcn@latest add @uispace/swipe-deck</code> puts a uispace component beside your shadcn/ui ones.',
    faq: [
      ['Is uispace a shadcn/ui alternative?', 'For React it can stand in for shadcn/ui or sit beside it; they install with the same CLI. For Vue, Svelte, Solid, Angular and Web Components it is a way to get the same open-code model from one source instead of a separate port per framework.'],
      ['Can I use uispace and shadcn/ui in the same project?', 'Yes. uispace is a shadcn registry: add `@uispace` to `components.json` and `npx shadcn@latest add @uispace/<slug>` puts its components beside your shadcn/ui ones. uispace’s theme sits in its own cascade layers, so the two styles don’t fight.'],
      ['Does uispace need Tailwind CSS like shadcn/ui?', 'No. shadcn/ui components are styled with Tailwind classes. uispace components are styled by one stylesheet, `@uispace/theme`, and work with or without Tailwind.'],
      ['What is the main difference between uispace and shadcn/ui?', 'Reach and motion. shadcn/ui’s own components are written for React. Each uispace component is generated for six frameworks from one spec, with its behaviour in a shared package and spring animation built in.'],
    ],
  },
  {
    slug: 'magic-ui', name: 'Magic UI', url: 'https://magicui.design',
    what: 'a free, open-source set of animated React components and effects, made as a companion to shadcn/ui',
    fws: ['react'], stack: 'a React and Tailwind landing page',
    rows: [
      ['Frameworks', 'React, Vue, Svelte, Solid, Angular and Web Components', 'React'],
      ['Built with', 'UI SDK primitives, anime.js, plain CSS', 'React, TypeScript, Tailwind CSS and Motion'],
      ['Focus', 'A whole interface: primitives, forms, tables, charts, maps, blocks and templates, plus motion components', 'Animated components and effects for landing pages: backgrounds, text effects, marquees, bento grids'],
      ['Styling', US.styling, 'Tailwind CSS classes'],
      ['Motion', US.motion, 'Motion (formerly Framer Motion), per component'],
      ['Installing', US.install, 'The <code>shadcn</code> CLI, or copy and paste'],
      ['Licence', US.license, 'Free and open source; Magic UI Pro sells templates'],
    ],
    pickThem: ['You are building a React and Tailwind landing page and want eye-catching effects quickly.', 'You already use shadcn/ui and want motion pieces that share its variables.', 'You want its paid landing page templates.'],
    pickUs: ['You need the same components outside React.', 'You want the app’s everyday parts (dialogs, selects, tables, date pickers, charts) and the animated ones from one library, moving alike.', 'You would rather not add Tailwind and Motion to get them.'],
    together: 'In a React and Tailwind project they can sit side by side: both install with the shadcn CLI, and uispace’s theme stays in its own cascade layers.',
    faq: [
      ['Is uispace a Magic UI alternative?', 'For animated components, yes: uispace has motion components (decks, docks, sheets, marquees, text effects) and animated blocks. It differs in reach: it also covers primitives, forms, tables, charts and maps, and every component comes for six frameworks.'],
      ['Is there a Magic UI for Vue, Svelte or Angular?', 'Magic UI’s own components are written for React. uispace’s animated components are generated for Vue, Svelte, Solid, Angular and Web Components as well as React, from one spec.'],
      ['Does uispace use Framer Motion?', 'No. uispace animates with anime.js, on three springs set once in the theme, so it works the same outside React.'],
    ],
  },
  {
    slug: 'aceternity-ui', name: 'Aceternity UI', url: 'https://ui.aceternity.com',
    what: 'a React component library for landing pages, with free copy-and-paste components and paid blocks and templates',
    fws: ['react'], stack: 'a React and Next.js landing page',
    rows: [
      ['Frameworks', 'React, Vue, Svelte, Solid, Angular and Web Components', 'React and Next.js'],
      ['Built with', 'UI SDK primitives, anime.js, plain CSS', 'React, Next.js, Tailwind CSS and Motion (Framer Motion)'],
      ['Focus', 'A whole interface: primitives, forms, tables, charts, maps, blocks and templates, plus motion components', 'Bold landing page effects: 3D cards, spotlights, animated backgrounds, hero sections'],
      ['Styling', US.styling, 'Tailwind CSS classes'],
      ['Motion', US.motion, 'Motion (Framer Motion), per component'],
      ['Installing', US.install, 'Copy the code, or the <code>shadcn</code> CLI'],
      ['Licence', US.license, 'Free components under its own licence, for personal and commercial use; a paid plan for premium blocks and templates'],
    ],
    pickThem: ['You want a striking React and Next.js landing page and like its look.', 'You are happy on Tailwind and Motion.', 'You want its premium templates and blocks.'],
    pickUs: ['You need the same components outside React and Next.js.', 'You are building the product as well as the landing page, and want its dialogs, tables and charts from the same library.', 'You want an MIT licence on everything you copy.'],
    together: 'Both install with the shadcn CLI in a React project, so a uispace table or chart can sit on a page with Aceternity effects.',
    faq: [
      ['Is uispace an Aceternity UI alternative?', 'For animated sections and effects it overlaps: uispace has motion components, animated blocks and page templates. It is broader (primitives, forms, tables, charts, maps) and quieter in style, and every component comes for six frameworks under MIT.'],
      ['Is there an Aceternity UI for Vue or Svelte?', 'Aceternity UI is built for React and Next.js. uispace components are generated for Vue, Svelte, Solid, Angular and Web Components as well as React.'],
      ['Is uispace free for commercial projects?', 'Yes. The components on this site are MIT licensed, for personal and commercial work.'],
    ],
  },
]

/** The community ports of shadcn/ui: one project per framework, each on its own primitives. */
const port = (o: { slug: string; name: string; url: string; fw: FwPage; id: string; fwName: string; what: string; primitives: string; inside: string; install: string; licence: string; together: string; extra?: string }): Rival => ({
  slug: o.slug, name: o.name, url: o.url, what: o.what, fws: [o.id], stack: `${/^[AEIO]/.test(o.fwName) ? 'an' : 'a'} ${o.fwName} and Tailwind project that wants shadcn/ui’s look`, port: o.fw,
  rows: [
    ['Frameworks', 'React, Vue, Svelte, Solid, Angular and Web Components, generated from one spec', `${o.fwName}. Other frameworks have their own, separate ports`],
    ['Primitives underneath', 'UI SDK, the same in every framework', o.primitives],
    ['Styling', US.styling, 'Tailwind CSS classes in each component file'],
    ['Motion', US.motion, 'Follows shadcn/ui: light transitions; richer motion is yours to add'],
    ['What is in it', 'Primitives, UI components, blocks, charts, maps, motion components and page templates', o.inside],
    ['Installing', US.install, o.install],
    ['Across frameworks', 'One library: the same component, props and motion in all six', `A different project, API and release schedule per framework`],
    ['Licence', US.license, o.licence],
  ],
  pickThem: [`Your team is on ${o.fwName} and Tailwind and plans to stay there.`, 'You want shadcn/ui’s look and component list as closely as possible.', `You want a project with an established ${o.fwName} community behind it.`],
  pickUs: [`You ship in ${o.fwName} and at least one other framework, and want one design system for both.`, 'You want springs, gestures and layout animation built in.', 'You would rather not depend on Tailwind for a component’s look, or you want charts, maps, blocks and templates from the same library.'],
  together: o.together,
  faq: [
    [`Is there a shadcn/ui for ${o.fwName}?`, `shadcn/ui’s own components are written for React. For ${o.fwName} the usual answer is ${o.name}, ${o.what}.${o.extra ? ` ${o.extra}` : ''} uispace is another route: the same copy-and-own model, with every component generated for ${o.fwName} and five other frameworks from one spec.`],
    [`Is uispace ${/^[AEIO]/i.test(o.name) ? 'an' : 'a'} ${o.name} alternative?`, `Yes, for ${o.fwName} projects that want to own their component files. It differs in three ways: it is one library across six frameworks instead of a port per framework, it is styled by one stylesheet instead of Tailwind classes, and spring animation is built in.`],
    [`Can I use uispace with ${o.name}?`, o.together.replace(/<\/?code>/g, '`')],
    ['Does uispace need Tailwind CSS?', 'No. One stylesheet, `@uispace/theme`, styles every component with CSS variables and `data-slot` selectors in cascade layers. It also works alongside Tailwind v4.'],
  ],
})

RIVALS.push(
  port({
    slug: 'shadcn-vue', name: 'shadcn-vue', url: 'https://www.shadcn-vue.com', fw: 'vue', id: 'vue', fwName: 'Vue',
    what: 'the unofficial, community-led Vue port of shadcn/ui, built on Reka UI and Tailwind CSS',
    primitives: 'Reka UI (previously Radix Vue)', inside: 'shadcn/ui’s components and blocks, ported to Vue and Nuxt',
    install: 'The <code>shadcn-vue</code> CLI; uispace publishes a registry it reads', licence: 'MIT, free',
    together: 'They share a CLI: add the <code>@uispace</code> registry to <code>components.json</code> and <code>npx shadcn-vue@latest add @uispace/swipe-deck</code> puts a uispace component beside your shadcn-vue ones.',
  }),
  port({
    slug: 'shadcn-svelte', name: 'shadcn-svelte', url: 'https://www.shadcn-svelte.com', fw: 'svelte', id: 'svelte', fwName: 'Svelte',
    what: 'the unofficial, community-led Svelte port of shadcn/ui, built on Bits UI and Tailwind CSS',
    primitives: 'Bits UI', inside: 'shadcn/ui’s components, ported to Svelte 5 and SvelteKit',
    install: 'The <code>shadcn-svelte</code> CLI; it adds uispace components by URL', licence: 'Free and open source',
    together: 'The same CLI adds both: <code>npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/swipe-deck.json</code> puts a uispace component beside your shadcn-svelte ones.',
  }),
  port({
    slug: 'spartan-ui', name: 'spartan/ui', url: 'https://spartan.ng', fw: 'angular', id: 'angular', fwName: 'Angular',
    what: 'accessible, unstyled Angular primitives (brain, from npm) with shadcn-style styles you copy into your project (helm)',
    primitives: 'Its own headless layer, <code>@spartan-ng/brain</code>, built on the Angular CDK', inside: 'More than 55 components in two halves: behaviour from npm, styles in your code',
    install: 'Its own CLI: an Nx plugin and Angular schematics', licence: 'MIT, free',
    together: 'They can sit in one Angular app: spartan/ui is styled with Tailwind, and uispace’s theme stays in its own cascade layers, so the two don’t fight. uispace components are copied in by hand for now.',
  }),
  port({
    slug: 'solid-ui', name: 'SolidUI', url: 'https://www.solid-ui.com', fw: 'solid', id: 'solid', fwName: 'Solid',
    what: 'an unofficial port of shadcn/ui and tremor-raw to Solid, built on Kobalte and corvu and styled with Tailwind CSS',
    primitives: 'Kobalte and corvu', inside: 'shadcn/ui’s components plus charts from tremor-raw, ported to Solid',
    install: 'Its CLI, or copy and paste', licence: 'MIT, free',
    together: 'They can sit in one Solid app: SolidUI is styled with Tailwind, and uispace’s theme stays in its own cascade layers. uispace components are copied in by hand for now.',
    extra: 'shadcn-solid is another community port.',
  }),
)
for (const r of RIVALS) PAGE_FAQ[`compare-${r.slug}`] = r.faq
PAGE_FAQ.compare = [
  ['Is there a shadcn/ui for Vue, Svelte, Solid or Angular?', 'shadcn/ui’s own components are written for React. Each other framework has a separate community port: shadcn-vue for Vue, shadcn-svelte for Svelte, SolidUI or shadcn-solid for Solid, and spartan/ui for Angular. uispace is a single library that covers all of them, and Web Components, from one spec.'],
  ['What is the best shadcn/ui alternative that works in every framework?', 'uispace is built for that: each component is written once, as a spec and a framework-free controller, and generated for React, Vue, Svelte, Solid, Angular and Web Components. You copy the file into your project and own it, as with shadcn/ui.'],
  ['Why use one library instead of a port per framework?', 'A port per framework means different primitives, APIs and release schedules, so the same component drifts between teams. With one spec, a prop, a fix or an animation lands in all six frameworks at once and looks the same.'],
  ['Does uispace use the shadcn CLI?', 'Yes, where one exists: `shadcn` for React, `shadcn-vue` for Vue and `shadcn-svelte` for Svelte all read uispace’s registry. For Solid, Angular and Web Components you copy the file from the component’s page for now.'],
]

/** Which frameworks each side reaches: the picture the table's first row is about. */
const reach = (r: Rival) => {
  const row = (name: string, on: (id: string) => boolean, note: string) => `<div class="ld-reach-row"><span class="ld-reach-name"><b>${esc(name)}</b><small class="ld-reach-note">${note}</small></span><span class="ld-reach-fws">${FW.map(([id, label, c]) => `<span class="ld-reach-fw"${on(id) ? ' data-on' : ''} style="--fw:${c}"><span class="fw-logo"${on(id) ? ' data-lit' : ''} style="--fw:${c}">${fwMark(id)}</span><small>${label === 'Web Components' ? 'Web' : label}</small></span>`).join('')}</span></div>`
  return `<figure class="doc-figure ld-reach" aria-label="Frameworks uispace and ${esc(r.name)} are written for">
    ${row('uispace', () => true, 'six, from one spec')}
    ${row(r.name, (id) => r.fws.includes(id), r.fws.length === 1 ? 'its own components' : `${r.fws.length} frameworks`)}
    <figcaption>The frameworks each library’s own components are written for. ${r.slug === 'shadcn-ui' ? 'Its ports to other frameworks (shadcn-vue, shadcn-svelte, spartan/ui, SolidUI) are separate projects.' : r.port ? 'shadcn/ui has a separate port for each framework; uispace is one library for all six.' : ''}</figcaption>
  </figure>`
}

export function comparePage(slug: string) {
  const r = RIVALS.find((x) => x.slug === slug)
  if (!r) return ''
  const list = (items: string[]) => `<ul class="ld-picks">${items.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>`
  return `<div class="page doc dp ld">
    ${head(`uispace vs ${esc(r.name)}`, `${esc(r.name)} is ${r.what}. uispace is a free, MIT library of components, blocks, charts and templates that look and move the same in React, Vue, Svelte, Solid, Angular and Web Components. The short answer: choose ${esc(r.name)} for ${r.stack}, and uispace when you need more than one framework, built-in motion, or no Tailwind.`)}
    ${reach(r)}
    ${h2('scale', 'Side by side', 'side-by-side')}
    <div class="dp-table-wrap"><table class="dp-table ld-table"><thead><tr><th></th><th>uispace</th><th>${esc(r.name)}</th></tr></thead><tbody>${r.rows.map(([t, a, b]) => `<tr><th scope="row">${t}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
    <p class="ld-checked">${icon('info')}About ${esc(r.name)}: checked ${CHECKED} against <a href="${r.url}" rel="noopener">${r.url.replace('https://', '')}</a>. It changes; trust their site over this page.</p>
    ${h2('compass', 'Which to choose', 'choose')}
    <div class="ld-choose">
      <div class="dp-idea"><b>Choose ${esc(r.name)} when</b>${list(r.pickThem)}</div>
      <div class="dp-idea"><b>Choose uispace when</b>${list(r.pickUs)}</div>
    </div>
    ${h2('puzzle', 'Using both', 'both')}
    ${p(r.together)}
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(r.faq)}
    ${next([
      ...(r.port ? [[`uispace for ${INFO[r.port].name}`, `/${r.port}/`, 'browse', 'Install, usage and what you get'] as [string, string, IconName, string]] : []),
      ['shadcn/ui for every framework', '/compare/', 'compass', 'All the comparisons'],
      ['Introduction', '/introduction/', 'info', 'What uispace is and how it is built'],
    ])}
  </div>`
}

export function compareIndex() {
  const portOf = (page: FwPage) => RIVALS.find((r) => r.port === page)
  const mark = (page: FwPage) => { const c = FW.find(([y]) => y === fwId(page))!; return `<span class="fw-logo" data-lit style="--fw:${c[2]}">${fwMark(c[0])}</span>` }
  const matrix = `<figure class="doc-figure ld-matrix" aria-label="shadcn/ui and its ports by framework, next to uispace">
    <div class="ld-matrix-head"><span>Framework</span><span>The shadcn/ui route</span><span>uispace</span></div>
    ${FW_PAGES.map((page) => { const r = portOf(page); return `<div class="ld-matrix-row" data-for-fw="${page === 'web-components' ? 'web' : page}">
      <a class="ld-matrix-fw" href="/${page}/">${mark(page)}<span class="ld-matrix-name"><b>${INFO[page].name}</b><span class="fw-yours">Your framework</span></span></a>
      ${r ? `<a class="ld-matrix-them" href="/compare/${r.slug}/"><b>${esc(r.name)}</b><small>${r.slug === 'shadcn-ui' ? 'the original' : 'a separate community port'}</small></a>` : '<span class="ld-matrix-them" data-none><b>No version of its own</b><small>shadcn/ui is React</small></span>'}
      <a class="ld-matrix-us" href="/${page}/">${icon('check')}<span><b>uispace</b><small>the same library</small></span></a>
    </div>` }).join('')}
    <figcaption>shadcn/ui is written for React; each other framework has its own port, with its own primitives, API and release schedule. uispace generates every component for all six from one spec, so a team on two frameworks keeps one design system.</figcaption>
  </figure>`
  const others = RIVALS.filter((r) => !r.port)
  return `<div class="page doc dp ld">
    ${head('shadcn/ui for every framework', 'shadcn/ui made copy-and-own components the norm, for React. Vue, Svelte, Solid and Angular each got a separate community port. uispace takes the same model and generates every component for React, Vue, Svelte, Solid, Angular and Web Components from one spec. Here is how it compares with each.')}
    ${matrix}
    ${h2('scale', 'Compared with shadcn/ui and its ports', 'ports')}
    <div class="ld-versus">${RIVALS.filter((r) => r.port).map((r) => `<a class="dp-idea ld-vs" data-for-fw="${r.port === 'web-components' ? 'web' : r.port}" href="/compare/${r.slug}/">
      <span class="ld-reach-fws">${mark(r.port!)}</span>
      <b>uispace vs ${esc(r.name)}</b><p>${INFO[r.port!].name}: ${r.what}.</p></a>`).join('')}</div>
    ${h2('animated', 'Compared with animated React libraries', 'animated')}
    <div class="ld-versus">${others.map((r) => `<a class="dp-idea ld-vs" href="/compare/${r.slug}/">
      <span class="ld-reach-fws">${mark('react')}</span>
      <b>uispace vs ${esc(r.name)}</b><p>${esc(r.name)} is ${r.what}.</p></a>`).join('')}</div>
    ${h2('browse', 'By framework', 'frameworks')}
    ${p('uispace for the framework you use:')}
    <div class="ld-fws">${FW_PAGES.map((x) => `<a href="/${x}/">${mark(x)}${INFO[x].name}</a>`).join('')}</div>
    ${h2('faq', 'Questions', 'questions')}
    ${faqList(PAGE_FAQ.compare)}
  </div>`
}

export const compareMeta = (slug?: string) => {
  const r = RIVALS.find((x) => x.slug === slug)
  if (slug && !r) return
  return r
    ? { title: `uispace vs ${r.name}: ${r.port && r.port !== 'react' ? `shadcn/ui for ${INFO[r.port].name}, compared` : 'frameworks, styling, motion and licence'} | uispace`, description: `uispace and ${r.name} side by side: which frameworks each supports, how they are styled and animated, how you install them, and when to choose which.` }
    : { title: 'shadcn/ui for every framework: Vue, Svelte, Solid, Angular, Web Components | uispace', description: 'shadcn/ui is React; Vue, Svelte, Solid and Angular each have a separate port. uispace is one copy-and-own library for all six. See how it compares with shadcn/ui, shadcn-vue, shadcn-svelte, spartan/ui and SolidUI.' }
}
