// The Philosophy page: why uispace is built the way it is, how a component travels from one spec
// to six frameworks, and what every package holds. Like the other Docs pages, each idea has a
// picture drawn in HTML so it pre-renders and follows the theme.
import type { Entry } from './catalog'
import { icon, fwMark, type IconName } from './icons'
import { snippet, head, next, FW } from './docs-kit'
import bundle from '../data/bundle.json'
import picked from '../data/picked.json'

const h2 = (i: IconName, t: string, id: string) => `<h2 class="doc-h2" id="${id}">${icon(i)}${t}</h2>`
const p = (t: string) => `<p class="dp-p">${t}</p>`
const yes = `<span class="ph-yes">${icon('check')}<span data-slot="sr-only">Yes</span></span>`
const no = `<span class="ph-no">${icon('close')}<span data-slot="sr-only">No</span></span>`
const fwChips = () => FW.map(([id, name, c]) => `<span class="ph-fw" data-for-fw="${id}" style="--fw:${c}" title="${name}"><span class="fw-logo" style="--fw:${c}">${fwMark(id)}</span><span data-slot="sr-only">${name}</span></span>`).join('')

// ---------------------------------------------------------------- pictures

/** The stack: what's yours, what's generated, what's shared. */
const stack = () => `<figure class="doc-figure ph-stack" aria-label="The layers of a uispace component">
  <div class="ph-layers">
    <div class="ph-layer is-own">
      <span class="ph-layer-tag">Yours</span>
      <span class="ph-layer-body">${icon('file')}<b>Your component file</b><small>markup, parts, props: copied into your project, edit freely</small></span>
    </div>
    <div class="ph-layer">
      <span class="ph-layer-tag">Generated</span>
      <span class="ph-layer-body">${icon('plug')}<b>The adapter inside it</b><small>mount · update · unmount, nothing else</small></span>
      <span class="ph-fws">${fwChips()}</span>
    </div>
    <div class="ph-layer is-core">
      <span class="ph-layer-tag">npm</span>
      <span class="ph-layer-body">${icon('command')}<b>@uispace/core</b><small>the controller: state, actions, keyboard, timers, measuring</small></span>
    </div>
    <div class="ph-layer is-engines">
      <span class="ph-layer-tag">engines</span>
      <span class="ph-engine">${icon('hand')}<b>@ui-sdk/core</b><small>gestures, velocity, headless primitives</small></span>
      <span class="ph-engine">${icon('animated')}<b>anime.js</b><small>every spring and tween</small></span>
      <span class="ph-engine">${icon('map')}<b>d3-geo · MapLibre</b><small>maps only</small></span>
    </div>
  </div>
  <div class="ph-side">
    <span class="ph-layer-tag">npm</span>
    ${icon('palette')}<b>@uispace/theme</b>
    <small>one stylesheet styles every layer by <code>data-slot</code>, in all six frameworks</small>
  </div>
  <figcaption>Read it top to bottom: the further down, the more it is shared and the less you should need to touch it. You own the top; npm keeps the rest up to date.</figcaption>
</figure>`

/** From one spec to your project. */
const pipeline = () => `<figure class="doc-figure ph-pipe" aria-label="How a component is made and delivered">
  <ol class="ph-pipe-steps">
    <li><span class="ph-step-icon">${icon('braces')}</span><b>Spec</b><small><code>registry/&lt;slug&gt;/*.spec.mjs</code><br>template, props, events, slots</small></li>
    <li><span class="ph-step-icon">${icon('terminal')}</span><b>pnpm generate</b><small>one generator per framework</small></li>
    <li class="wide"><span class="ph-step-icon">${icon('file')}</span><b>Six files</b><span class="ph-fws">${fwChips()}</span><small>type-checked as your app would see them</small></li>
    <li><span class="ph-step-icon">${icon('registry')}</span><b>Registry</b><small>shadcn items, JSON, MCP, llms.txt</small></li>
    <li><span class="ph-step-icon">${icon('browse')}</span><b>Your project</b><small><code>components/uispace/</code></small></li>
  </ol>
  <figcaption>Nobody writes the six framework files by hand. A change to a component is a change to its spec or its controller, and the generator carries it to every framework in the same commit.</figcaption>
</figure>`

