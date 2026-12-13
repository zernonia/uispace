// The guide pages of the Docs: CLI, Dark mode, Utilities, Forms, Registry and llms.txt. Like the
// others, each has a picture of what it explains, drawn in HTML and SVG so it pre-renders and
// follows the theme. Code that differs by framework is one snippet per framework, switched by CSS.
import { icon, fwMark, type IconName } from './icons'
import { snippet, head, next, FW } from './docs-pages'
import { registryUrl, registriesJson } from './render'

const SITE = 'https://uispace.dev'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
type Fw = 'react' | 'vue' | 'svelte' | 'solid' | 'angular' | 'web'
const FWS: Fw[] = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']

/** One snippet per framework; the sidebar's framework switch shows one. */
const fwSnippet = (code: Partial<Record<Fw, string>>, file: Partial<Record<Fw, string>>) =>
  FWS.filter((f) => code[f]).map((f) => snippet(code[f]!, file[f] ?? '').replace('<div class="snippet"', `<div class="snippet" data-fw-code="${f}"`)).join('')

const h2 = (i: IconName, t: string, id?: string) => `<h2 class="doc-h2"${id ? ` id="${id}"` : ''}>${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const table = (cols: string[], rows: string[][]) =>
  `<div class="dp-table-wrap"><table class="dp-table"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

// ---------------------------------------------------------------- CLI

