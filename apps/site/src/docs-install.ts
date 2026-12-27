// Installation, Using with AI and Pricing.
import type { Entry } from './catalog'
import { icon, type IconName } from './icons'
import { faqList, snippet } from './docs-kit'
import picked from '../data/picked.json'
import { PRO } from '../flags.mjs'
import { CLI_FWS, SITE, codeBlock, esc, fwMarks, registriesJson, registryUrl, table } from './render'

// Each one met installing uispace into new and existing projects (Next.js, Vite, Nuxt, SvelteKit,
// Solid, Angular, plain Vite) with the CLIs and by hand.
const TROUBLE: [string, string][] = [
  ["TypeScript: “Cannot find module or type declarations for side-effect import of '@uispace/theme'”", 'TypeScript 6 checks side-effect imports, and a stylesheet has no types. Load the theme from your global CSS instead, as the CLIs do: `@import "@uispace/theme";`. (Or declare `*.css` modules in a `.d.ts` file if you prefer the JavaScript import.)'],
  ['A component has no styles in the build, with `@uispace/theme/postcss` on', 'The plugin found no mention of it. If the component lives in a folder that isn’t part of the app or of a workspace package it depends on, add that folder to `content`. If only data or a database names the component, add it to `safelist`.'],
  ['npm: “ERESOLVE could not resolve” with maplibre-gl', 'The tile maps need MapLibre 5 (`@uispace/core` lists it as an optional peer), and MapLibre 6 is out. Install `maplibre-gl@5`. The registry pins it, so a fresh `add` does this for you.'],
  ['shadcn-svelte: “$lib/components does not use an existing path alias defined in your tsconfig.json”', 'New SvelteKit projects extend `$app/tsconfig`, which shadcn-svelte can’t read yet. Add the paths yourself under `compilerOptions`: `"paths": { "$lib": ["./src/lib"], "$lib/*": ["./src/lib/*"] }`, then run `init` again.'],
  ['SvelteKit 3: “$lib has been removed. Use #lib instead”', 'shadcn-svelte’s own components still import `$lib`. Keep it working with `alias: { $lib: \'src/lib\' }` in the `sveltekit()` options (vite.config.ts). uispace’s files import each other relatively, so they work either way.'],
  ['shadcn-svelte stops at “Updates to your layout.css are required”', 'It asks before adding `@import "@uispace/theme";` to your stylesheet, even with `-y`. Answer Yes; nothing else in the file changes.'],
  ['shadcn-svelte doesn’t find @uispace/… names', 'shadcn-svelte doesn’t read registry names yet: add an item by its URL, as each component page shows (`npx shadcn-svelte@latest add https://uispace.dev/r/shadcn-svelte/<slug>.json`).'],
  ['Angular: “bundle initial exceeded maximum budget”', 'A tile map brings MapLibre (about 1 MB, 280 kB gzipped). Load the map with `@defer` so it isn’t in the first bundle, or raise the budget in angular.json.'],
  ["A template or block builds with “Cannot find module '../../navbar'”", 'A template uses its blocks, and some blocks use other components (a photo grid uses the lightbox). The CLIs add them with the item; by hand, add the components the item’s JSON lists under `uses` (and a template’s `blocks`), each into `components/uispace/`.'],
]