/** The loop between an adapter and its controller. */
const loop = () => `<figure class="doc-figure ph-loop" aria-label="How state moves between your app, the adapter and the controller">
  <div class="ph-loop-grid">
    <div class="ph-node is-app">${icon('browse')}<b>Your app</b><small>passes <code>value</code>, listens to <code>onChange</code></small></div>
    <div class="ph-edges in">
      <span class="ph-edge"><code>setValue(v)</code>${icon('next')}</span>
      <span class="ph-edge back">${icon('prev')}<code>onChange(e)</code></span>
    </div>
    <div class="ph-node is-core">${icon('command')}<b>Controller</b><small>owns the state, decides what happens next</small></div>
    <div class="ph-edges out"><span class="ph-edge"><code>subscribe</code>${icon('next')}</span></div>
    <div class="ph-node is-dom">${icon('code')}<b>Adapter renders</b><small>the template, from <code>getState()</code></small></div>
    <div class="ph-edge up">${icon('chevron')}<code>listeners bound on mount</code></div>
    <div class="ph-node is-user">${icon('pointer')}<b>Pointer and keys</b><small>drag, click, type</small></div>
  </div>
  <figcaption>Props flow in through setters, state flows out through one subscribe, and events flow back as <code>on&lt;Name&gt;</code> callbacks. Every framework speaks to the controller in exactly these words, which is why the six behave alike.</figcaption>
</figure>`

/** Gesture in, spring out. */
const motion = () => `<figure class="doc-figure ph-motion" aria-label="From a drag to a spring">
  <div class="ph-motion-row">
    <div class="ph-mstep">${icon('pointer')}<b>Pointer</b><small>down, move, up</small></div>
    <span class="ph-marrow" aria-hidden="true">${icon('next')}</span>
    <div class="ph-mstep">${icon('hand')}<b>UI SDK reads it</b><small><code>bindDrag</code>, <code>createVelocityTracker</code>, <code>rubberBand</code></small></div>
    <span class="ph-marrow" aria-hidden="true">${icon('next')}</span>
    <div class="ph-mstep">${icon('ruler')}<b>The controller decides</b><small>release velocity in px/ms, <code>projectDistance</code>: keep, snap or throw</small></div>
    <span class="ph-marrow" aria-hidden="true">${icon('next')}</span>
    <div class="ph-mstep accent">${icon('animated')}<b>anime.js runs it</b><small><code>spring({ response, damping })</code> seeded with that velocity</small></div>
  </div>
  <svg class="ph-curve" viewBox="0 0 600 90" preserveAspectRatio="none" role="img" aria-label="A spring overshoots its target a little and settles">
    <line x1="0" y1="20" x2="600" y2="20" class="ph-curve-target"/>
    <path d="M0 88 C 60 88, 90 6, 150 10 S 230 26, 270 19 S 330 18, 380 20 L 600 20" class="ph-curve-line"/>
      </svg>
  <div class="ph-curve-legend"><span>release</span><span>settles on the target, after a small overshoot</span></div>
  <figcaption>Gestures are read by UI SDK, the decision is the controller's, and every frame is drawn by anime.js, so a fling carries its speed into the spring instead of starting from zero. State changes without a gesture use the three spring tokens in CSS; under reduced motion all of them finish at once.</figcaption>
</figure>`

/** The cascade layers, lowest first. */
const layers = () => `<figure class="doc-figure ph-cascade" aria-label="The theme's cascade layers">
  <div class="ph-sheets">
    <div class="ph-sheet" style="--n:0"><code>@layer uispace-helpers</code><small>layout helpers (row, stack, controls) that a component's own rules override</small></div>
    <div class="ph-sheet" style="--n:1"><code>@layer uispace.base</code><small>UI SDK's structural stylesheet: layout that makes primitives work</small></div>
    <div class="ph-sheet" style="--n:2"><code>@layer uispace</code><small>tokens and the look of every <code>data-slot</code></small></div>
    <div class="ph-sheet yours" style="--n:3"><code>your CSS</code><small>unlayered, so it wins: no <code>!important</code>, no specificity fights</small></div>
  </div>
  <figcaption>Later layers win over earlier ones, and your classes, outside any layer, win over all of them. That is the whole override story.</figcaption>
</figure>`

