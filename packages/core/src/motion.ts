// Framework-free motion core. Every adapter (Vue, Svelte, Solid) only creates,
// updates and destroys this controller. All behaviour lives here; anime.js is the driver.
import { animate, set, spring } from 'animejs'

export type Values = Record<string, number | string>

export interface Transition {
  type?: 'tween' | 'spring'
  duration?: number
  delay?: number
  ease?: string
  stiffness?: number
  damping?: number
  mass?: number
}

export interface MotionProps {
  initial?: Values | string | false
  animate?: Values | string
  exit?: Values | string
  variants?: Record<string, Values>
  transition?: Transition
  whileHover?: Values
  whilePress?: Values
  /** Siblings slide out of the way when this element enters, and close the gap when it exits. */
  layoutSiblings?: boolean
}

// --- Sibling reflow (list FLIP). Lives in the core so no adapter needs to know about it. ---

// Wrappers with display:contents (e.g. <ui-motion>) have no box: measure their child instead.
const isContents = (n: Element) => getComputedStyle(n).display === 'contents'
const box = (n: Element) => (isContents(n) ? (n.firstElementChild as HTMLElement | null) : (n as HTMLElement))
const listItem = (el: HTMLElement) => {
  let item: Element = el
  while (item.parentElement && isContents(item.parentElement)) item = item.parentElement
  return item
}
const siblingBoxes = (item: Element) =>
  [...(item.parentElement?.children ?? [])]
    .filter((s) => s !== item)
    .map(box)
    .filter((b): b is HTMLElement => !!b && getComputedStyle(b).position !== 'absolute')

// Skip enter reflow for items rendered with the list's first paint.
const settled = new WeakMap<Element, boolean>()
function markList(list: Element) {
  if (settled.has(list)) return
  settled.set(list, false)
  requestAnimationFrame(() => requestAnimationFrame(() => settled.set(list, true)))
}

function reflowOnEnter(el: HTMLElement, t: Transition | undefined) {
  const item = listItem(el)
  const list = item.parentElement
  if (!list || !settled.get(list)) return
  const gap = parseFloat(getComputedStyle(list).rowGap) || 0
  const shift = el.offsetHeight + gap
  const after = siblingBoxes(item).filter((b) => item.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
  for (const b of after) animate(b, { y: { from: -shift, to: 0 }, ...timing(t, b) })
}

// Take the exiting element out of flow, then slide siblings from where they were.
function reflowOnExit(el: HTMLElement, t: Transition | undefined) {
  const item = listItem(el)
  const list = item.parentElement as HTMLElement | null
  if (!list) return
  const sibs = siblingBoxes(item)
  const before = new Map(sibs.map((b) => [b, b.getBoundingClientRect().top]))
  if (getComputedStyle(list).position === 'static') list.style.position = 'relative'
  const r = el.getBoundingClientRect()
  const lr = list.getBoundingClientRect()
  Object.assign(el.style, {
    position: 'absolute', margin: '0', pointerEvents: 'none',
    top: `${r.top - lr.top - list.clientTop + list.scrollTop}px`,
    left: `${r.left - lr.left - list.clientLeft}px`,
    width: `${r.width}px`,
  })
  for (const b of sibs) {
    const dy = before.get(b)! - b.getBoundingClientRect().top
    if (Math.abs(dy) > 0.5) animate(b, { y: { from: dy, to: 0 }, ...timing(t, b) })
  }
}

export interface MotionController {
  update(next: MotionProps): void
  exit(): Promise<void>
  exitDuration(): number
  destroy(): void
}

// Resting values used when a gesture animates a property that `animate` never set.
const REST: Values = { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 }

const resolve = (v: MotionProps['animate'] | false | undefined, variants?: Record<string, Values>): Values =>
  !v ? {} : typeof v === 'string' ? (variants?.[v] ?? {}) : v

// Read at call time: under reduced motion every Motion animation and shared spring lands at once.
const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The page's own say over motion run from JavaScript, read where an animation starts (so it
 * follows CSS: set on :root, on a component, or anywhere above it):
 * `--us-motion-scale` makes every spring and tween take that many times as long (1 as designed,
 * 0 at once), `--us-motion-bounce` (0 to 1) replaces each spring's own bounce.
 */
