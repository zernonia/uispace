// Every utility in @uispace/core/utils, as the docs describe it: the overview page lists them and
// each one gets its own page (docs-utils.ts) with a live demo, usage in six frameworks and its API.

export type Fw = 'react' | 'vue' | 'svelte' | 'solid' | 'angular' | 'web'

/** [name, type, default, what it does] */
export type Param = [string, string, string, string]
/** [name, type, what it holds] */
export type Field = [string, string, string]

/** A small example, printed in each framework's syntax by docs-utils.ts.
 *  `TARGET` in `args` is the watched element; `$` in a line or style is the state. */
export interface Use {
  v: string
  target?: string
  args?: string
  methods?: string[]
  lines: string[]
  buttons?: [label: string, call: string][]
  style?: [prop: string, value: string]
}

export interface Util {
  name: string
  slug: string
  group: string
  what: string
  returns: string
  demo?: string
  lede: string
  sig: string
  params: Param[]
  fields: Field[]
  methods?: Field[]
  ssr: string
  related: string[]
  use?: Use
  code?: Partial<Record<Fw, string>>
  notes?: string[]
}

export const GROUPS = ['Input and keys', 'Layout and viewport', 'Motion', 'Browser and state'] as const

export const UTILS: Util[] = [
  // ---------------------------------------------------------------- Input and keys
  {
    group: 'Input and keys', name: 'MagicKeys', slug: 'magic-keys', demo: 'keys',
    what: 'The keys held now, and whether a chord is held', returns: '<code>{ pressed, has(combo) }</code>',
    lede: 'Which keys are held right now, for chords and "hold Shift to…" hints. It clears itself when the window loses focus, so no key ever stays stuck down.',
    sig: 'createMagicKeys(options?: { target?: Element | Window }): Source<MagicKeysState>',
    params: [['target', 'Element | Window', 'window', 'Where to listen for keys.']],
    fields: [
      ['pressed', 'readonly string[]', 'Every key held now, by name (<code>shift</code>, <code>ctrl</code>, <code>a</code>, <code>up</code>), in the order they went down.'],
      ['has(combo)', '(combo: string) => boolean', 'Whether a combo is held: <code>has(\'shift+a\')</code>, <code>has(\'mod+k\')</code>. <code>mod</code> is ⌘ on Apple devices and Ctrl elsewhere.'],
    ],
    ssr: 'Nothing is held: <code>pressed</code> is empty and <code>has()</code> is false until the browser takes over.',
    related: ['Hotkey', 'Pointer', 'Idle'],
    use: { v: 'keys', lines: ['Held: {$.pressed.join(\' + \') || \'nothing\'}', '{$.has(\'shift\') ? \'Shift opens it in a new tab\' : \'\'}'] },
  },
  {
    group: 'Input and keys', name: 'Hotkey', slug: 'hotkey', demo: 'hotkey',
    what: 'Runs a function on <code>mod+k</code>, <code>shift+?</code>, <code>escape</code>', returns: 'nothing (stops on unmount)',
    lede: 'Runs a function when a key combo is pressed: <code>mod+k</code>, <code>shift+?</code>, <code>escape</code>. It matches the combo exactly, skips fields you are typing in, and stops when the component unmounts.',
    sig: 'bindHotkey(combo: string | string[], handler: (e: KeyboardEvent) => void, options?: HotkeyOptions): () => void',
    params: [
      ['combo', 'string | string[]', '', 'The keys, joined with <code>+</code>. <code>mod</code> is ⌘ on Apple devices and Ctrl elsewhere. Pass a list for several.'],
      ['handler', '(e: KeyboardEvent) => void', '', 'What to run. The latest one always runs, so it can read fresh state.'],
      ['target', 'Element | Window', 'window', 'Where to listen.'],
      ['inInputs', 'boolean', 'false', 'Also fire while typing in an input, a textarea or a contenteditable.'],
      ['preventDefault', 'boolean', 'true', 'Call <code>preventDefault</code> on a match, so the browser\'s own shortcut does not run too.'],
      ['keyup', 'boolean', 'false', 'Fire on keyup instead of keydown.'],
      ['enabled', 'boolean (a ref, getter or accessor)', 'true', 'Pause it without unmounting. Not in Web Components: call the function it returns instead.'],
    ],
    fields: [],
    ssr: 'Does nothing on the server; it starts listening once the component mounts.',
    related: ['MagicKeys', 'FocusTrap'],
    notes: ['<code>formatCombo(\'mod+k\')</code> spells a combo for display: <code>⌘K</code> on a Mac, <code>Ctrl+K</code> elsewhere. Every framework package exports it.'],
    code: {
      react: `import { useState } from 'react'\nimport { useHotkey, formatCombo } from '@uispace/react'\n\nexport function Search() {\n  const [open, setOpen] = useState(false)\n  useHotkey('mod+k', () => setOpen(true))\n  useHotkey('escape', () => setOpen(false), { enabled: open })\n\n  return <button onClick={() => setOpen(true)}>Search <kbd>{formatCombo('mod+k')}</kbd></button>\n}`,
      vue: `<script setup lang="ts">\nimport { ref } from 'vue'\nimport { useHotkey, formatCombo } from '@uispace/vue'\n\nconst open = ref(false)\nuseHotkey('mod+k', () => (open.value = true))\nuseHotkey('escape', () => (open.value = false), { enabled: open })\n</script>\n\n<template>\n  <button @click="open = true">Search <kbd>{{ formatCombo('mod+k') }}</kbd></button>\n</template>`,
      svelte: `<script lang="ts">\n  import { useHotkey, formatCombo } from '@uispace/svelte'\n\n  let open = $state(false)\n  useHotkey('mod+k', () => (open = true))\n  useHotkey('escape', () => (open = false), { enabled: () => open })\n</script>\n\n<button onclick={() => (open = true)}>Search <kbd>{formatCombo('mod+k')}</kbd></button>`,
      solid: `import { createSignal } from 'solid-js'\nimport { useHotkey, formatCombo } from '@uispace/solid'\n\nexport function Search() {\n  const [open, setOpen] = createSignal(false)\n  useHotkey('mod+k', () => setOpen(true))\n  useHotkey('escape', () => setOpen(false), { enabled: open })\n\n  return <button onClick={() => setOpen(true)}>Search <kbd>{formatCombo('mod+k')}</kbd></button>\n}`,
      angular: `import { Component, signal } from '@angular/core'\nimport { injectHotkey, formatCombo } from '@uispace/angular'\n\n@Component({\n  selector: 'app-search',\n  template: \`<button (click)="open.set(true)">Search <kbd>{{ combo }}</kbd></button>\`,\n})\nexport class Search {\n  open = signal(false)\n  combo = formatCombo('mod+k')\n  constructor() {\n    injectHotkey('mod+k', () => this.open.set(true))\n    injectHotkey('escape', () => this.open.set(false), { enabled: this.open })\n  }\n}`,
      web: `import { bindHotkey, formatCombo } from '@uispace/web'\n\nconst dialog = document.querySelector('dialog')!\ndocument.querySelector('kbd')!.textContent = formatCombo('mod+k')\n\n// Returns the function that stops it.\nconst stop = bindHotkey('mod+k', () => dialog.showModal())`,
    },
  },
  {
    group: 'Input and keys', name: 'Pointer', slug: 'pointer', demo: 'pointer',
    what: 'Where the pointer is, in the page and inside an element', returns: '<code>{ x, y, elementX, elementY, inside, pressed, kind }</code>',
    lede: 'Where the mouse, pen or finger is: in the viewport, and inside an element you pass. It also says whether a button is down and which kind of pointer it is.',
    sig: 'createPointer(options?: { target?: Element }): Source<PointerState>',
    params: [['target', 'Element', 'none', 'An element to measure against: <code>elementX</code>, <code>elementY</code> and <code>inside</code> follow it.']],
    fields: [
      ['x, y', 'number', 'Position in the viewport.'],
      ['elementX, elementY', 'number', 'Position inside the target, from its top left corner.'],
      ['inside', 'boolean', 'Whether the pointer is over the target (always true without one, once it has moved).'],
      ['pressed', 'boolean', 'Whether a button or finger is down.'],
      ['kind', "'mouse' | 'touch' | 'pen' | 'unknown'", 'What is pointing; <code>unknown</code> before the first move.'],
    ],
    ssr: 'Everything is 0 and <code>kind</code> is <code>unknown</code> until the pointer first moves.',
    related: ['Parallax', 'ElementSize', 'MagicKeys'],
    use: { v: 'pointer', target: 'pad', args: '{ target: TARGET }', lines: ['{Math.round($.elementX)}, {Math.round($.elementY)}', '{$.inside ? \'Inside\' : \'Outside\'} · {$.kind}'] },
  },
  {
    group: 'Input and keys', name: 'Idle', slug: 'idle', demo: 'idle',
    what: 'Whether the user has stepped away', returns: '<code>{ idle, lastActive }</code>',
    lede: 'Whether the user has stepped away: no pointer, key, scroll or touch for a while, or the tab is hidden. Use it to pause polling, dim a screen or mark someone away.',
    sig: 'createIdle(options?: { timeout?: number; events?: string[] }): Source<IdleState>',
    params: [
      ['timeout', 'number', '60000', 'How long, in ms, without activity before it counts as idle.'],
      ['events', 'string[]', 'pointermove, pointerdown, keydown, wheel, touchstart, scroll', 'The events that count as activity.'],
    ],
    fields: [
      ['idle', 'boolean', 'Whether nothing has happened for <code>timeout</code> ms, or the tab is hidden.'],
      ['lastActive', 'number', 'When the user last did something (ms since the epoch); 0 before anything is known.'],
    ],
    ssr: 'Not idle, with <code>lastActive</code> at 0.',
    related: ['Now', 'Pointer'],
    use: { v: 'activity', args: '{ timeout: 5000 }', lines: ['{$.idle ? \'Away\' : \'Active\'}'] },
  },

  // ---------------------------------------------------------------- Layout and viewport
  {
    group: 'Layout and viewport', name: 'ElementSize', slug: 'element-size', demo: 'size',
    what: 'An element\'s width and height, from a ResizeObserver', returns: '<code>{ width, height }</code>',
    lede: 'An element\'s width and height, kept current with a ResizeObserver. Use it for container-sized layouts, charts that redraw to fit, or anything CSS container queries cannot reach.',
    sig: "createElementSize(target: Element, options?: { box?: 'content-box' | 'border-box'; initial?: ElementSize }): Source<ElementSize>",
    params: [
      ['target', 'Element', '', 'The element to measure: a ref in React, a template ref in Vue, a getter in Svelte and Solid, an ElementRef in Angular (the host element if left out).'],
      ['box', "'content-box' | 'border-box'", "'content-box'", '<code>border-box</code> includes padding and border.'],
      ['initial', '{ width, height }', '{ width: 0, height: 0 }', 'What the server and the first render show, so hydration matches.'],
    ],
    fields: [['width, height', 'number', 'The size in CSS pixels.']],
    ssr: 'Returns <code>initial</code>: 0 × 0 unless you pass a size.',
    related: ['Intersection', 'Breakpoints', 'Scroll'],
    use: { v: 'size', target: 'box', args: 'TARGET', lines: ['{Math.round($.width)} × {Math.round($.height)}', '{$.width < 480 ? \'Compact\' : \'Full\'}'] },
  },
  {
    group: 'Layout and viewport', name: 'Intersection', slug: 'intersection', demo: 'intersection',
    what: 'Whether an element is on screen, and how much', returns: '<code>{ visible, ratio }</code>',
    lede: 'Whether an element is on screen, and how much of it shows, from an IntersectionObserver. With <code>once</code> it stops watching after the first sighting, for reveal-on-scroll.',
    sig: 'createIntersection(target: Element, options?: IntersectionOptions): Source<IntersectionState>',
    params: [
      ['target', 'Element', '', 'The element to watch.'],
      ['root', 'Element', 'the viewport', 'The scrolling box to measure against.'],
      ['rootMargin', 'string', "'0px'", 'Grows or shrinks the root, like CSS margin: <code>\'200px\'</code> counts it as visible a little early.'],
      ['threshold', 'number | number[]', '0', 'How much must show before it counts, 0 to 1. A list reports each step.'],
      ['once', 'boolean', 'false', 'Stop watching once it has been seen.'],
    ],
    fields: [
      ['visible', 'boolean', 'Whether any part is in view (past the threshold).'],
      ['ratio', 'number', 'How much of it shows, 0 to 1.'],
    ],
    ssr: 'Not visible, ratio 0.',
    related: ['Scroll', 'ElementSize'],
    use: { v: 'seen', target: 'card', args: "TARGET, { threshold: [0, 0.5, 1] }", lines: ["{$.visible ? 'On screen' : 'Off screen'} · {Math.round($.ratio * 100)}%"] },
  },
  {
    group: 'Layout and viewport', name: 'Scroll', slug: 'scroll', demo: 'scroll',
    what: 'Position, direction, edges and progress of a scroll', returns: '<code>{ x, y, directionY, arrived, scrolling, progress }</code>',
    lede: 'Where a scroll is: position, which way it last moved, whether it has reached an edge, whether it is still moving, and how far down it is. Of the window, or of any scrolling element.',
    sig: 'createScroll(target?: Element | Window, options?: { offset?: number; idle?: number }): Source<ScrollState>',
    params: [
      ['target', 'Element | Window', 'window', 'What scrolls.'],
      ['offset', 'number', '0', 'How close to an edge, in px, counts as arrived.'],
      ['idle', 'number', '150', 'How long, in ms, it must be still before <code>scrolling</code> turns false.'],
    ],
    fields: [
      ['x, y', 'number', 'The scroll position.'],
      ['directionX, directionY', "'left' | 'right' | 'up' | 'down' | null", 'Which way it last moved on each axis, or null before it has.'],
      ['arrived', '{ top, bottom, left, right }', 'Whether each edge has been reached (within <code>offset</code>).'],
      ['scrolling', 'boolean', 'True while scrolling, until it has been still for <code>idle</code> ms.'],
      ['progress', 'number', 'How far down it is, 0 to 1.'],
    ],
    ssr: 'At the top: position 0, no direction, top and left arrived, progress 0.',
    related: ['Intersection', 'ElementSize'],
    use: { v: 'scroll', target: 'list', args: 'TARGET', lines: ['{Math.round($.progress * 100)}% · {$.directionY ?? \'still\'}', "{$.arrived.bottom ? 'You reached the end' : ''}"] },
  },
  {
    group: 'Layout and viewport', name: 'MediaQuery', slug: 'media-query', demo: 'mediaquery',
    what: 'Whether a media query matches', returns: '<code>boolean</code>',
    lede: 'Whether a media query matches, and kept current as it changes: a width, <code>(hover: hover)</code>, <code>(prefers-color-scheme: dark)</code>, anything <code>matchMedia</code> takes.',
    sig: 'createMediaQuery(query: string, options?: { initial?: boolean }): Source<boolean>',
    params: [
      ['query', 'string', '', 'A media query: <code>\'(min-width: 768px)\'</code>, <code>\'(hover: hover)\'</code>.'],
      ['initial', 'boolean', 'false', 'What the server and the first render show.'],
    ],
    fields: [['(the value)', 'boolean', 'Whether the query matches now.']],
    ssr: 'Returns <code>initial</code> (false). Render what suits most visitors and let the client correct it, or pick the layout with CSS and keep this for behaviour.',
    related: ['Breakpoints', 'ReducedMotion', 'Dark'],
    use: { v: 'canHover', args: "'(hover: hover)'", lines: ["{$ ? 'Hover for a preview' : 'Tap for a preview'}"] },
  },
  {
    group: 'Layout and viewport', name: 'Breakpoints', slug: 'breakpoints', demo: 'breakpoints',
    what: 'Which breakpoints the viewport has reached', returns: '<code>{ current, up }</code>',
    lede: 'Which breakpoints the viewport has reached. Tailwind\'s by default (sm 640, md 768, lg 1024, xl 1280, 2xl 1536), or your own names and widths.',
    sig: 'createBreakpoints<K>(points?: Record<K, number>): Source<BreakpointsState<K>>',
    params: [['points', 'Record<string, number>', 'BREAKPOINTS (Tailwind\'s)', 'Names and minimum widths in px: <code>{ phone: 0, tablet: 768, desk: 1200 }</code>.']],
    fields: [
      ['current', 'string | null', 'The widest breakpoint reached, or null below the smallest.'],
      ['up', 'Record<string, boolean>', 'For each breakpoint, whether the viewport is at least that wide.'],
    ],
    ssr: 'No breakpoint reached: <code>current</code> is null and every <code>up</code> is false, as on the narrowest screen.',
    related: ['MediaQuery', 'ElementSize'],
    use: { v: 'bp', lines: ["Now: {$.current ?? 'xs'}", "{$.up.lg ? 'Sidebar shown' : 'Sidebar in a drawer'}"] },
  },

  // ---------------------------------------------------------------- Motion
  {
    group: 'Motion', name: 'Spring', slug: 'spring', demo: 'spring',
    what: 'A number that springs to each new target', returns: '<code>{ state: { value, target, moving }, set, jump }</code>',
    lede: 'A number that springs to each new target, carrying its speed when the target changes mid-flight. It runs on anime.js with the theme\'s spring maths, and lands at once under reduced motion.',
    sig: 'createSpring(initial?: number, options?: { response?: number; damping?: number }): SpringSource',
    params: [
      ['initial', 'number', '0', 'Where it starts.'],
      ['response', 'number', '0.4', 'The spring\'s period in seconds: smaller is snappier.'],
      ['damping', 'number', '0.85', '1 settles with no bounce; below 1 bounces.'],
    ],
    fields: [
      ['value', 'number', 'The value now, on its way to <code>target</code>.'],
      ['target', 'number', 'Where it\'s heading.'],
      ['moving', 'boolean', 'Whether it\'s still moving.'],
    ],
    methods: [
      ['set(target, velocity?)', 'Promise<void>', 'Springs to a new target, starting at <code>velocity</code> (units per ms) if given. Resolves when it settles.'],
      ['jump(value)', 'void', 'Goes straight to a value, with no animation.'],
    ],
    ssr: 'Sits at <code>initial</code>, not moving.',
    related: ['Inertia', 'Parallax', 'ReducedMotion'],
    use: { v: 'spring', args: '0, { response: 0.5, damping: 0.6 }', methods: ['set', 'jump'], lines: ['{Math.round($.value)}'], buttons: [['Go', 'set(200)'], ['Back', 'set(0)']], style: ['translate', '{$.value}px 0'] },
  },
  {
    group: 'Motion', name: 'ReducedMotion', slug: 'reduced-motion', demo: 'reducedmotion',
    what: 'Whether the user asked for less motion', returns: '<code>boolean</code>',
    lede: 'Whether the user has asked their system for less motion (<code>prefers-reduced-motion: reduce</code>), kept current if they change it. uispace\'s own springs already follow it; use this for your own animations.',
    sig: 'createReducedMotion(): Source<boolean>',
    params: [],
    fields: [['(the value)', 'boolean', 'True when the user asked for less motion.']],
    ssr: 'False. Pair it with a <code>@media (prefers-reduced-motion: reduce)</code> rule in CSS so the first paint is right too.',
    related: ['Spring', 'MediaQuery'],
    use: { v: 'reduced', lines: ["{$ ? 'Fading instead of sliding' : 'Sliding in'}"] },
  },
  {
    group: 'Motion', name: 'Inertia', slug: 'inertia', demo: 'inertia',
    what: 'Drag and throw an element; it glides and springs back inside its bounds', returns: '<code>{ state: { x, y, dragging, gliding }, to }</code>',
    lede: 'Drag an element and throw it: it keeps the speed you let go with, glides to a stop like a scroll view, and stretches and springs back at its bounds. Gestures come from UI SDK; you apply the position.',
    sig: "createInertia(target: Element, options?: InertiaOptions): InertiaSource",
    params: [
      ['target', 'Element', '', 'The element you drag.'],
      ['axis', "'x' | 'y' | 'both'", "'both'", 'Which way it moves.'],
      ['bounds', '{ left?, right?, top?, bottom? }', 'none', 'How far it can go, in px from where it started. Past an edge it stretches and springs back.'],
      ['deceleration', 'number', '0.995', 'How quickly a throw slows each ms: closer to 1 glides further. 0.995 is a scroll view\'s.'],
    ],
    fields: [
      ['x, y', 'number', 'The offset to apply, in px.'],
      ['dragging', 'boolean', 'Whether a finger or mouse is holding it.'],
      ['gliding', 'boolean', 'Whether it\'s gliding after a throw.'],
    ],
    methods: [['to(x, y)', 'Promise<void>', 'Springs it to a place.']],
    ssr: 'At 0, 0, neither dragging nor gliding. Dragging starts once it mounts.',
    related: ['Spring', 'Pointer'],
    use: { v: 'drag', target: 'puck', args: 'TARGET, { bounds: { left: -120, right: 120, top: -60, bottom: 60 } }', methods: ['to'], lines: ['{Math.round($.x)}, {Math.round($.y)}'], buttons: [['Centre', 'to(0, 0)']], style: ['translate', '{$.x}px {$.y}px'] },
  },
  {
    group: 'Motion', name: 'Parallax', slug: 'parallax', demo: 'parallax',
    what: 'The pointer over an element, from -1 to 1, on a spring', returns: '<code>{ x, y, active }</code>',
    lede: 'Where the pointer is across an element, from -1 to 1 on each axis, eased with a spring and back to 0 when it leaves. Multiply it into a translate or a rotate for tilt and depth.',
    sig: 'createParallax(target: Element, options?: { response?: number; damping?: number }): Source<ParallaxState>',
    params: [
      ['target', 'Element', '', 'The element the pointer moves over.'],
      ['response', 'number', '0.4', 'How quickly it follows, in seconds.'],
      ['damping', 'number', '0.85', '1 settles with no bounce; below 1 bounces.'],
    ],
    fields: [
      ['x', 'number', '-1 (left) to 1 (right).'],
      ['y', 'number', '-1 (top) to 1 (bottom).'],
      ['active', 'boolean', 'Whether the pointer is over the target.'],
    ],
    ssr: 'Centred: 0, 0, not active.',
    related: ['Pointer', 'Spring'],
    use: { v: 'tilt', target: 'card', args: 'TARGET', lines: ['{$.x.toFixed(2)}, {$.y.toFixed(2)}'], style: ['transform', 'rotateY({$.x * 10}deg) rotateX({$.y * -10}deg)'] },
  },

  // ---------------------------------------------------------------- Browser and state
  {
    group: 'Browser and state', name: 'Clipboard', slug: 'clipboard', demo: 'clipboard',
    what: 'Copy text, with a <code>copied</code> flag that resets', returns: '<code>{ state: { copied, text, supported }, copy }</code>',
    lede: 'Copies text, and gives you a <code>copied</code> flag for a "Copied" label that turns itself off after a moment.',
    sig: 'createClipboard(options?: { timeout?: number }): ClipboardSource',
    params: [['timeout', 'number', '1500', 'How long, in ms, <code>copied</code> stays true.']],
    fields: [
      ['copied', 'boolean', 'True for <code>timeout</code> ms after a copy.'],
      ['text', 'string', 'What was copied last.'],
      ['supported', 'boolean', 'Whether the Clipboard API is there (false on the server and on plain http).'],
    ],
    methods: [['copy(text)', 'Promise<boolean>', 'Copies text; resolves false if the browser refused.']],
    ssr: 'Not copied, and <code>supported</code> false until the browser checks.',
    related: ['LocalStorage', 'Hotkey'],
    use: { v: 'clip', methods: ['copy'], lines: ["{$.copied ? 'Copied' : 'npm i @uispace/core'}"], buttons: [['Copy', "copy('npm i @uispace/core')"]] },
  },
  {
    group: 'Browser and state', name: 'LocalStorage', slug: 'local-storage', demo: 'storage',
    what: 'A value kept across visits, in step across tabs (<code>SessionStorage</code> too)', returns: '<code>{ state, set, remove }</code>',
    lede: 'A value kept in localStorage across visits, and in step across tabs: change it in one and the others update. <code>useSessionStorage</code> is the same until the tab closes.',
    sig: 'createStoredValue<T>(key: string, defaultValue: T, options?: StoredValueOptions<T>): StoredValueSource<T>',
    params: [
      ['key', 'string', '', 'The storage key.'],
      ['defaultValue', 'T', '', 'What it is before anything is saved, and after <code>remove()</code>.'],
      ['serialize, deserialize', '(value) => string, (raw) => T', 'JSON', 'How it\'s written and read back.'],
      ['storage', "'local' | 'session'", "'local'", 'Web Components only; elsewhere pick <code>useLocalStorage</code> or <code>useSessionStorage</code>.'],
    ],
    fields: [['(the value)', 'T', 'The saved value, or the default.']],
    methods: [
      ['set(next)', 'void', 'Saves a value, or a function of the current one.'],
      ['remove()', 'void', 'Forgets it and goes back to the default.'],
    ],
    ssr: 'Returns <code>defaultValue</code>; the saved one arrives once the browser reads storage.',
    related: ['Dark', 'Clipboard'],
    use: { v: 'likes', args: "'likes', 0", methods: ['set', 'remove'], lines: ['Liked {$} times'], buttons: [['Like', 'set((n) => n + 1)'], ['Reset', 'remove()']] },
  },
  {
    group: 'Browser and state', name: 'Dark', slug: 'dark', demo: 'dark',
    what: 'Light, dark or system, on <code>data-us-scheme</code>', returns: '<code>{ state: { dark, scheme }, set, toggle }</code>',
    lede: 'Light, dark or follow the system: it sets <code>data-us-scheme</code> (every uispace token follows it), remembers the choice and keeps up when the system changes.',
    sig: 'createDark(options?: DarkOptions): DarkSource',
    params: [
      ['target', 'Element', '<html>', 'Where <code>data-us-scheme</code> goes. A smaller element gets its own scheme.'],
      ['storageKey', 'string | false', "'us-scheme'", 'The localStorage key the choice is saved under; <code>false</code> saves nothing.'],
      ['defaultScheme', "'light' | 'dark' | 'system'", "'system'", 'The choice before anything is saved.'],
    ],
    fields: [
      ['dark', 'boolean', 'Whether it shows dark now.'],
      ['scheme', "'light' | 'dark' | 'system'", 'What was chosen.'],
    ],
    methods: [
      ['set(scheme)', 'void', 'Chooses <code>light</code>, <code>dark</code> or <code>system</code>, and remembers it.'],
      ['toggle()', 'void', 'Flips between light and dark (leaving <code>system</code>).'],
    ],
    ssr: 'Light, with the default scheme. Set the attribute from a tiny script in <code>&lt;head&gt;</code> to avoid a flash: see <a href="/dark-mode/">Dark mode</a>.',
    related: ['LocalStorage', 'MediaQuery'],
    use: { v: 'theme', methods: ['set', 'toggle'], lines: ["{$.dark ? 'Dark' : 'Light'} ({$.scheme})"], buttons: [['Toggle', 'toggle()'], ['System', "set('system')"]] },
  },
  {
    group: 'Browser and state', name: 'Now', slug: 'now', demo: 'now',
    what: 'The current time, ticking', returns: '<code>Date</code>',
    lede: 'The current time, ticking once a second (or as often as you ask).',
    sig: 'createNow(options?: { interval?: number; initial?: Date }): Source<Date>',
    params: [
      ['interval', 'number', '1000', 'How often it ticks, in ms.'],
      ['initial', 'Date', 'new Date(0)', 'What the server and the first render show. Pass the server\'s time so hydration matches.'],
    ],
    fields: [['(the value)', 'Date', 'The time at the last tick.']],
    ssr: 'Returns <code>initial</code>.',
    related: ['TimeAgo', 'Idle'],
    use: { v: 'now', lines: ["{$.toLocaleTimeString()}"] },
  },
  {
    group: 'Browser and state', name: 'TimeAgo', slug: 'time-ago', demo: 'timeago',
    what: '"3 minutes ago", kept current', returns: '<code>string</code>',
    lede: 'A date as "3 minutes ago" or "in 2 days", in the visitor\'s language, kept current: it updates often for recent dates and less often for old ones.',
    sig: "createTimeAgo(date: Date | number | string, options?: { locale?: string; style?: 'long' | 'short' | 'narrow'; numeric?: 'always' | 'auto' }): Source<string>",
    params: [
      ['date', 'Date | number | string', '', 'The moment to describe. Vue takes a ref or getter too, and follows it.'],
      ['locale', 'string', "the browser's", 'Any BCP 47 tag: <code>\'fr\'</code>, <code>\'ja\'</code>.'],
      ['style', "'long' | 'short' | 'narrow'", "'long'", '"3 minutes ago", "3 min. ago" or "3m ago".'],
      ['numeric', "'always' | 'auto'", "'auto'", "<code>auto</code> says \"yesterday\"; <code>always</code> says \"1 day ago\"."],
    ],
    fields: [['(the value)', 'string', 'The phrase.']],
    ssr: 'The phrase as of the server\'s clock; it refreshes once the browser takes over.',
    related: ['Now'],
    notes: ['<code>formatTimeAgo(date, now?, options?)</code> gives the same phrase once, without ticking.'],
    use: { v: 'ago', args: 'post.createdAt', lines: ['Posted {$}'] },
  },
  {
    group: 'Browser and state', name: 'FocusTrap', slug: 'focus-trap', demo: 'focustrap',
    what: 'Holds Tab inside an element while active', returns: '<code>{ state: { active }, activate, deactivate }</code>',
    lede: 'Holds Tab and Shift+Tab inside an element while it\'s active, for your own dialogs and panels. Escape lets go, and focus goes back where it was.',
    sig: 'createFocusTrap(target: Element, options?: FocusTrapOptions): FocusTrapSource',
    params: [
      ['target', 'Element', '', 'The element to keep focus in.'],
      ['initialFocus', 'Element | string', 'the first tabbable', 'Where focus goes on activate: an element, or a selector inside the trap.'],
      ['returnFocus', 'boolean', 'true', 'Put focus back where it was on deactivate.'],
      ['escape', 'boolean', 'true', 'Escape deactivates it.'],
      ['onEscape', '() => void', 'none', 'Called when Escape deactivates it, to close your panel too.'],
    ],
    fields: [['active', 'boolean', 'Whether Tab is held inside the element.']],
    methods: [
      ['activate()', 'void', 'Starts holding focus, and moves it in.'],
      ['deactivate()', 'void', 'Lets go.'],
    ],
    ssr: 'Inactive.',
    related: ['Hotkey'],
    notes: ['uispace\'s dialogs, drawers and popovers already trap focus (UI SDK does it). This is for panels you build yourself.'],
    use: { v: 'trap', target: 'panel', args: 'TARGET', methods: ['activate', 'deactivate'], lines: ["{$.active ? 'Tab stays in here' : 'Tab moves freely'}"], buttons: [['Trap', 'activate()'], ['Release', 'deactivate()']] },
  },
]

export const utilBySlug = (slug: string) => UTILS.find((u) => u.slug === slug)
export const utilByName = (name: string) => UTILS.find((u) => u.name === name)!

/** A utility's name in a framework: useX, injectX in Angular, createX in Web Components. */
export const utilName = (f: Fw, n: string) => (f === 'angular' ? `inject${n}` : f === 'web' ? (n === 'Hotkey' ? 'bindHotkey' : n === 'LocalStorage' ? 'createStoredValue' : `create${n}`) : `use${n}`)