/** Three ways to ship components, compared. */
const compare = () => {
  const rows: [string, string, string, string][] = [
    ['You own the markup and can edit it', no, yes, yes],
    ['Behaviour fixes arrive with an update', yes, no, yes],
    ['One component, six frameworks behave the same', no, no, yes],
    ['Restyle without <code>!important</code>', 'varies', yes, yes],
    ['Nothing to fork when you need one change', no, yes, yes],
  ]
  return `<figure class="doc-figure ph-compare" aria-label="Three ways to ship components">
    <div class="dp-table-wrap"><table class="dp-table ph-compare-table">
      <thead><tr><th><span class="ph-q">Question</span></th><th>${icon('package')}A packaged library<small>import a component, configure it</small></th><th>${icon('copy')}Copy all the code<small>the component and its logic live in your repo</small></th><th class="us">${icon('compass')}uispace<small>copy the markup, install the behaviour</small></th></tr></thead>
      <tbody>${rows.map(([q, a, b, c]) => `<tr><th scope="row">${q}</th><td>${a}</td><td>${b}</td><td class="us">${c}</td></tr>`).join('')}</tbody>
    </table></div>
    <figcaption>The split is the point: the part people change (markup and styles) is yours, and the part that is hard to get right (gestures, focus, keyboard, timing) stays in a package you can update.</figcaption>
  </figure>`
}

// ---------------------------------------------------------------- packages

type Pkg = { name: string; icon: IconName; role: string; when: string; inside: string[]; deps: string; core?: boolean }