/** The plugin in the project's PostCSS config: the same file for every build tool, but Nuxt's. */
const POSTCSS = `{
  "plugins": {
    "@uispace/theme/postcss": {}
  }
}`
const NUXT = `export default defineNuxtConfig({
  postcss: {
    plugins: { '@uispace/theme/postcss': {} },
  },
})`
const smaller = () => {
  const rows = [...picked.sets.map((s) => ({ name: s.name, note: s.slugs.length === 1 ? '1 component' : `${s.slugs.length} components`, kb: s.gzip })), { name: 'Without the plugin', note: 'every component', kb: picked.full }]
  return `<section id="css-size">
      <h2 class="doc-subhead">${icon('palette')}Ship only the CSS you use <small>recommended</small></h2>
      <p>The theme is one stylesheet for every component. Its PostCSS plugin keeps the rules for the components in your project and drops the rest when you build. Your <code>@import "@uispace/theme"</code> stays as it is.</p>
      <figure class="doc-figure css-size" aria-label="Theme CSS a visitor downloads, gzipped">
        <ul>${rows.map((r) => `<li${r.kb === picked.full ? ' data-full' : ''}><b>${r.name}</b><small>${r.note}</small><span class="css-size-bar" style="--w:${((r.kb / picked.full) * 100).toFixed(1)}%"></span><em>${Math.round(r.kb)} kB</em></li>`).join('')}</ul>
        <figcaption>Theme CSS a visitor downloads, minified and gzipped.</figcaption>
      </figure>
      <p data-fw-code="vue">In Nuxt, add it to <code>nuxt.config.ts</code>. With plain Vite, put it in <code>.postcssrc.json</code>, at the root of your project.</p>
      ${(['react', 'svelte', 'solid', 'angular', 'web'] as const).map((f) => `<p data-fw-code="${f}">Add it to <code>.postcssrc.json</code>, at the root of your project. If you already have a PostCSS config, add the one line to that.</p>`).join('')}
      <div data-fw-code="vue">${snippet(NUXT, 'nuxt.config.ts')}</div>
      ${snippet(POSTCSS, '.postcssrc.json')}
      <p class="install-note" data-fw-code="react">Next.js turns off its own PostCSS defaults (prefixes and fallbacks for old browsers) once a project has a config. If you need them, <a href="https://nextjs.org/docs/pages/guides/post-css" rel="noopener">list them beside it</a>.</p>
      <p class="install-note">Add or remove a component and the stylesheet follows, in development too. In a monorepo it also reads the workspace packages your app depends on. The plugin is optional: without it everything works, with the whole theme. Two options, for unusual projects: <code>content</code> lists folders the plugin can’t find by itself (<code>["../shared/src"]</code>), and <code>safelist</code> names components to keep when nothing in your code mentions them (<code>["kanban"]</code>).</p>
    </section>`
}

