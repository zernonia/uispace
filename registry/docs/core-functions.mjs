// The Core functions page: what is left in @uispace/core once the components and the utilities are
// taken away. These are the pieces uispace's own controllers are made of. Same rules as
// functions.mjs (a line ending in `// → value` is checked); an entry with `dom: true` needs a
// browser, so its example is type-checked instead.
export default [
  { id: 'controllers', title: 'Make a controller', icon: 'command', text: 'A controller is a component’s behaviour with no framework in it: it takes props, keeps state, and tells whoever is drawing.', items: [
    { name: 'define', from: 'define', sig: '(props, { props, defaults, local, view, actions, reveal, mount }) => controller', text: 'Builds a controller from its parts. `view` turns the props and the local state into what the markup draws, `actions` change that state, and every prop listed gets a `set…` for the adapters. `emit` calls the matching `on…` prop.', code: `import { define } from '@uispace/core/define'

const createCounter = (props: { step?: number; onChange?: (e: { value: number }) => void }) =>
  define(props, {
    props: ['step'],
    defaults: { step: 1 },
    local: { value: 0 },
    view: (p, l) => ({ value: l.value, label: \`Add \${p.step}\` }),
    actions: (ctx) => ({
      add() {
        ctx.update({ value: ctx.local().value + ctx.props().step! })
        ctx.emit('change', { value: ctx.local().value })
      },
    }),
  })

const counter = createCounter({ step: 5 })
counter.add()
counter.getState().value // → 5
counter.setStep(10)
counter.getState().label // → 'Add 10'` },
    { name: 'store', from: 'store', sig: '(initial: S) => { getState, subscribe, set }', text: 'The smallest piece: a snapshot and its listeners. `set` merges what you pass and makes a new object, so React’s `useSyncExternalStore` and friends can compare by identity. `subscribe` gives back the function that stops it.', code: `import { store } from '@uispace/core/store'

const cart = store({ items: 0, open: false })
const stop = cart.subscribe(() => {})
cart.set({ items: 2 })
cart.getState() // → { items: 2, open: false }
stop()` },
    { name: 'createView', from: 'view', sig: '(props, parts?: string[]) => controller', text: 'For a component that only shows things: its props are its state, each with a setter. Parts you name are marked when they are empty, so your CSS can hide them.', code: `import { createView } from '@uispace/core/view'

const badge = createView({ label: 'New', tone: 'info' }, ['badge-icon'])
badge.setTone('success')
badge.getState().tone // → 'success'` },
    { name: 'createSource', from: 'utils', sig: '(initialState, start) => { get, set, subscribe, initialState }', text: 'What every [utility](/utilities/) is: something in the browser to watch. `start` runs for the first listener and returns what to undo after the last, so nothing listens while nobody asks. On a server it stays at its first state.', code: `import { createSource } from '@uispace/core/utils'

const online = createSource(true, ({ set }) => {
  const read = () => set(navigator.onLine)
  addEventListener('online', read)
  addEventListener('offline', read)
  return () => { removeEventListener('online', read); removeEventListener('offline', read) }
})
online.get() // → true` },
  ] },
  { id: 'motion', title: 'Motion', icon: 'play', text: 'Everything that moves runs through anime.js, by way of these. They read `--us-motion-scale` and `--us-motion-bounce` from the element, and land at once for people who asked for less motion.', items: [
    { name: 'timing', from: 'motion', dom: true, sig: '(transition?: Transition, el?: Element) => { delay, duration, ease }', text: 'A tween or a spring as anime.js options. Pass the element that moves, so the page’s motion settings count.', code: `import { animate } from 'animejs'
import { timing } from '@uispace/core/motion'

const card = document.querySelector<HTMLElement>('.card')!
animate(card, { y: [24, 0], opacity: [0, 1], ...timing({ type: 'spring', stiffness: 260, damping: 22 }, card) })` },
    { name: 'tune', from: 'motion', sig: '(el?: Element) => { scale, bounce? }', text: 'Those two settings as numbers, for motion you drive yourself. On a server the scale is 1.', code: `import { tune } from '@uispace/core/motion'

tune().scale // → 1` },
    { name: 'spring', from: 'physics', dom: true, sig: '(from, to, velocity, onUpdate, { response?, damping?, el? }) => { stop, done }', text: 'A spring between two numbers that starts at the speed the finger left with, in units a millisecond. `done` settles when it lands.', code: `import { spring } from '@uispace/core/physics'

const drawer = document.querySelector<HTMLElement>('.drawer')!
const run = spring(180, 0, -1.2, (x) => { drawer.style.translate = \`\${x}px 0\` }, { damping: 0.8, el: drawer })
await run.done` },
    { name: 'clamp', from: 'physics', sig: '(value: number, low: number, high: number) => number', text: 'Keeps a number between two others.', code: `import { clamp } from '@uispace/core/physics'

clamp(140, 0, 100) // → 100` },
    { name: 'createMotion', from: 'motion', dom: true, sig: '(el: HTMLElement, props: MotionProps) => { update, exit, exitDuration, destroy }', text: 'What the `Motion` component in every framework is made of: enter, change, hover, press and leave on one element. `exit` settles when it is safe to remove it.', code: `import { createMotion } from '@uispace/core/motion'

const el = document.querySelector<HTMLElement>('.note')!
const note = createMotion(el, { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, whileHover: { scale: 1.02 } })
await note.exit()
el.remove()` },
    { name: 'controllers', from: 'motion', dom: true, sig: 'WeakMap<Element, MotionController>', text: 'The motion controller of an element, if it has one. Helpers that remove elements use it to play the leaving first.', code: `import { controllers } from '@uispace/core/motion'

const el = document.querySelector('.note')!
await controllers.get(el)?.exit()
el.remove()` },
    { name: 'createLayoutGroup', from: 'layout', dom: true, sig: '(root: HTMLElement, flush: () => unknown, transition?) => { run, destroy }', text: 'Moves elements from where they were to where a change puts them. Give the ones that stay the same thing a `data-layout-id`. `flush` waits for your framework to update the page: `nextTick` in Vue, `tick` in Svelte.', code: `import { createLayoutGroup } from '@uispace/core/layout'

const grid = document.querySelector<HTMLElement>('.grid')!
const group = createLayoutGroup(grid, () => {})
await group.run(() => grid.classList.toggle('list'))` },
  ] },
  { id: 'gestures', title: 'Gestures', icon: 'hand', text: 'Behaviour you bind to elements you already have. Each gives back the function, or the object, that takes it off again.', items: [
    { name: 'bindSheet', from: 'gestures', dom: true, sig: '(sheet: HTMLElement, { snaps, initial?, backdrop?, behind?, onSnap? }) => { snapTo, destroy }', text: 'A bottom sheet with stops, as shares of its height. It follows a flick to the nearest stop, stretches past the ends, and moves focus in and out.', code: `import { bindSheet } from '@uispace/core/gestures'

const el = document.querySelector<HTMLElement>('.sheet')!
const sheet = bindSheet(el, { snaps: [0, 0.5, 1], onSnap: (i) => console.log('now at stop', i) })
sheet.snapTo(1)` },
    { name: 'bindSwipeDeck', from: 'gestures', dom: true, sig: '(root: HTMLElement, { onSwipe }) => { fling, destroy }', text: 'A stack of cards to throw. Give each card `data-card` and a `data-id`, top one first, and take it out of the page in `onSwipe`.', code: `import { bindSwipeDeck } from '@uispace/core/gestures'

const root = document.querySelector<HTMLElement>('.deck')!
const deck = bindSwipeDeck(root, { onSwipe: (id, dir) => console.log(id, dir) })
deck.destroy()` },
    { name: 'bindDragDismiss', from: 'gestures', dom: true, sig: '(el: HTMLElement, { backdrop?, onDismiss }) => cleanup', text: 'Drag something open to close it: it shrinks as it goes, a flick lets go, and anything less springs back.', code: `import { bindDragDismiss } from '@uispace/core/gestures'

const photo = document.querySelector<HTMLElement>('.photo')!
bindDragDismiss(photo, { onDismiss: () => photo.remove() })` },
  ] },
  { id: 'keys', title: 'Keys and focus', icon: 'keyboard', text: 'What the hotkey and focus utilities are built on. For the finished ones, see [Utilities](/utilities/).', items: [
    { name: 'keyName', from: 'utils', sig: '(key: string) => string', text: 'A key’s name as uispace spells it: short and lower case.', code: `import { keyName } from '@uispace/core/utils'

keyName('ArrowUp') // → 'up'
keyName('Control') // → 'ctrl'` },
    { name: 'parseCombo', from: 'utils', sig: '(combo: string) => string[]', text: 'Splits a shortcut into its keys. `mod` becomes ⌘ on Apple devices and Ctrl elsewhere.', code: `import { parseCombo } from '@uispace/core/utils'

parseCombo('Shift + Alt + K') // → ['shift', 'alt', 'k']` },
    { name: 'matchesCombo', from: 'utils', dom: true, sig: '(event: KeyboardEvent, combo: string) => boolean', text: 'Whether a key press is exactly that shortcut, with nothing extra held.', code: `import { matchesCombo } from '@uispace/core/utils'

document.addEventListener('keydown', (e) => {
  if (matchesCombo(e, 'mod+s')) e.preventDefault()
})` },
    { name: 'tabbables', from: 'utils', dom: true, sig: '(root: ParentNode) => HTMLElement[]', text: 'What Tab stops on inside an element, in order: visible, enabled and not inert.', code: `import { tabbables } from '@uispace/core/utils'

const dialog = document.querySelector<HTMLElement>('dialog')!
tabbables(dialog)[0]?.focus()` },
    { name: 'resolve', from: 'utils', sig: '(target: Element | (() => Element | null) | null) => Element | null | undefined', text: 'Takes an element or a function that finds it, so a helper of yours can accept either, like the utilities do.', code: `import { resolve } from '@uispace/core/utils'

resolve(() => null) // → null` },
  ] },
  { id: 'charts', title: 'Charts', icon: 'chart', text: 'The scales, paths and pointer handling every chart here shares, for a chart of your own that moves and speaks like the rest.', items: [
    { name: 'scale', from: 'chart-kit', sig: '(values: number[], ticks?: number) => { lo, hi, span, ticks, y }', text: 'An axis that starts at zero and ends on a round number. `y` turns a value into a percentage from the top.', code: `import { scale } from '@uispace/core/chart-kit'

const s = scale([12, 48, 87])
s.hi // → 100
s.ticks // → [100, 75, 50, 25, 0]
s.y(25) // → 75` },
    { name: 'niceRange', from: 'chart-scale', sig: '(low: number, high: number, steps?: number) => { lo, hi, ticks, y }', text: 'The same for data that doesn’t start at zero, such as temperatures.', code: `import { niceRange } from '@uispace/core/chart-scale'

niceRange(18, 31).ticks // → [35, 30, 25, 20, 15]` },
    { name: 'niceMax, ticks', from: 'chart-scale', sig: '(max: number) => number, (top: number, n?: number) => number[]', text: 'The two halves of a scale on their own: the round number above your largest value, and even steps down from it.', code: `import { niceMax, ticks } from '@uispace/core/chart-scale'

niceMax(87) // → 100
ticks(100, 2) // → [100, 50, 0]` },
    { name: 'formatter', from: 'chart-scale', sig: '(format?: Intl.NumberFormatOptions) => (value: number) => string', text: 'Numbers in the reader’s own language, one decimal at most unless you say otherwise.', code: `import { formatter } from '@uispace/core/chart-scale'

const money = formatter({ style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
typeof money(48210) // → 'string'` },
    { name: 'smoothPath', from: 'chart-kit', sig: '(points: { x, y }[], smooth?: boolean) => string', text: 'An SVG path through points, curved or straight.', code: `import { smoothPath } from '@uispace/core/chart-kit'

smoothPath([{ x: 0, y: 10 }, { x: 50, y: 0 }], false) // → 'M0.00,10.00 L50.00,0.00'` },
    { name: 'seriesColor', from: 'chart-kit', sig: '(index: number, own?: string) => string', text: 'The theme’s colour for the nth series, or yours if you give one. It starts again after six.', code: `import { seriesColor } from '@uispace/core/chart-kit'

seriesColor(1) // → 'var(--us-chart-2)'` },
    { name: 'legendOf, toggleSeries', from: 'chart-kit', sig: '(series, hidden: Set<string>) => LegendItem[], (series, hidden, id) => void', text: 'A legend that hides and shows series. The last one showing can’t be hidden.', code: `import { legendOf, toggleSeries } from '@uispace/core/chart-kit'

const series = [{ id: 'web', label: 'Web' }, { id: 'app', label: 'App' }]
const hidden = new Set<string>()
toggleSeries(series, hidden, 'web')
toggleSeries(series, hidden, 'app')
legendOf(series, hidden).map((l) => l.on) // → [false, true]` },
    { name: 'tweener', from: 'chart-kit', dom: true, sig: '(frame: (values: number[]) => void, duration?: number) => { to, stop, values }', text: 'Moves a list of numbers to new ones and hands you each step, so new data grows into place.', code: `import { tweener } from '@uispace/core/chart-kit'

const bars = [...document.querySelectorAll<HTMLElement>('.bar')]
const tween = tweener((values) => values.forEach((v, i) => { bars[i].style.height = \`\${v}%\` }))
tween.to([40, 75, 60])` },
    { name: 'navigate', from: 'chart-kit', dom: true, sig: '(plot: HTMLElement, { count, active, set, pick?, vertical? }) => cleanup', text: 'Pointer and arrow keys over a plot: it tells you which point is the current one, -1 for none. It calls `speakTips` for you.', code: `import { navigate } from '@uispace/core/chart-kit'

const plot = document.querySelector<HTMLElement>('.plot')!
let active = -1
const stop = navigate(plot, { count: () => 12, active: () => active, set: (i) => { active = i } })` },
    { name: 'speakTips', from: 'chart-kit', dom: true, sig: '(plot: HTMLElement) => cleanup', text: 'Reads the tooltip to a screen reader after each arrow key.', code: `import { speakTips } from '@uispace/core/chart-kit'

const stop = speakTips(document.querySelector<HTMLElement>('.plot'))` },
    { name: 'whenVisible', from: 'chart-kit', dom: true, sig: '(el: Element | undefined, run: () => void) => cleanup', text: 'Runs once, when the element first scrolls into view.', code: `import { whenVisible } from '@uispace/core/chart-kit'

const chart = document.querySelector('.chart')!
whenVisible(chart, () => chart.classList.add('drawn'))` },
    { name: 'reducedMotion, chartId', from: 'chart-kit', sig: '() => boolean, (prefix?: string) => string', text: 'Whether this person asked for less motion, and an id no other chart on the page has, for an SVG `<defs>`.', code: `import { chartId, reducedMotion } from '@uispace/core/chart-kit'

reducedMotion() // → false
chartId('sales') === chartId('sales') // → false` },
  ] },
  { id: 'page', title: 'On the page', icon: 'eye', text: 'Small questions a component asks about where it is.', items: [
    { name: 'onVisible', from: 'blocks/reveal', dom: true, sig: '(el: HTMLElement | undefined, run: () => void, threshold?: number) => cleanup', text: 'Runs once, when a share of the element is on screen (a fifth unless you say otherwise). The blocks start their entrances with it.', code: `import { onVisible } from '@uispace/core/blocks/reveal'

const section = document.querySelector<HTMLElement>('.stats')!
const stop = onVisible(section, () => { section.dataset.visible = '' }, 0.4)` },
    { name: 'scrollerOf', from: 'scroll-stack', dom: true, sig: '(el: HTMLElement | null | undefined) => HTMLElement | Window', text: 'What scrolls when this element moves: the nearest box around it that scrolls, or the window.', code: `import { scrollerOf } from '@uispace/core/scroll-stack'

const card = document.querySelector<HTMLElement>('.card')
scrollerOf(card).addEventListener('scroll', () => console.log(card?.getBoundingClientRect().top), { passive: true })` },
  ] },
  { id: 'agents', title: 'Agents', icon: 'bot', text: 'The bridge itself, `createAgent` and `registerTools`, has [a page of its own](/agents/).', items: [
    { name: 'agentTools', from: 'agent', sig: '{ name, description, inputSchema }[]', text: 'The bridge’s three tools as JSON Schema, the shape model APIs take. Send them with your request, then pass each tool call to the method of the same name on your agent.', code: `import { agentTools } from '@uispace/core/agent'

agentTools.map((tool) => tool.name).sort() // → ['act', 'query', 'snapshot']` },
  ] },
  { id: 'web', title: 'Web Components', icon: 'puzzle', text: 'How the generated Web Components update their markup: they keep each element and change what differs, so an animation in progress isn’t cut off. Use them in an element of your own, or when you edit one of ours.', items: [
    { name: 'attr, text', from: '@uispace/web/render', dom: true, sig: '(el: Element, name: string, value: unknown) => void, (value: unknown) => string', text: '`attr` sets an attribute, or takes it off for `null`, `undefined` and `false`. `text` turns a value into text, with nothing for a missing one.', code: `import { attr, text } from '@uispace/web/render'

const button = document.querySelector('button')!
attr(button, 'disabled', false)
button.textContent = text(undefined)` },
    { name: 'keyed', from: '@uispace/web/render', dom: true, sig: '(anchor: Comment, key: (item) => unknown, create: (item) => { node, update }) => (items) => void', text: 'A list in front of a comment. Call what it gives back with the new items: it reuses, moves, adds and removes elements by key.', code: `import { keyed } from '@uispace/web/render'

const list = document.querySelector('ul')!
const end = list.appendChild(document.createComment(''))
const show = keyed<{ id: number; name: string }>(end, (item) => item.id, (item) => {
  const node = document.createElement('li')
  const update = (next: typeof item) => { node.textContent = next.name }
  update(item)
  return { node, update }
})
show([{ id: 1, name: 'Oslo' }, { id: 2, name: 'Lima' }])
show([{ id: 2, name: 'Lima' }, { id: 1, name: 'Oslo' }]) // the same two elements, swapped` },
    { name: 'toggle', from: '@uispace/web/render', dom: true, sig: '(anchor: Comment, then: () => { nodes, update }, otherwise?) => (on: boolean) => void', text: 'One branch or the other in front of a comment. A branch is built when it is needed and updated while it stays.', code: `import { toggle } from '@uispace/web/render'

const box = document.querySelector('.notice')!
const show = toggle(box.appendChild(document.createComment('')), () => ({ nodes: [new Text('Saved')], update() {} }))
show(true)
show(false)` },
    { name: 'slotted', from: '@uispace/web/render', dom: true, sig: '(nodes: Node[], name: string) => Node[]', text: 'The children that belong to a slot: those with that `slot` name, or for `default` those without one.', code: `import { slotted } from '@uispace/web/render'

const card = document.querySelector('ui-card')!
const footer = slotted([...card.childNodes], 'footer')` },
  ] },
]