const PACKAGES: Pkg[] = [
  {
    name: '@uispace/core', icon: 'command', core: true,
    role: 'Every behaviour in uispace, with no framework in it.',
    when: 'Always. Each component file imports its controller from here.',
    inside: [
      'One controller per component, as <code>@uispace/core/&lt;slug&gt;</code>, and per block, as <code>@uispace/core/blocks/&lt;slug&gt;</code>. Each subpath is its own module, so you ship only what you import.',
      'The shared shape of every controller: <code>getState()</code>, <code>subscribe()</code>, <code>mount(el)</code>, a <code>set&lt;Prop&gt;</code> per prop, actions, and <code>destroy()</code>. Most are built with <code>define()</code>, which adds the setters, the <code>on&lt;Event&gt;</code> calls and the scroll reveal of blocks.',
      '<code>/motion</code> and <code>/layout</code>: the engine behind <code>Motion</code>, <code>Presence</code> and layout animations. <code>/physics</code>: springs that take a release velocity. <code>/gestures</code>: swipe deck, sheet and drag-to-dismiss bindings.',
      '<code>/utils</code>: the framework-free sources behind every <a href="/utilities/">utility</a> (<code>createSource</code>: initial state, get, subscribe, listeners only while subscribed, safe on the server).',
      'Map kits: d3-geo and TopoJSON for the drawn maps, MapLibre (an optional peer) for tile maps.',
    ],
    deps: 'peers <code>@ui-sdk/core</code>, <code>animejs</code>, optional <code>maplibre-gl</code>',
  },
  {
    name: '@uispace/theme', icon: 'palette',
    role: 'The stylesheet: one import styles everything, in every framework.',
    when: 'Always, once, in your app\'s entry CSS: <code>@import "@uispace/theme"</code>.',
    inside: [
      'Tokens: colour, radius, the ink colours for text, the selected-state fill, and three springs (snappy, bouncy, gentle) as CSS <code>linear()</code> curves with durations. All colours use <code>light-dark()</code>, so dark mode needs no script.',
      'The look of every part, written against <code>data-slot</code> attributes rather than class names, so the markup in your file stays free of styling.',
      'Cascade layers (<code>uispace-helpers</code>, <code>ui-sdk</code>, <code>uispace</code>) under your own CSS, plus UI SDK\'s structural stylesheet underneath.',
      'Reduced motion: under <code>prefers-reduced-motion</code> every spring duration becomes zero.',
    ],
    deps: 'peer <code>@ui-sdk/core</code> (its structural CSS)',
  },
  {
    name: '@uispace/scenes', icon: 'webgl',
    role: 'WebGL and Three.js: the engine and the open scenes.',
    when: 'Only for shader backgrounds and 3D scenes, with <code>@uispace/scenes/styles.css</code>.',
    inside: [
      '<code>/gl</code> and <code>/shader-background</code>: the WebGL2 runtime: one context shared by every scene on the page, each canvas sized to its box, frames drawn only while it is on screen and the tab is visible, and a still frame under reduced motion.',
      '<code>/three/effect</code>, <code>/three/shade</code>, <code>/three/text</code>, <code>/three/glsl</code>: the Three.js setup every 3D scene shares.',
      'The open scenes (aurora, galaxy, nebula, silk, starfield…), each its own subpath. Pro scenes build on this same engine.',
    ],
    deps: '<code>@uispace/core</code>, <code>three</code>',
  },
  {
    name: '@uispace/web', icon: 'code',
    role: 'What generated Web Components need at runtime.',
    when: 'With Web Components, or any page without a framework.',
    inside: [
      '<code>/render</code>: <code>attr</code>, <code>keyed</code>, <code>toggle</code>, <code>slotted</code> and <code>text</code>, the five helpers a generated <code>&lt;us-*&gt;</code> element uses to update its template in place. Nodes are kept, not rebuilt, so a controller can animate the element it bound to.',
      '<code>&lt;ui-motion&gt;</code>, and every utility as <code>createX</code>.',
    ],
    deps: '<code>@uispace/core</code>',
  },
  {
    name: '@uispace/react · vue · svelte · solid · angular', icon: 'plug',
    role: 'Optional helpers in each framework\'s own idiom.',
    when: 'When you want <code>Motion</code> or a utility. Components don\'t need them.',
    inside: [
      'Motion: <code>Motion</code> and <code>Presence</code> (React, Vue, Solid), the <code>motion</code> attachment and <code>motionExit</code> transition (Svelte), <code>MotionDirective</code> (Angular).',
      'Utilities: <code>useMagicKeys</code>, <code>useSpring</code>, <code>useDark</code> and the rest; <code>injectX</code> in Angular. Each is a thin wrapper over the same source in <code>@uispace/core/utils</code>, so they agree across frameworks.',
    ],
    deps: '<code>@uispace/core</code>, your framework',
  },
]

const pkgMap = () => `<figure class="doc-figure ph-map" aria-label="How the packages depend on each other">
  <div class="ph-map-grid">
    <div class="ph-pk is-app">${icon('browse')}<b>Your component files</b><small>generated, in your repo</small></div>
    <div class="ph-pk-row">
      <div class="ph-pk">${icon('plug')}<b>react · vue · svelte · solid · angular</b><small>optional helpers</small></div>
      <div class="ph-pk">${icon('code')}<b>@uispace/web</b><small>custom elements</small></div>
      <div class="ph-pk">${icon('webgl')}<b>@uispace/scenes</b><small>WebGL, Three.js</small></div>
    </div>
    <div class="ph-pk is-core">${icon('command')}<b>@uispace/core</b><small>every controller</small></div>
    <div class="ph-pk-row peers">
      <div class="ph-pk">${icon('hand')}<b>@ui-sdk/core</b><small>peer</small></div>
      <div class="ph-pk">${icon('animated')}<b>animejs</b><small>peer</small></div>
      <div class="ph-pk">${icon('map')}<b>maplibre-gl</b><small>optional peer</small></div>
    </div>
  </div>
  <div class="ph-pk is-theme">${icon('palette')}<b>@uispace/theme</b><small>CSS only: depends on nothing but UI SDK's stylesheet</small></div>
  <figcaption>Everything leans on <code>@uispace/core</code>, and core leans only on its engines. The theme stands apart: it can be swapped or extended without touching a line of TypeScript.</figcaption>
</figure>`