export function installation() {
  const steps = [
    ['Install the core and theme', 'Behaviour lives in @uispace/core; the look in @uispace/theme. A component’s page lists anything else it needs under Installation (a primitive’s UI SDK package, @uispace/web for Web Components, three for a scene).', codeBlock('pnpm add @uispace/core @uispace/theme @ui-sdk/core animejs', 'terminal')],
    ['Load the theme once', 'One stylesheet styles every component in every framework. It sits in cascade layers, so your own CSS always wins. Import it from your global stylesheet, as the CLI does: TypeScript 6 rejects a CSS import in a .ts entry file unless you declare it.', codeBlock(PRO ? '@import "@uispace/theme";\n/* WebGL and Three.js scenes */\n@import "@uispace/scenes/styles.css";\n/* Pro */\n@import "@uispace/pro/styles.css";' : '@import "@uispace/theme";\n/* WebGL and Three.js scenes */\n@import "@uispace/scenes/styles.css";', 'styles.css')],
    ['Copy a component', 'Open any component, pick your framework and press Copy code. Each file is a thin adapter: it renders the template and wires the core controller.', codeBlock("import { SwipeDeck } from './components/uispace/swipe-deck'\n\n<SwipeDeck items={trips} onSwipe={(e) => console.log(e.direction)} />", 'App.tsx')],
    ['Restyle with slots and variables', 'Every part has a data-slot and every motion a CSS variable, so you can change the look without touching behaviour.', codeBlock('[data-slot="swipe-deck-card"] {\n  border-radius: 28px;\n}\n:root {\n  --us-spring-bouncy-duration: 900ms;\n}', 'styles.css')],
  ]
  return `<div class="page doc">
    <header class="page-head"><h1>Installation</h1><p class="lede">uispace works the same in React, Vue, Svelte, Solid, Angular and plain Web Components. Add components with the shadcn CLI, or in four steps by hand.</p></header>
    <figure class="doc-figure" aria-label="How uispace fits together">
      <div class="flow">
        <div class="flow-node">${icon('command')}<b>@uispace/core</b><small>controllers · springs · gestures</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-node core">${fwMarks('fw-row-marks')}<b>your framework</b><small>a generated adapter per component</small></div>
        <div class="flow-arrow" aria-hidden="true"></div>
        <div class="flow-node">${icon('palette')}<b>@uispace/theme</b><small>one stylesheet, cascade layers</small></div>
      </div>
    </figure>
    <section id="packages">
      <h2 class="doc-subhead">${icon('package')}What you install</h2>
      <p>uispace builds on <a href="https://ui-sdk.dev" rel="noopener">UI SDK</a>: its <code>@ui-sdk/*</code> packages are the accessible primitives (dialog, menu, select…) and the gestures and physics, and uispace themes them and adds its own components on top. So an installed component can bring packages from both. The CLI adds the ones an item needs; by hand, the component’s page lists them.</p>
      ${table(['Package', 'What it is', 'When you get it'], [
        ['<code>@uispace/theme</code>', 'The one stylesheet that styles everything, in cascade layers', 'Always, imported once'],
        ['<code>@ui-sdk/core</code> and <code>@ui-sdk/&lt;framework&gt;</code>', 'UI SDK: the primitives, gestures and physics', 'Primitives bring their framework’s package; everything brings the core'],
        ['<code>@uispace/core</code> and <code>animejs</code>', 'The behaviour of uispace’s own components, and the engine that runs their motion', 'Every UI component, chart, map, block and template'],
        ['<code>@uispace/web</code>', 'The small base the Web Components build on', 'Web Components only'],
        ['<code>@uispace/scenes</code> and <code>three</code>', 'The WebGL and Three.js engine', 'Three.js and WebGL scenes only'],
        ['<code>maplibre-gl</code>', 'Street maps', 'The tile maps only'],
      ])}
      <p class="install-note">The component files you copy are the framework code: they don’t import <code>@uispace/react</code>, <code>@uispace/vue</code> and so on. Those packages hold the <a href="/utilities/">utilities</a> (<code>useSpring</code>, <code>useMagicKeys</code>…) and the <a href="/agents/">agent bridge</a>, for when you want them.</p>
    </section>
    <section class="doc-cli" id="cli">
      <h2 class="doc-subhead">${icon('terminal')}With the shadcn CLI <small>React, Vue and Svelte</small></h2>
      <p>uispace is a shadcn registry. One command adds a component, block or whole page template to <code>components/uispace/</code>, installs its packages and adds the theme to your CSS. Pick your framework in the sidebar.</p>
      <ol class="mini-steps">
        <li data-fw-code="react"><b>Add uispace to <code>components.json</code></b>, once per project:${codeBlock(registriesJson('react'), 'components.json')}</li>
        <li data-fw-code="vue"><b>Add uispace to <code>components.json</code></b>, once per project:${codeBlock(registriesJson('vue'), 'components.json')}</li>
        <li data-fw-code="react"><b>Add what you need</b>, by name:${codeBlock('npx shadcn@latest add @uispace/number-ticker @uispace/pricing-toggle', 'terminal')}</li>
        <li data-fw-code="vue"><b>Add what you need</b>, by name:${codeBlock('npx shadcn-vue@latest add @uispace/number-ticker @uispace/pricing-toggle', 'terminal')}</li>
        <li data-fw-code="svelte"><b>Add what you need</b> by its URL (shadcn-svelte doesn’t read <code>@uispace/</code> names yet):${codeBlock(`npx shadcn-svelte@latest add ${registryUrl('svelte', 'number-ticker')}`, 'terminal')}</li>
        <li class="install-soon-item">A uispace CLI for Solid, Angular and Web Components is on the way. Until then, follow the steps below.</li>
      </ol>
      <p class="install-note">New to it? <a href="/getting-started/">Getting started</a> takes one component from this command to your own styles, motion and behaviour. Every component page has its own command under <b>Installation</b>. The whole registry is listed at ${CLI_FWS.map((f) => `<a data-fw-code="${f}" href="${registryUrl(f, 'registry')}"><code>${registryUrl(f, 'registry').replace(SITE, '')}</code></a>`).join('')}.</p>
    </section>
    <h2 class="doc-subhead">${icon('file')}By hand <small>every framework</small></h2>
    <ol class="steps">${steps.map(([t, d, c], i) => `<li><span class="step-n">${i + 1}</span><div><h2>${icon((['install', 'palette', 'copy', 'sparkles'] as IconName[])[i])}${t}</h2><p>${d}</p>${c}</div></li>`).join('')}</ol>
    ${smaller()}
    <section id="troubleshooting">
      <h2 class="doc-subhead">${icon('wrench')}Troubleshooting</h2>
      <p>What came up installing uispace into fresh and existing projects in each framework, and the fix.</p>
      ${faqList(TROUBLE)}
    </section>
    ${PRO ? `<div class="callout">${icon('gem')}<div><b>Pro components</b> need <code>@uispace/pro</code> (and <code>three</code> for the Three.js scenes). Every Pro component on a page shares one WebGL context, so you can use as many as you like. <a href="/pricing/">See pricing →</a></div></div>` : ''}
  </div>`
}