export function cli() {
  const tree = `<div class="dp-tree" aria-label="What the command writes">
    <div class="dp-tree-row"><span>${icon('tree')}</span><b>my-app/</b></div>
    <div class="dp-tree-row in1 add"><span>${icon('file')}</span>components.json <i>registries</i></div>
    <div class="dp-tree-row in1 add"><span>${icon('package')}</span>package.json <i>+ @uispace/core, animejs</i></div>
    <div class="dp-tree-row in1"><span>${icon('tree')}</span>src/</div>
    <div class="dp-tree-row in2 add"><span>${icon('palette')}</span>app.css <i>@import "@uispace/theme"</i></div>
    <div class="dp-tree-row in2"><span>${icon('tree')}</span>components/uispace/</div>
    <div class="dp-tree-row in3 new"><span>${icon('file')}</span>pricing-slider.tsx <i>new</i></div>
  </div>`
  const term = `<div class="dp-term" aria-label="The CLI adding a component">
    <div class="dp-term-bar"><i></i><i></i><i></i><span>terminal</span></div>
    <pre><code><b>$</b> npx shadcn@latest add @uispace/pricing-slider
<span class="ok">✔</span> Checking registry.
<span class="ok">✔</span> Installing dependencies.
<span class="ok">✔</span> Updating src/app.css
<span class="ok">✔</span> Created 1 file:
  - src/components/uispace/pricing-slider.tsx</code></pre>
  </div>`
  const add: Partial<Record<Fw, string>> = {
    react: 'npx shadcn@latest add @uispace/pricing-slider @uispace/number-ticker',
    vue: 'npx shadcn-vue@latest add @uispace/pricing-slider @uispace/number-ticker',
    svelte: `npx shadcn-svelte@latest add ${registryUrl('svelte', 'pricing-slider')}`,
  }
  const reg = (f: Fw) => `{\n  "$schema": "https://ui.shadcn.com/schema.json",\n  ${registriesJson(f).replace(/\n/g, '\n  ')}\n}`
  return `<div class="page doc dp">
    ${head('CLI', 'uispace is a shadcn registry, so the shadcn CLI you may already use adds any component, block or page template: the file, its packages and the theme, in one command.')}
    <figure class="doc-figure dp-cli">${term}<div class="dp-cli-arrow" aria-hidden="true">${icon('arrow')}</div>${tree}
      <figcaption>The CLI reads the item from uispace's registry, writes the component into your project and installs what it needs. The file is yours from then on.</figcaption></figure>
    ${h2('file', 'Point components.json at uispace', 'components-json')}
    ${p('Once per project, add uispace to the <code>registries</code> in <code>components.json</code>. Then the CLI knows what <code>@uispace/</code> names mean. Pick your framework in the sidebar.')}
    ${fwSnippet({ react: reg('react'), vue: reg('vue') }, { react: 'components.json', vue: 'components.json' })}
    <p class="dp-p" data-fw-code="svelte">shadcn-svelte doesn't read <code>@namespace</code> names yet, so you add items by their URL and skip this step.</p>
    ${(['solid', 'angular', 'web'] as Fw[]).map((f) => `<p class="dp-p" data-fw-code="${f}">Solid, Angular and Web Components don't have a shadcn CLI yet. Copy a component from its page, or read its files from <a href="/registry/#framework-json">the per-framework JSON</a>; <a href="/installation/">Installation</a> has the four steps.</p>`).join('')}
    ${h2('install', 'Add what you need')}
    ${p('Name as many items as you like. A block or page template brings the components it is built from with it.')}
    ${fwSnippet(add, { react: 'terminal', vue: 'terminal', svelte: 'terminal' })}
    ${table(['Flag', 'What it does'], [
      ['<code>--yes</code>, <code>-y</code>', 'Skips the confirmation prompts'],
      ['<code>--overwrite</code>, <code>-o</code>', 'Replaces files that are already there, to take an update'],
      ['<code>--path</code>, <code>-p</code>', 'Writes the files somewhere other than <code>components/uispace/</code>'],
      ['<code>--cwd</code>, <code>-c</code>', 'Runs in another folder, such as a package in a monorepo'],
    ])}
    ${h2('package', 'What gets installed', 'packages')}
    ${p('Your component file imports its behaviour from npm. That is the part you don\'t copy: a fix to a controller reaches you with a package update, while the markup stays yours.')}
    ${table(['Package', 'What you import from it'], [
      ['<code>@uispace/core</code>', 'The controller each component file uses, as <code>@uispace/core/&lt;slug&gt;</code>, plus <a href="/utilities/">utilities</a> at <code>@uispace/core/utils</code>'],
      ['<code>@uispace/theme</code>', 'The stylesheet, imported once: <code>@import "@uispace/theme"</code>'],
      ['<code>@uispace/react</code>, <code>/vue</code>, <code>/svelte</code>…', 'Optional: <code>Motion</code> and the framework\'s <code>useX</code> utilities'],
      ['<code>animejs</code>, <code>@ui-sdk/core</code>', 'Springs and gestures, added when a component uses them'],
    ])}
    ${h2('tree', 'In a monorepo', 'monorepo')}
    ${p('Keep uispace in your shared UI package: put <code>components.json</code> there and run the CLI with <code>--cwd</code>. Import the theme once, in each app\'s entry CSS.')}
    <div class="dp-2">${snippet('npx shadcn@latest add @uispace/pricing-slider --cwd packages/ui', 'terminal', true)}${snippet('/* apps/web/src/app.css */\n@import "@uispace/theme";', 'app.css')}</div>
    ${next([
      ['Registry', '/registry/', 'registry', 'What a registry item holds, for your own tools'],
      ['Installation', '/installation/', 'install', 'Every framework, by hand'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Dark mode

export function darkMode() {
  const states: [IconName, string, string, string][] = [
    ['sun', 'Light', 'data-us-scheme="light"', 'Pinned light, whatever the system says'],
    ['moon', 'Dark', 'data-us-scheme="dark"', 'Pinned dark'],
    ['monitor', 'System', 'no attribute', 'The tokens follow prefers-color-scheme'],
  ]
  const figure = `<figure class="doc-figure dp-dark">
    <div class="dp-dark-states">${states.map(([i, t, a, d]) => `<div class="dp-dark-state"><span class="dp-dark-icon">${icon(i)}</span><b>${t}</b><code>${a}</code><small>${d}</small></div>`).join('')}</div>
    <div class="dp-dark-arrow" aria-hidden="true"></div>
    <div class="dp-dark-out">
      <div class="dp-dark-mini" data-us-scheme="light"><i></i><b>Aa</b><span></span></div>
      <div class="dp-dark-mini" data-us-scheme="dark"><i></i><b>Aa</b><span></span></div>
    </div>
    <figcaption>One attribute on <code>&lt;html&gt;</code> decides. Without it, every token's <code>light-dark()</code> follows the operating system, with no script at all.</figcaption>
  </figure>`
  const toggle: Partial<Record<Fw, string>> = {
    react: `import { useDark } from '@uispace/react'\n\nexport function SchemeSwitch() {\n  const dark = useDark()\n  return (\n    <button onClick={dark.toggle}>\n      {dark.state.dark ? 'Light' : 'Dark'} mode\n    </button>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useDark } from '@uispace/vue'\nconst dark = useDark()\n</script>\n\n<template>\n  <button @click="dark.toggle()">\n    {{ dark.state.value.dark ? 'Light' : 'Dark' }} mode\n  </button>\n</template>`,
    svelte: `<script lang="ts">\n  import { useDark } from '@uispace/svelte'\n  const dark = useDark()\n</script>\n\n<button onclick={() => dark.toggle()}>\n  {dark.state.current.dark ? 'Light' : 'Dark'} mode\n</button>`,
    solid: `import { useDark } from '@uispace/solid'\n\nexport function SchemeSwitch() {\n  const dark = useDark()\n  return (\n    <button onClick={() => dark.toggle()}>\n      {dark.state().dark ? 'Light' : 'Dark'} mode\n    </button>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { injectDark } from '@uispace/angular'\n\n@Component({\n  selector: 'scheme-switch',\n  template: \`<button (click)="dark.toggle()">{{ dark.state().dark ? 'Light' : 'Dark' }} mode</button>\`,\n})\nexport class SchemeSwitch {\n  dark = injectDark()\n}`,
    web: `import { createDark } from '@uispace/web'\n\nconst dark = createDark()\nconst button = document.querySelector('#scheme')!\ndark.subscribe((s) => (button.textContent = s.dark ? 'Light mode' : 'Dark mode'))\nbutton.addEventListener('click', () => dark.toggle())`,
  }
  const files = { react: 'SchemeSwitch.tsx', vue: 'SchemeSwitch.vue', svelte: 'SchemeSwitch.svelte', solid: 'SchemeSwitch.tsx', angular: 'scheme-switch.ts', web: 'main.ts' }
  const noFlash = `<script>\n  // In <head>, before the stylesheet: set the saved choice before the first paint.\n  try {\n    const s = localStorage.getItem('us-scheme')\n    if (s === 'light' || s === 'dark') document.documentElement.dataset.usScheme = s\n  } catch {}\n</script>`
  return `<div class="page doc dp">
    ${head('Dark mode', 'The theme is light and dark from the start. It follows the visitor\'s system on its own; let them choose with one attribute, and keep their choice without a flash of the wrong colours.')}
    ${figure}
    ${h2('monitor', 'Following the system')}
    ${p('Nothing to do. The theme sets <code>color-scheme: light dark</code> and writes every colour with <code>light-dark()</code>, so components switch with the operating system, live, in every framework.')}
    ${h2('scheme', 'Letting people choose')}
    ${p('<code>useDark</code> sets <code>data-us-scheme</code> on <code>&lt;html&gt;</code> for light or dark, removes it for system, remembers the choice in <code>localStorage</code> and keeps following the system while it is set to system. Its <code>state</code> tells you what shows now.')}
    ${fwSnippet(toggle, files)}
    ${p('Prefer a ready-made button? The <a href="/c/theme-toggle/">Theme toggle</a> animates a sun into a moon; give it <code>dark</code> and its change event, and call <code>set</code> from it.')}
    ${h2('timer', 'No flash on load', 'no-flash')}
    <figure class="doc-figure dp-flash" aria-label="When the saved choice is applied">
      <ol class="dp-flash-steps">
        <li><b>HTML arrives</b><small>&lt;head&gt; is parsed</small></li>
        <li class="hot"><b>Inline script</b><small>sets data-us-scheme</small></li>
        <li><b>First paint</b><small>already the right scheme</small></li>
        <li><b>App starts</b><small>useDark reads the same key</small></li>
      </ol>
    </figure>
    ${p('A framework loads after the first paint, so a saved "dark" would show light for a moment. Set the attribute from a tiny script in <code>&lt;head&gt;</code> first; <code>useDark</code> then picks up the same key. If your server renders the page, read the choice from a cookie and render the attribute instead.')}
    ${snippet(noFlash, 'index.html')}
    ${h2('palette', 'One part in one scheme')}
    ${p('<code>data-us-scheme</code> works on any element, not only <code>&lt;html&gt;</code>: a dark sidebar or a light card in a dark page keeps its own scheme, and every component inside follows it.')}
    ${snippet('<aside data-us-scheme="dark">\n  <!-- always dark, in a light or dark page -->\n</aside>', 'index.html')}
    ${next([
      ['Themes and modes', '/themes/', 'palette', 'Colours, radius and motion tokens'],
      ['Utilities', '/utilities/', 'utils', 'useDark and the other helpers'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Utilities

type Util = { name: string; group: string; what: string; returns: string; demo?: string }
const UTILS: Util[] = [
  { group: 'Input and keys', name: 'MagicKeys', what: 'The keys held now, and whether a chord is held', returns: '<code>{ pressed, has(combo) }</code>', demo: 'keys' },
  { group: 'Input and keys', name: 'Hotkey', what: 'Runs a function on <code>mod+k</code>, <code>shift+?</code>, <code>escape</code>', returns: 'nothing (stops on unmount)', demo: 'hotkey' },
  { group: 'Input and keys', name: 'Pointer', what: 'Where the pointer is, in the page and inside an element', returns: '<code>{ x, y, elementX, elementY, inside, pressed, kind }</code>', demo: 'pointer' },
  { group: 'Input and keys', name: 'Idle', what: 'Whether the user has stepped away', returns: '<code>{ idle, lastActive }</code>', demo: 'idle' },
  { group: 'Layout and viewport', name: 'ElementSize', what: 'An element\'s width and height, from a ResizeObserver', returns: '<code>{ width, height }</code>', demo: 'size' },
  { group: 'Layout and viewport', name: 'Intersection', what: 'Whether an element is on screen, and how much', returns: '<code>{ visible, ratio }</code>' },
  { group: 'Layout and viewport', name: 'Scroll', what: 'Position, direction, edges and progress of a scroll', returns: '<code>{ x, y, directionY, arrived, scrolling, progress }</code>', demo: 'scroll' },
  { group: 'Layout and viewport', name: 'MediaQuery', what: 'Whether a media query matches', returns: '<code>boolean</code>' },
  { group: 'Layout and viewport', name: 'Breakpoints', what: 'Which breakpoints the viewport has reached', returns: '<code>{ current, up }</code>', demo: 'breakpoints' },
  { group: 'Motion', name: 'Spring', what: 'A number that springs to each new target', returns: '<code>{ state: { value, target, moving }, set, jump }</code>', demo: 'spring' },
  { group: 'Motion', name: 'ReducedMotion', what: 'Whether the user asked for less motion', returns: '<code>boolean</code>' },
  { group: 'Motion', name: 'Inertia', what: 'Drag and throw an element; it glides and springs back inside its bounds', returns: '<code>{ state: { x, y, dragging, gliding }, to }</code>', demo: 'inertia' },
  { group: 'Motion', name: 'Parallax', what: 'The pointer over an element, from -1 to 1, on a spring', returns: '<code>{ x, y, active }</code>', demo: 'parallax' },
  { group: 'Browser and state', name: 'Clipboard', what: 'Copy text, with a <code>copied</code> flag that resets', returns: '<code>{ state: { copied, text, supported }, copy }</code>', demo: 'clipboard' },
  { group: 'Browser and state', name: 'LocalStorage', what: 'A value kept across visits, in step across tabs (<code>SessionStorage</code> too)', returns: '<code>{ state, set, remove }</code>', demo: 'storage' },
  { group: 'Browser and state', name: 'Dark', what: 'Light, dark or system, on <code>data-us-scheme</code>', returns: '<code>{ state: { dark, scheme }, set, toggle }</code>' },
  { group: 'Browser and state', name: 'Now', what: 'The current time, ticking', returns: '<code>Date</code>' },
  { group: 'Browser and state', name: 'TimeAgo', what: '"3 minutes ago", kept current', returns: '<code>string</code>', demo: 'timeago' },
  { group: 'Browser and state', name: 'FocusTrap', what: 'Holds Tab inside an element while active', returns: '<code>{ state: { active }, activate, deactivate }</code>' },
]

/** A utility's name in a framework: useX, injectX in Angular, createX in Web Components. */
const utilName = (f: Fw, n: string) => (f === 'angular' ? `inject${n}` : f === 'web' ? (n === 'Hotkey' ? 'bindHotkey' : n === 'LocalStorage' ? 'createStoredValue' : `create${n}`) : `use${n}`)

const DEMOS: Record<string, [IconName, string, string]> = {
  keys: ['keyboard', 'useMagicKeys', `<div class="ut-keys" data-ut-out><span class="ut-hint">Hold a few keys…</span></div>`],
  hotkey: ['command', 'useHotkey', `<div class="ut-hotkey"><kbd data-ut-combo>⌘K</kbd><b data-ut-out>0</b><small>presses</small></div>`],
  pointer: ['pointer', 'usePointer', `<div class="ut-pad" data-ut-target><i class="ut-dot"></i><code data-ut-out>0, 0</code></div>`],
  idle: ['timer', 'useIdle', `<div class="ut-idle"><span class="ut-status" data-ut-out>Active</span><small>Idle after 5 s without a move or key</small></div>`],
  size: ['ruler', 'useElementSize', `<div class="ut-resize" data-ut-target><code data-ut-out>0 × 0</code><small>Drag the corner</small></div>`],
  scroll: ['steps', 'useScroll', `<div class="ut-scroll-wrap"><div class="ut-bar"><i data-ut-bar></i></div><div class="ut-scroll" data-ut-target tabindex="0" aria-label="Scrollable list">${Array.from({ length: 14 }, (_, i) => `<p>Row ${i + 1}</p>`).join('')}</div><code data-ut-out>0%</code></div>`],
  breakpoints: ['monitor', 'useBreakpoints', `<div class="ut-bps" data-ut-out>${['sm', 'md', 'lg', 'xl', '2xl'].map((k) => `<span data-bp="${k}">${k}</span>`).join('')}</div>`],
  spring: ['animated', 'useSpring', `<div class="ut-track" data-ut-target><i class="ut-ball"></i></div><small class="ut-hint">Click anywhere on the track</small>`],
  inertia: ['hand', 'useInertia', `<div class="ut-arena"><div class="ut-puck" data-ut-target>Throw me</div></div>`],
  parallax: ['eye', 'useParallax', `<div class="ut-parallax" data-ut-target><i class="l1"></i><i class="l2"></i><i class="l3"></i></div>`],
  clipboard: ['copy', 'useClipboard', `<div class="ut-copy"><code>npx shadcn add @uispace/dock</code><button type="button" class="btn" data-ut-btn>Copy</button></div>`],
  storage: ['attrs', 'useLocalStorage', `<div class="ut-store"><button type="button" class="btn" data-ut-btn>Liked <b data-ut-out>0</b> times</button><small>Reload the page: it remembers</small></div>`],
  timeago: ['clock', 'useTimeAgo', `<div class="ut-ago"><b data-ut-out>just now</b><small>since you opened this page</small></div>`],
}

export function utilities() {
  const groups = [...new Set(UTILS.map((u) => u.group))]
  const figure = `<figure class="doc-figure dp-utils-fig">
    <div class="dp-box accent">${icon('braces')}<b>createSpring()</b><small>@uispace/core/utils · get · subscribe · set</small></div>
    <div class="dp-arch-fan" aria-hidden="true">${FW.map(() => '<i></i>').join('')}</div>
    <ul class="dp-utils-fws">${FW.map(([id, name, c]) => `<li style="--fw:${c}"><span class="fw-logo" style="--fw:${c}">${fwMark(id)}</span><span><b>${name}</b><code>${utilName(id as Fw, 'Spring')}()</code></span></li>`).join('')}</ul>
    <figcaption>Each utility is one source in <code>@uispace/core/utils</code>, the shape UI SDK uses for its preferences. Every framework wraps it in a few lines, so a hook behaves the same in all six.</figcaption>
  </figure>`
  const demos = UTILS.filter((u) => u.demo).map((u) => {
    const [i, name, body] = DEMOS[u.demo!]
    return `<div class="ut-card" data-ut="${u.demo}"><div class="ut-head"><span class="dp-idea-icon">${icon(i)}</span><code>${name}</code></div><div class="ut-body">${body}</div><p>${u.what}</p></div>`
  }).join('')
  const ref = groups.map((g) => `<h3 class="dp-h3">${g}</h3>${table(['Utility', 'What it gives you', 'Returns'], UTILS.filter((u) => u.group === g).map((u) => [
    FWS.map((f) => `<code data-fw-code="${f}">${utilName(f, u.name)}</code>`).join(''), u.what, u.returns,
  ]))}`).join('')
  const example: Partial<Record<Fw, string>> = {
    react: `import { useRef } from 'react'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/react'\n\nexport function Palette() {\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => setOpen(true))\n  const box = useRef<HTMLDivElement>(null)\n  const size = useElementSize(box)\n\n  return (\n    <div ref={box}>\n      {keys.has('shift') && <p>Shift opens it in a new tab</p>}\n      {size.width < 480 ? <Compact /> : <Full />}\n    </div>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useTemplateRef } from 'vue'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/vue'\n\nconst keys = useMagicKeys()\nuseHotkey('mod+k', () => (open.value = true))\nconst box = useTemplateRef<HTMLDivElement>('box')\nconst size = useElementSize(box)\n</script>\n\n<template>\n  <div ref="box">\n    <p v-if="keys.has('shift')">Shift opens it in a new tab</p>\n    <Compact v-if="size.width < 480" />\n    <Full v-else />\n  </div>\n</template>`,
    svelte: `<script lang="ts">\n  import { useMagicKeys, useHotkey, useElementSize } from '@uispace/svelte'\n\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => (open = true))\n  let box = $state<HTMLDivElement>()\n  const size = useElementSize(() => box)\n</script>\n\n<div bind:this={box}>\n  {#if keys.current.has('shift')}<p>Shift opens it in a new tab</p>{/if}\n  {#if size.current.width < 480}<Compact />{:else}<Full />{/if}\n</div>`,
    solid: `import { Show } from 'solid-js'\nimport { useMagicKeys, useHotkey, useElementSize } from '@uispace/solid'\n\nexport function Palette() {\n  const keys = useMagicKeys()\n  useHotkey('mod+k', () => setOpen(true))\n  let box: HTMLDivElement | undefined\n  const size = useElementSize(() => box)\n\n  return (\n    <div ref={(el) => (box = el)}>\n      <Show when={keys().has('shift')}><p>Shift opens it in a new tab</p></Show>\n      <Show when={size().width < 480} fallback={<Full />}><Compact /></Show>\n    </div>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { injectMagicKeys, injectHotkey, injectElementSize } from '@uispace/angular'\n\n@Component({\n  selector: 'app-palette',\n  template: \`\n    @if (keys().has('shift')) { <p>Shift opens it in a new tab</p> }\n    @if (size().width < 480) { <app-compact /> } @else { <app-full /> }\n  \`,\n})\nexport class Palette {\n  keys = injectMagicKeys()\n  size = injectElementSize() // the host element by default\n  constructor() {\n    injectHotkey('mod+k', () => this.open.set(true))\n  }\n}`,
    web: `import { createMagicKeys, bindHotkey, createElementSize } from '@uispace/web'\n\nconst keys = createMagicKeys()\nkeys.subscribe((s) => hint.hidden = !s.has('shift'))\n\nbindHotkey('mod+k', () => palette.showModal())\n\nconst size = createElementSize(document.querySelector('#palette'))\nsize.subscribe(({ width }) => palette.classList.toggle('compact', width < 480))`,
  }
  const own = `import { createSource } from '@uispace/core/utils'\n\n// Online or offline: state, plus listeners that attach while something subscribes.\nexport const createOnline = () =>\n  createSource(true, ({ set }) => {\n    const on = () => set(navigator.onLine)\n    on()\n    addEventListener('online', on)\n    addEventListener('offline', on)\n    return () => {\n      removeEventListener('online', on)\n      removeEventListener('offline', on)\n    }\n  })`
  const ownUse: Partial<Record<Fw, string>> = {
    react: `import { useSource } from '@uispace/react'\nconst online = useSource(useMemo(createOnline, []))`,
    vue: `import { useSource } from '@uispace/vue'\nconst online = useSource(createOnline()) // a Ref<boolean>`,
    svelte: `import { useSource } from '@uispace/svelte'\nconst online = useSource(createOnline()) // online.current`,
    solid: `import { useSource } from '@uispace/solid'\nconst online = useSource(createOnline()) // online()`,
    angular: `import { injectSource } from '@uispace/angular'\nonline = injectSource(createOnline()) // a Signal<boolean>`,
    web: `const online = createOnline()\nonline.subscribe((on) => banner.hidden = on)`,
  }
  return `<div class="page doc dp ut-page">
    ${head('Utilities', 'Small reactive helpers for the things components keep needing: keys and shortcuts, sizes and scroll, springs and throws, storage, the clipboard and the colour scheme. One source each, the same in all six frameworks.')}
    ${figure}
    ${h2('play', 'Try them')}
    ${p('Every card below runs the real utility, live on this page.')}
    <div class="ut-grid">${demos}</div>
    ${h2('code', 'Use them')}
    ${p('Import from your framework\'s package. Hooks that watch an element take a ref (React), a template ref (Vue), a getter (Svelte and Solid) or an ElementRef (Angular, which defaults to the host element).')}
    ${fwSnippet(example, { react: 'Palette.tsx', vue: 'Palette.vue', svelte: 'Palette.svelte', solid: 'Palette.tsx', angular: 'palette.ts', web: 'main.ts' })}
    ${h2('browse', 'Every utility', 'reference')}
    ${ref}
    ${h2('braces', 'How they work, and your own', 'sources')}
    ${p('A source has an <code>initialState</code> (what the server and the first client render show, so hydration matches), <code>get</code> and <code>subscribe</code>. Its listeners attach only while something subscribes and come off when the last one leaves. <code>createSource</code> builds one; <code>useSource</code> reads it in any framework.')}
    <div class="dp-2">${snippet(own, 'online.ts')}<div>${fwSnippet(ownUse, { react: 'App.tsx', vue: 'App.vue', svelte: 'App.svelte', solid: 'App.tsx', angular: 'app.ts', web: 'main.ts' })}</div></div>
    ${next([
      ['Dark mode', '/dark-mode/', 'scheme', 'useDark, without a flash on load'],
      ['Forms', '/forms/', 'form', 'uispace components in your form library'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Forms

export function forms() {
  const figure = `<figure class="doc-figure dp-forms">
    <div class="dp-forms-side"><b>${icon('form')}Your form</b><small>React Hook Form, TanStack Form, VeeValidate, Angular forms or a plain &lt;form&gt;</small></div>
    <div class="dp-forms-wires" aria-hidden="true">
      <div class="dp-forms-wire"><code>value</code><i class="to"></i></div>
      <div class="dp-forms-wire back"><i class="from"></i><code>valueChange</code></div>
    </div>
    <div class="dp-forms-comp">
      <span class="dp-forms-label">Email</span>
      <span class="dp-forms-input"><i>@</i>ada@lovelace.dev</span>
      <small>a uispace component, controlled</small>
    </div>
    <figcaption>Every uispace input takes its value as a prop and reports changes as an event. That is all a form library needs to drive it.</figcaption>
  </figure>`
  const native = `<form action="/subscribe" method="post">\n  <!-- UI SDK primitives with a name submit like native inputs -->\n  <Slider name="volume" defaultValue={40} />\n  <Switch name="newsletter" />\n  <Select name="plan" items={plans} />\n  <button>Save</button>\n</form>`
  const libs: Partial<Record<Fw, string>> = {
    react: `import { useForm, Controller } from 'react-hook-form'\nimport { InputGroup } from './components/uispace/input-group'\n\nexport function Signup() {\n  const { control, handleSubmit } = useForm({ defaultValues: { email: '' } })\n  return (\n    <form onSubmit={handleSubmit(save)}>\n      <Controller\n        name="email"\n        control={control}\n        rules={{ required: 'Enter your email' }}\n        render={({ field, fieldState }) => (\n          <>\n            <InputGroup value={field.value} onValueChange={(e) => field.onChange(e.value)} type="email" />\n            {fieldState.error && <p role="alert">{fieldState.error.message}</p>}\n          </>\n        )}\n      />\n      <button>Sign up</button>\n    </form>\n  )\n}`,
    vue: `<script setup lang="ts">\nimport { useField, useForm } from 'vee-validate'\nimport InputGroup from './components/uispace/input-group.vue'\n\nconst { handleSubmit } = useForm()\nconst { value: email, errorMessage } = useField<string>('email', (v) => !!v || 'Enter your email')\nconst onSubmit = handleSubmit(save)\n</script>\n\n<template>\n  <form @submit="onSubmit">\n    <InputGroup :value="email" type="email" @value-change="(e) => (email = e.value)" />\n    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>\n    <button>Sign up</button>\n  </form>\n</template>`,
    svelte: `<script lang="ts">\n  import InputGroup from './components/uispace/input-group.svelte'\n\n  let email = $state('')\n  let error = $derived(email.includes('@') ? '' : 'Enter your email')\n</script>\n\n<form method="post">\n  <InputGroup value={email} type="email" onvaluechange={(e) => (email = e.value)} />\n  <input type="hidden" name="email" value={email} />\n  {#if error}<p role="alert">{error}</p>{/if}\n  <button disabled={!!error}>Sign up</button>\n</form>`,
    solid: `import { createSignal } from 'solid-js'\nimport { InputGroup } from './components/uispace/input-group'\n\nexport function Signup() {\n  const [email, setEmail] = createSignal('')\n  const error = () => (email().includes('@') ? '' : 'Enter your email')\n  return (\n    <form onSubmit={(e) => { e.preventDefault(); save({ email: email() }) }}>\n      <InputGroup value={email()} type="email" onValueChange={(e) => setEmail(e.value)} />\n      {error() && <p role="alert">{error()}</p>}\n      <button disabled={!!error()}>Sign up</button>\n    </form>\n  )\n}`,
    angular: `import { Component } from '@angular/core'\nimport { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'\nimport { InputGroup } from './components/uispace/input-group'\n\n@Component({\n  selector: 'app-signup',\n  imports: [InputGroup, ReactiveFormsModule],\n  template: \`\n    <form (ngSubmit)="save(email.value)">\n      <us-input-group type="email" [value]="email.value ?? ''" (valueChange)="email.setValue($event.value)" />\n      @if (email.touched && email.invalid) { <p role="alert">Enter your email</p> }\n      <button [disabled]="email.invalid">Sign up</button>\n    </form>\n  \`,\n})\nexport class Signup {\n  email = new FormControl('', [Validators.required, Validators.email])\n}`,
    web: `import { defineInputGroup } from './components/uispace/input-group'\ndefineInputGroup()\n\nconst field = document.querySelector('us-input-group')!\nconst hidden = document.querySelector<HTMLInputElement>('input[name=email]')!\nfield.addEventListener('valuechange', (e) => {\n  hidden.value = (e as CustomEvent<{ value: string }>).detail.value\n})`,
  }
  const files = { react: 'Signup.tsx', vue: 'Signup.vue', svelte: 'Signup.svelte', solid: 'Signup.tsx', angular: 'signup.ts', web: 'main.ts' }
  return `<div class="page doc dp">
    ${head('Forms', 'uispace works with the form tools you already use. Primitives submit like native inputs; the richer components are controlled, so any form library can drive them.')}
    ${figure}
    ${h2('file', 'A plain form')}
    ${p('The primitives (Input, Select, Checkbox, Switch, Slider, Radio, Number input, Date picker and the rest, from UI SDK) take a <code>name</code> and join the form around them: they submit with it, reset with it and show up in <code>FormData</code>, with no script of yours.')}
    ${snippet(native, 'form.html')}
    ${h2('form', 'With a form library')}
    ${p('The uispace components that hold a value (an input group, a toggle group, an editable title, an angle or ratio slider) are controlled: pass the value in, update it from the change event. Here is the same email field in each framework\'s usual tool:')}
    ${fwSnippet(libs, files)}
    ${h2('check', 'Errors people can find')}
    <ul class="dp-list">
      <li>Show the message next to the field in an element with <code>role="alert"</code>, so screen readers announce it when it appears.</li>
      <li>Wrap a field in UI SDK's <a href="/c/field/">Field</a> to tie its label, description and error to the control.</li>
      <li>Disable the submit button only while the form is sending; before that, let people press it and see what is missing.</li>
    </ul>
    ${next([
      ['Utilities', '/utilities/', 'utils', 'useLocalStorage keeps a draft between visits'],
      ['Accessibility', '/accessibility/', 'a11y', 'Keyboard, labels and contrast'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- Registry

export function registry() {
  const item = JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: 'pricing-slider',
    type: 'registry:block',
    dependencies: ['@uispace/core', '@ui-sdk/core', 'animejs'],
    registryDependencies: [`${SITE}/r/theme.json`],
    files: [{ path: 'registry/uispace/pricing-slider.tsx', content: '…', type: 'registry:component', target: '@components/uispace/pricing-slider.tsx' }],
    meta: { docs: `${SITE}/c/pricing-slider/` },
  }, null, 2)
  const own = JSON.stringify({ slug: 'pricing-slider', framework: 'vue', dependencies: ['@uispace/core', '@uispace/theme', 'animejs'], setup: ["import '@uispace/theme' once, in your app's entry file"], files: [{ path: 'pricing-slider.vue', content: '…' }] }, null, 2)
  const routes: [string, string, string][] = [
    ['shadcn (React)', `/r/{name}.json`, 'shadcn registry items, plus <code>/r/registry.json</code>'],
    ['shadcn-vue', `/r/shadcn-vue/{name}.json`, 'The same items for the shadcn-vue CLI'],
    ['shadcn-svelte', `/r/shadcn-svelte/{name}.json`, 'The same items for the shadcn-svelte CLI'],
    ['Every framework', `/r/{framework}/{name}.json`, 'uispace\'s own JSON: files, packages and setup for react, vue, svelte, solid, angular and web'],
    ['The index', '/r/index.json', 'Every item: slug, title, description, kind'],
    ['MCP', '/mcp', 'The same registry for agents: <code>search_components</code>, <code>get_component</code>, <code>get_setup</code>'],
  ]
  const figure = `<figure class="doc-figure dp-reg">
    <div class="dp-box">${icon('braces')}<b>One spec per component</b><small>registry/&lt;slug&gt;/&lt;slug&gt;.spec.mjs</small></div>
    <div class="dp-reg-arrow" aria-hidden="true"></div>
    <div class="dp-box accent">${icon('registry')}<b>The registry</b><small>built with the site</small></div>
    <div class="dp-reg-arrow" aria-hidden="true"></div>
    <ul class="dp-reg-outs">
      <li>${icon('terminal')}<b>shadcn CLIs</b><small>React, Vue, Svelte</small></li>
      <li>${icon('braces')}<b>JSON</b><small>all six frameworks</small></li>
      <li>${icon('plug')}<b>MCP server</b><small>your agent</small></li>
      <li>${icon('markdown')}<b>llms.txt</b><small>language models</small></li>
    </ul>
    <figcaption>Everything is generated from the same specs at build time, so the CLI, the JSON, the MCP server and the docs always describe the same files.</figcaption>
  </figure>`
  return `<div class="page doc dp">
    ${head('Registry', 'Every uispace item is published as data: shadcn registry items for the CLIs, plain JSON for every framework, and an MCP server for agents. Use it to install, or to build your own tools on top.')}
    ${figure}
    ${h2('registry', 'Where it lives')}
    ${table(['For', 'URL', 'What you get'], routes.map(([a, b, c]) => [a, `<code>${esc(b)}</code>`, c]))}
    ${h2('braces', 'A shadcn registry item', 'item')}
    ${p('Items follow shadcn\'s <code>registry-item.json</code> schema. <code>registryDependencies</code> pulls in the theme item, which adds <code>@uispace/theme</code> and its CSS import; blocks and templates also list the components they are built from.')}
    ${snippet(item, `/r/pricing-slider.json`)}
    ${h2('package', 'The per-framework JSON', 'framework-json')}
    ${p('For Solid, Angular and Web Components, and for tools of your own, <code>/r/&lt;framework&gt;/&lt;name&gt;.json</code> gives the files with their contents, the packages to install and any setup step, in a shape that doesn\'t need the shadcn CLI.')}
    ${snippet(own, '/r/vue/pricing-slider.json')}
    ${h2('plug', 'For agents')}
    ${p('The MCP server at <code>/mcp</code> reads the same registry. Connect it once and your agent can search, fetch and set up any item in your framework; <a href="/ai/">Using with AI</a> has the setup for each client.')}
    ${next([
      ['llms.txt', '/llms-txt/', 'markdown', 'The registry as text for language models'],
      ['CLI', '/cli/', 'terminal', 'Install from the registry'],
    ])}
  </div>`
}

// ---------------------------------------------------------------- llms.txt

export function llmsTxt(count: number) {
  const sample = `# uispace\n\n> Every component, every framework: primitives, UI components,\n> blocks, charts and page templates for React, Vue, Svelte, Solid,\n> Angular and Web Components.\n\n## Install\n\nuispace is a shadcn registry. React: add "registries" …\n\n## Components\n\n- [Pricing slider](${SITE}/c/pricing-slider/index.md): Usage-based\n  pricing: drag the slider to your volume and the price counts …`
  const figure = `<figure class="doc-figure dp-llms">
    <div class="dp-llms-doc"><div class="dp-term-bar"><i></i><i></i><i></i><span>/llms.txt</span></div><pre><code>${esc(sample)}</code></pre></div>
    <div class="dp-llms-links">
      <div class="dp-llms-link">${icon('markdown')}<span><b>/c/&lt;slug&gt;/index.md</b><small>one page as Markdown: props, events, keyboard, usage</small></span></div>
      <div class="dp-llms-link">${icon('markdown')}<span><b>/skill/SKILL.md</b><small>how to add and restyle uispace</small></span></div>
      <div class="dp-llms-link">${icon('braces')}<span><b>/r/index.json</b><small>the same list, as JSON</small></span></div>
    </div>
  </figure>`
  return `<div class="page doc dp">
    ${head('llms.txt', `A plain-text map of uispace for language models: how to install it and a one-line description of all ${count} items, each linking to its page as Markdown.`)}
    ${figure}
    ${h2('markdown', 'Give it to a model')}
    ${p('Paste the URL into a chat, or put it in your agent\'s instructions. The model reads the index first and fetches only the pages it needs, which keeps its context small.')}
    <div class="dp-2">${snippet(`${SITE}/llms.txt`, 'URL', true)}${snippet(`# AGENTS.md\nFor UI, use uispace components. Index: ${SITE}/llms.txt`, 'AGENTS.md')}</div>
    ${h2('file', 'Every page as Markdown')}
    ${p('Add <code>index.md</code> to any component\'s address for the same page without the site around it: what it is, its props and events, its keyboard map and how to use it in each framework.')}
    ${snippet(`${SITE}/c/pricing-slider/index.md`, 'URL', true)}
    ${next([
      ['Agent skill', '/skill/', 'sparkles', 'Teach your agent the whole workflow'],
      ['Using with AI', '/ai/', 'bot', 'The MCP server and Copy for AI'],
    ])}
  </div>`
}