const pkgCard = (k: Pkg) => `<section class="ph-pkg${k.core ? ' core' : ''}" aria-labelledby="pkg-${k.name.replace(/[^a-z]+/g, '-')}">
  <header><span class="ph-pkg-icon">${icon(k.icon)}</span><span><h3 id="pkg-${k.name.replace(/[^a-z]+/g, '-')}"><code>${k.name}</code></h3><p>${k.role}</p></span></header>
  <dl>
    <div><dt>Install it</dt><dd>${k.when}</dd></div>
    <div><dt>Depends on</dt><dd>${k.deps}</dd></div>
  </dl>
  <ul>${k.inside.map((i) => `<li>${i}</li>`).join('')}</ul>
</section>`

// ---------------------------------------------------------------- tree-shaking

const kb = (n: number) => (n < 1024 ? `${(n / 1024).toFixed(1)}` : (n / 1024).toFixed(n < 10240 ? 1 : 0))

/** Measured by scripts/check-shake.mjs (pnpm check:shake): what one import adds to an app. */
const sizes = () => {
  const rows = bundle.js
  const max = Math.max(...rows.map((r) => r.gzip))
  // A square-root scale, so 0.4 kB and 68 kB both stay readable on one axis.
  const w = (n: number) => Math.max(1.5, Math.sqrt(n / max) * 100)
  return `<figure class="doc-figure ph-sizes" aria-label="What one import adds to an app, gzipped">
    <table class="ph-bars">
      <caption data-slot="sr-only">Bundle size of single imports, minified and gzipped</caption>
      <thead data-slot="sr-only"><tr><th>Import</th><th>Package</th><th>Gzipped</th><th>Minified</th></tr></thead>
      <tbody>${rows.map((r) => `<tr${r.whole ? ' class="is-whole"' : ''}>
        <th scope="row"><code>${r.code.replace(/console\.log.*$/, '').replace(/</g, '&lt;')}</code></th>
        <td class="ph-bar-cell"><span class="ph-bar" style="--w:${w(r.gzip).toFixed(1)}%"></span><b>${kb(r.gzip)} kB</b><small>${kb(r.bytes)} kB min</small></td>
      </tr>`).join('')}</tbody>
    </table>
    <figcaption>What each import adds to an app, gzipped (bundled with ${bundle.bundler}; React, Vue, anime.js and the other engines left out, since your app has them already). Importing one controller from the package root costs exactly what its subpath costs. The bars use a square-root scale.</figcaption>
  </figure>`
}

// ---------------------------------------------------------------- code

const SPEC = `export default defineComponent({
  name: 'NumberTicker',
  slug: 'number-ticker',
  controller: { create: 'createNumberTicker', from: '@uispace/core/number-ticker' },
  props: [
    { name: 'value', type: 'number', sync: 'setValue' },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  template: el('span', { 'data-slot': 'number-ticker', ref: 'root', role: 'img', ':aria-label': 'state.label' }, [
    each('char', 'state.chars', 'char.key',
      el('span', { 'data-slot': 'number-ticker-char', '--digit': 'char.digit ?? 0' }, [ /* … */ ])),
  ]),
})`

const CONTROLLER = `export interface NumberTicker {
  getState(): NumberTickerState        // what the template renders
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void       // bind listeners, measure, start timers
  setValue(value: number): void        // one setter per prop
  setFormat(format?: Intl.NumberFormatOptions): void
  destroy(): void                      // undo everything mount did
}`

const REACT = `const [controller] = useState(() => createNumberTicker({ value: props.value, format: props.format }))
const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)

useEffect(() => controller.setValue(props.value), [controller, props.value])
useEffect(() => {
  controller.mount(root.current!)
  return () => controller.destroy()
}, [controller])`

const VUE = `const controller = createNumberTicker({ value: props.value, format: props.format })
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))

watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => controller.mount(root.value!))
onBeforeUnmount(() => { unsubscribe(); controller.destroy() })`

const CSS = `@layer uispace {
  [data-slot="number-ticker-reel"] {
    translate: 0 calc(var(--digit, 0) * -1.15em);
    transition: translate var(--us-spring-bouncy-duration) var(--us-spring-bouncy);
  }
}`