// ---------------------------------------------------------------- AI and MCP

const CLIENTS: [string, string, string][] = [
  ['Claude Code', 'terminal', `claude mcp add --transport http uispace ${SITE}/mcp`],
  ['Cursor', '.cursor/mcp.json', JSON.stringify({ mcpServers: { uispace: { url: `${SITE}/mcp` } } }, null, 2)],
  ['VS Code', '.vscode/mcp.json', JSON.stringify({ servers: { uispace: { type: 'http', url: `${SITE}/mcp` } } }, null, 2)],
  ['Windsurf', 'mcp_config.json', JSON.stringify({ mcpServers: { uispace: { serverUrl: `${SITE}/mcp` } } }, null, 2)],
  ['Claude (web and desktop)', 'Connector URL', `${SITE}/mcp`],
]

export function ai() {
  const flow = `<svg class="ai-flow" viewBox="0 0 880 200" role="img" aria-labelledby="ai-flow-title">
    <title id="ai-flow-title">Your agent asks the uispace MCP server, which reads the registry and returns files to write into your project</title>
    <defs><marker id="ai-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
    <g class="ai-node"><rect x="10" y="50" width="180" height="100" rx="16"/><text x="100" y="92" text-anchor="middle" class="t">Your AI agent</text><text x="100" y="116" text-anchor="middle" class="s">Claude Code, Cursor, VS Code</text></g>
    <g class="ai-node accent"><rect x="350" y="50" width="180" height="100" rx="16"/><text x="440" y="92" text-anchor="middle" class="t">uispace MCP</text><text x="440" y="116" text-anchor="middle" class="s">search · get · setup</text></g>
    <g class="ai-node"><rect x="690" y="50" width="180" height="100" rx="16"/><text x="780" y="92" text-anchor="middle" class="t">Your project</text><text x="780" y="116" text-anchor="middle" class="s">components/uispace/*</text></g>
    <path class="ai-line" d="M195 85 H345" marker-end="url(#ai-arrow)"/><text x="270" y="74" text-anchor="middle" class="s">“add a pricing slider”</text>
    <path class="ai-line back" d="M345 120 H195" marker-end="url(#ai-arrow)"/><text x="270" y="142" text-anchor="middle" class="s">files + install + usage</text>
    <path class="ai-line" d="M535 100 H685" marker-end="url(#ai-arrow)"/><text x="610" y="88" text-anchor="middle" class="s">agent writes them</text>
    <circle class="ai-pulse" r="5"><animateMotion dur="2.4s" repeatCount="indefinite" path="M195 85 H345"/></circle>
  </svg>`
  const chat = `<div class="ai-chat" aria-label="Example conversation with an agent">
    <div class="ai-msg you"><b>You</b><p>Add a usage-based pricing section to the landing page, in Vue.</p></div>
    <div class="ai-msg tool"><b>${icon('plug')}search_components</b><p><code>pricing</code> → pricing-slider, pricing-toggle, pricing-compare</p></div>
    <div class="ai-msg tool"><b>${icon('plug')}get_component</b><p><code>pricing-slider</code>, <code>vue</code> → 1 file, 3 packages, usage</p></div>
    <div class="ai-msg agent"><b>Agent</b><p>Added <code>components/uispace/pricing-slider.vue</code>, installed <code>@uispace/core</code>, <code>@uispace/theme</code> and <code>animejs</code>, and placed it under the features section with your three tiers.</p></div>
  </div>`
  return `<div class="page doc ai-page">
    <header class="page-head"><h1>Using with AI</h1><p class="lede">Your coding agent can find any uispace component, block or template and add it to your project in the right framework, without you copying a thing.</p></header>
    <figure class="doc-figure">${flow}</figure>
    <ol class="steps">
      <li><span class="step-n">1</span><div><h2>${icon('plug')}Connect the MCP server</h2><p>It is remote: nothing to install. Add it to your agent once.</p>
        <div class="ai-clients">${CLIENTS.map(([n, label, code]) => `<details class="ai-client" name="ai-client"${n === 'Claude Code' ? ' open' : ''}><summary>${esc(n)}${icon('chevron', 'faq-chevron')}</summary>${codeBlock(code, label)}</details>`).join('')}</div></div></li>
      <li><span class="step-n">2</span><div><h2>${icon('bot')}Ask for what you want</h2><p>The server gives the agent three tools: <code>search_components</code>, <code>get_component</code> (files, packages, usage, props and events for your framework) and <code>get_setup</code>.</p>${chat}</div></li>
      <li><span class="step-n">3</span><div><h2>${icon('copy')}Or copy a prompt</h2><p>Every page has a <b>Copy for AI</b> button. It copies a prompt with the component’s file, install command and usage in the framework you picked, ready to paste into any chat. If you changed props in Customize, the usage matches.</p></div></li>
    </ol>
    <a class="dp-banner" href="/skill/">${icon('sparkles')}<span><b>Teach your agent uispace</b><small>Add the uispace skill so Claude Code and other agents reach for these components on their own.</small></span>${icon('arrow')}</a>
    <h2 class="doc-h2">${icon('package')}Registry and docs for tools</h2>
    <div class="ai-cards">
      <div class="ai-card"><b>shadcn CLI</b><p>React components and blocks are also shadcn registry items.</p>${codeBlock(`npx shadcn@latest add ${SITE}/r/pricing-slider.json`, 'terminal')}</div>
      <div class="ai-card"><b>JSON registry</b><p>Every item, in every framework, as JSON your own tools can read.</p>${codeBlock(`${SITE}/r/index.json
${SITE}/r/vue/pricing-slider.json`, 'URLs')}</div>
      <div class="ai-card"><b>llms.txt and Markdown</b><p>An index for language models, and each page as plain Markdown.</p>${codeBlock(`${SITE}/llms.txt
${SITE}/c/pricing-slider/index.md`, 'URLs')}</div>
    </div>
  </div>`
}