export function tune(el?: Element | null): { scale: number; bounce?: number } {
  const at = el ?? (typeof document !== 'undefined' ? document.documentElement : null)
  if (!at || typeof getComputedStyle === 'undefined') return { scale: 1 }
  const style = getComputedStyle(at)
  const scale = parseFloat(style.getPropertyValue('--us-motion-scale'))
  const bounce = parseFloat(style.getPropertyValue('--us-motion-bounce'))
  return {
    scale: Number.isFinite(scale) && scale >= 0 ? scale : 1,
    bounce: Number.isFinite(bounce) ? Math.min(0.95, Math.max(0, bounce)) : undefined,
  }
}

/** anime.js options for a transition, tuned by the CSS variables in scope at `el` (see `tune`). */
export function timing(t: Transition = {}, el?: Element | null) {
  const { scale, bounce } = tune(el)
  if (reducedMotion() || scale === 0) return { delay: 0, duration: 0, ease: 'linear' }
  const delay = (t.delay ?? 0) * scale
  if (t.type === 'spring') {
    const mass = t.mass ?? 1
    // Taking `scale` times as long: stiffness over scale², damping over scale (the bounce stays).
    const stiffness = (t.stiffness ?? 180) / (scale * scale)
    const ratio = bounce !== undefined ? 1 - bounce : (t.damping ?? 18) / (2 * Math.sqrt((t.stiffness ?? 180) * mass))
    const ease = spring({ stiffness, damping: 2 * ratio * Math.sqrt(stiffness * mass), mass })
    return { delay, ease, duration: ease.settlingDuration }
  }
  return { delay, duration: (t.duration ?? 380) * scale, ease: t.ease ?? 'outExpo' }
}

// Lets presence helpers (Vue TransitionGroup, Svelte out:, Solid TransitionGroup) find the controller for a node.
export const controllers = new WeakMap<Element, MotionController>()

export function createMotion(el: HTMLElement, initialProps: MotionProps): MotionController {
  let props = initialProps
  let hover = false
  let press = false
  let exiting: Promise<void> | null = null // once set, nothing may animate this element back in
  let key = JSON.stringify(props.animate)

  const target = (): Values => {
    const out: Values = { ...resolve(props.animate, props.variants) }
    for (const k of Object.keys({ ...props.whileHover, ...props.whilePress })) if (!(k in out)) out[k] = REST[k] ?? 0
    if (hover && props.whileHover) Object.assign(out, props.whileHover)
    if (press && props.whilePress) Object.assign(out, props.whilePress)
    return out
  }

  const run = () => {
    if (exiting) return
    const v = target()
    if (Object.keys(v).length) animate(el, { ...v, ...timing(props.transition, el) })
  }

  const onEnter = () => { hover = true; run() }
  const onLeave = () => { hover = false; press = false; run() }
  const onUp = () => { press = false; run() }
  const onDown = () => { press = true; run(); window.addEventListener('pointerup', onUp, { once: true }) }

  el.addEventListener('pointerenter', onEnter)
  el.addEventListener('pointerleave', onLeave)
  el.addEventListener('pointerdown', onDown)

  if (props.initial === false) set(el, target())
  else {
    set(el, resolve(props.initial, props.variants))
    run()
  }
  if (props.layoutSiblings) {
    const list = listItem(el).parentElement
    if (list) { markList(list); reflowOnEnter(el, props.transition) }
  }

  const controller: MotionController = {
    update(next) {
      props = next
      const k = JSON.stringify(next.animate)
      if (k !== key) { key = k; run() }
    },
    exitDuration() {
      const t = timing(props.transition, el)
      return t.delay + t.duration
    },
    exit() {
      if (exiting) return exiting
      unlisten() // gestures must not fight the exit animation
      const v = resolve(props.exit, props.variants)
      if (!Object.keys(v).length) return (exiting = Promise.resolve())
      if (props.layoutSiblings) reflowOnExit(el, props.transition)
      const t = timing(props.transition, el)
      exiting = new Promise<void>((done) => {
        animate(el, { ...v, ...t, onComplete: () => done() })
        // Safety net: frameworks wait on this promise, so it must settle even if the tween is cancelled.
        setTimeout(done, t.delay + t.duration + 100)
      })
      return exiting
    },
    destroy() {
      // Listeners only: a running exit animation must survive unmount.
      unlisten()
    },
  }
  function unlisten() {
    el.removeEventListener('pointerenter', onEnter)
    el.removeEventListener('pointerleave', onLeave)
    el.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointerup', onUp)
  }
  controllers.set(el, controller)
  return controller
}