// ---------------------------------------------------------------- page

export function philosophy(catalog: Entry[]) {
  const choices: [IconName, string, string][] = [
    ['scale', 'No behaviour in an adapter', 'If React needed one line of logic that Vue did not have, the two would drift apart. So adapters may only mount, update and unmount; anything that decides belongs in the controller.'],
    ['palette', 'No styling in the markup', 'Component files carry <code>data-slot</code> names, never utility classes or inline colours. The theme owns the look, so a restyle is CSS and an update to the markup never fights your styles.'],
    ['animated', 'One motion system', 'No per-component easing curves. Three springs, tuned once, set in tokens you can change, and anime.js for anything driven by a gesture. It is why everything feels like one library.'],
    ['sparkles', 'Flat colour', 'No decorative gradients in the theme or the demos. Gradients stay only where they are the thing itself: chart fills, shimmers, light effects.'],
    ['a11y', 'Accessible is not a later pass', 'Roles, labels, keyboard maps and focus are part of the spec and the controller, and contrast is checked at 4.5:1 in both schemes. A component without them is not finished.'],
    ['flask', 'Tested the way people use it', 'Tests drive a real mouse and keyboard in all six frameworks, because a scripted click skips the pointer events a drag depends on. Previews are audited with axe in light and dark.'],
  ]
  return `<div class="page doc dp ph">
    ${head('Philosophy', `Why uispace is built the way it is: how one spec becomes ${catalog.length} components that behave the same in six frameworks, what each layer is responsible for, and what every package holds.`)}
    ${stack()}

    ${h2('compass', 'The idea in one sentence', 'idea')}
    ${p('Copy what people change, install what is hard to get right. The markup and the look of a component are yours to edit, so they live in your project as a file. The behaviour (drag physics, focus, keyboard maps, timers, measuring) is the part that takes the longest to get right and the part you most want fixed for you, so it lives in a package you update.')}
    ${compare()}

    ${h2('braces', 'Written once, as a spec', 'spec')}
    ${p('Each component starts as a spec: a small JavaScript description of its template, props, events and slots, in a vocabulary every framework can express (<code>el</code>, <code>text</code>, <code>each</code>, <code>when</code>, <code>use</code>). It names the controller it drives and which setter each prop syncs to.')}
    ${snippet(SPEC, 'registry/number-ticker/number-ticker.spec.mjs')}
    ${p('<code>pnpm generate</code> turns that spec into idiomatic code for each framework: a React function component with hooks, a Vue single-file component, a Svelte 5 component with runes, a Solid component without JSX, an Angular standalone component with signals, and a custom element. Then every generated file is type-checked the way your app would see it.')}
    ${pipeline()}

    ${h2('command', 'The controller holds the behaviour', 'controller')}
    ${p('Behind every component is a controller in <code>@uispace/core</code>: a plain object with no framework in it. It owns the state, binds the pointer and keyboard on <code>mount</code>, and exposes the same small surface everywhere.')}
    ${snippet(CONTROLLER, 'the shape every controller shares')}
    ${loop()}
    ${p('Because the controller doesn\'t know which framework is calling it, it is the single place a behaviour can be fixed, and a fix there reaches React, Vue, Svelte, Solid, Angular and Web Components at once. It also makes components easy to test: the controller can be driven without any framework at all.')}

    ${h2('plug', 'Adapters only mount', 'adapters')}
    ${p('The generated file does three things in its framework\'s own idiom: create the controller and subscribe to its state, pass prop changes to its setters, and call <code>mount</code> and <code>destroy</code> at the right moment. Here are the same lines in React and Vue; the other four read the same way.')}
    <div class="dp-2">${snippet(REACT, 'number-ticker.tsx')}${snippet(VUE, 'number-ticker.vue')}</div>
    ${p('Small framework differences are handled by the generator, never by hand: React\'s attribute names, Vue casting a missing boolean to <code>false</code>, Angular\'s signal inputs, Solid shipping as plain JavaScript. Your file looks like code someone on your team would write.')}

    ${h2('animated', 'Motion: gestures read, springs run', 'motion')}
    ${motion()}
    ${p('Motion that follows a state change (a tab pill sliding, a digit rolling) is plain CSS: a transition on the property, timed by one of the spring tokens. Motion that follows a hand (a card thrown off a deck, a sheet dragged down) needs the release velocity, so the controller hands it to an anime.js spring. Either way the timing comes from one place, and <code>prefers-reduced-motion</code> turns it all off.')}
    ${snippet(CSS, 'how the number ticker rolls, in the theme')}

    ${h2('palette', 'Styling: one stylesheet, layered', 'styling')}
    ${p('Parts are styled by <code>data-slot</code>, the same attribute in every framework, so one stylesheet serves all six. It reaches only elements with <code>data-us</code>, which every uispace component has, so it never restyles the rest of your page. Colours are tokens with <code>light-dark()</code> values that follow the page, and <code>data-us-scheme</code> pins a scheme on any element.')}
    ${layers()}

    ${h2('package', 'The packages', 'packages')}
    ${p('uispace is a handful of packages with clear jobs. You always need two: <code>@uispace/core</code> and <code>@uispace/theme</code>. The CLI installs them for you; the rest are opt-in.')}
    ${pkgMap()}
    <div class="ph-pkgs">${PACKAGES.map(pkgCard).join('')}</div>

    ${h2('flask', 'Tree-shaking', 'tree-shaking')}
    ${p('You pay only for what you import. Every JavaScript package is built for it, and a check proves it before each release:')}
    <ul class="ph-list">
      <li><b>ES modules only</b>, built one file per source module, so a bundler sees each controller, utility and scene on its own.</li>
      <li><b><code>"sideEffects": false</code></b> on every JavaScript package (the CSS files of the theme and scenes are listed as the only side effects), so unused modules are dropped without being read.</li>
      <li><b>No work at import time.</b> Nothing registers a custom element, adds a listener or touches the DOM when a module loads. The few top-level calls (a shared spring, a React context, Vue's <code>defineComponent</code>) are marked <code>/* @__PURE__ */</code>, so an unused one is removed.</li>
      <li><b>Subpaths and the root are equal.</b> <code>@uispace/core/number-ticker</code> and <code>import { createNumberTicker } from '@uispace/core'</code> produce the same bundle. Subpaths are still the habit of the generated files, because they keep dev servers and type checks fast.</li>
    </ul>
    ${sizes()}
    ${p('<code>pnpm check:shake</code> bundles these imports with esbuild, fails if one pulls in something it shouldn\'t (a utility bringing <code>Motion</code>, one controller bringing another), and rejects any top-level call in a package without a pure annotation. It runs in <code>pnpm release:check</code>, and the numbers on this page come from its last run. Rolldown, the bundler inside Vite, gives the same sizes.')}
    <div class="ph-note">${icon('palette')}<div><b>The stylesheet needs one line of help.</b><p>Bundlers can\'t tree-shake CSS, so <code>@uispace/theme</code> comes whole: ${kb(bundle.theme.bytes)} kB minified, ${kb(bundle.theme.gzip)} kB gzipped. Its <a href="/installation/#css-size">PostCSS plugin</a> does the shaking instead: it keeps the rules for the components in your project, in their original order, so a landing page ships about ${Math.round(picked.sets[2].gzip)} kB.</p></div></div>

    ${h2('scale', 'Choices we made on purpose', 'choices')}
    <div class="dp-ideas">${choices.map(([i, t, d]) => `<div class="dp-idea"><span class="dp-idea-icon">${icon(i)}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div>

    ${h2('docs', 'Read next', 'next')}
    ${next([
      ['Installation', '/installation/', 'install', 'Add the core and theme, then any component'],
      ['Themes and modes', '/themes/', 'palette', 'The tokens and layers in practice'],
      ['Utilities', '/utilities/', 'utils', 'The same createSource idea, for your own code'],
      ['Accessibility', '/accessibility/', 'a11y', 'Keyboard maps and roles for every component'],
    ])}
  </div>`
}