export function pricing(catalog: Entry[]) {
  const free = catalog.filter((c) => !c.pro).length
  const pro = catalog.filter((c) => c.pro && c.kind !== 'template').length
  const proPages = catalog.filter((c) => c.pro && c.kind === 'template').length
  return `<div class="page doc pricing">
    <header class="page-head"><h1>Pricing</h1><p class="lede">The core is free and MIT. Pro is one payment for every WebGL and Three.js scene and every page template built on them, now and later.</p></header>
    <div class="plans">
      <article class="plan">
        <h2>${icon('blocks')}Open source</h2>
        <p class="price">Free <small>MIT</small></p>
        <ul class="checks">${[`${free} components, blocks and templates`, 'All six frameworks', 'Theme with spring tokens', 'Use in commercial projects'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        <a data-slot="button" href="/">${icon('browse')}Browse components</a>
      </article>
      <article class="plan featured">
        <h2>${icon('gem')}Pro <i class="tag-pro" data-slot="badge" data-variant="warning">PRO</i></h2>
        <p class="price">$99 <small>once · lifetime updates</small></p>
        <ul class="checks">${[`${pro} WebGL and Three.js scenes`, `${proPages} page templates on live scenes`, 'One shared WebGL context: any number per page', 'All six frameworks, full source', 'New scenes as they ship'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        <a data-slot="button" data-variant="solid" href="https://x.com/zernonia" data-checkout>${icon('gem')}Get Pro</a>
      </article>
    </div>
  </div>`
}
