// Angular wrappers for @uiverse/core/utils: `injectX()` in an injection context returns a
// signal that starts at the source's `initialState` and follows it after the first render
// (never on the server); DestroyRef lets go. No behaviour here.
import { DestroyRef, ElementRef, afterNextRender, effect, inject, signal, type Signal } from '@angular/core'
import * as u from '@uiverse/core/utils'

/** An element, an ElementRef, or a function returning either (a `viewChild` signal works). */
export type ElementTarget<E extends Element = Element> = E | ElementRef<E> | null | undefined | (() => E | ElementRef<E> | null | undefined)

const toTarget = <E extends Element>(t: ElementTarget<E> | undefined): u.Target<E> => () => {
  const v = typeof t === 'function' ? t() : t
  return v instanceof ElementRef ? v.nativeElement : v
}
/** The host element of the component or directive calling it. */
const host = <E extends Element>(): u.Target<E> => {
  const ref = inject(ElementRef, { optional: true })
  return () => ref?.nativeElement
}

/** Follows any source: the building block every helper below uses. */
export function injectSource<S>(source: u.Source<S>): Signal<S> {
  const state = signal(source.initialState, { equal: Object.is })
  let stop = () => {}
  afterNextRender(() => {
    stop = source.subscribe((s) => state.set(s))
    state.set(source.get())
  })
  inject(DestroyRef).onDestroy(() => stop())
  return state.asReadonly()
}

// Input and keys
export const injectMagicKeys = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  injectSource(u.createMagicKeys({ target: options.target ? toTarget(options.target) : undefined }))

/** Calls `handler` on a combo (`"mod+k"`, `"shift+?"`, `"escape"`); `enabled` can be a signal. */
export function injectHotkey(combo: string | string[] | (() => string | string[]), handler: (e: KeyboardEvent) => void, options: Omit<u.HotkeyOptions, 'target'> & { target?: ElementTarget<HTMLElement>; enabled?: () => boolean } = {}) {
  const target = options.target ? toTarget(options.target) : undefined
  let stop = () => {}
  let ready = false
  const bind = () => {
    stop()
    stop = () => {}
    if (!ready || options.enabled?.() === false) return
    stop = u.bindHotkey(typeof combo === 'function' ? combo() : combo, handler, { ...options, target })
  }
  afterNextRender(() => { ready = true; bind() })
  effect(() => { typeof combo === 'function' && combo(); options.enabled?.(); bind() })
  inject(DestroyRef).onDestroy(() => stop())
}

export const injectPointer = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  injectSource(u.createPointer({ target: options.target ? toTarget(options.target) : undefined }))
export const injectIdle = (options: { timeout?: number; events?: string[] } = {}) => injectSource(u.createIdle(options))

// Layout and viewport: the target defaults to the host element.
export const injectElementSize = (target?: ElementTarget, options: { box?: 'content-box' | 'border-box' } = {}) =>
  injectSource(u.createElementSize(target ? toTarget(target) : host(), options))
export const injectIntersection = (target?: ElementTarget, options: Omit<u.IntersectionOptions, 'root'> & { root?: ElementTarget } = {}) =>
  injectSource(u.createIntersection(target ? toTarget(target) : host(), { ...options, root: options.root ? toTarget(options.root) : undefined }))
export const injectScroll = (target?: ElementTarget, options: { offset?: number; idle?: number } = {}) =>
  injectSource(u.createScroll(target ? toTarget(target) : undefined, options))
export const injectMediaQuery = (query: string, options: { initial?: boolean } = {}) => injectSource(u.createMediaQuery(query, options))
export const injectBreakpoints = <K extends string = keyof typeof u.BREAKPOINTS>(points?: Record<K, number>) => injectSource(u.createBreakpoints<K>(points))

// Motion
export const injectReducedMotion = () => injectSource(u.createReducedMotion())
/** A springing number: `s = injectSpring(0); s.set(100); s.state().value`. */
export function injectSpring(initial = 0, options: u.SpringOptions = {}) {
  const src = u.createSpring(initial, options)
  return { state: injectSource(src), set: src.set, jump: src.jump }
}
export function injectInertia(target?: ElementTarget<HTMLElement>, options: u.InertiaOptions = {}) {
  const src = u.createInertia(target ? toTarget(target) : host<HTMLElement>(), options)
  return { state: injectSource(src), to: src.to }
}
export const injectParallax = (target?: ElementTarget<HTMLElement>, options: u.SpringOptions = {}) =>
  injectSource(u.createParallax(target ? toTarget(target) : host<HTMLElement>(), options))

// Browser and state
export function injectClipboard(options: { timeout?: number } = {}) {
  const src = u.createClipboard(options)
  return { state: injectSource(src), copy: src.copy }
}
export function injectLocalStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = u.createStoredValue(key, defaultValue, options)
  return { state: injectSource(src), set: src.set, remove: src.remove }
}
export function injectSessionStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = u.createStoredValue(key, defaultValue, { ...options, storage: 'session' })
  return { state: injectSource(src), set: src.set, remove: src.remove }
}
export function injectDark(options: Omit<u.DarkOptions, 'target'> & { target?: ElementTarget } = {}) {
  const src = u.createDark({ ...options, target: options.target ? toTarget(options.target) : undefined })
  return { state: injectSource(src), set: src.set, toggle: src.toggle }
}
export const injectNow = (options: { interval?: number; initial?: Date } = {}) => injectSource(u.createNow(options))
export const injectTimeAgo = (date: Date | number | string, options: Parameters<typeof u.createTimeAgo>[1] = {}) => injectSource(u.createTimeAgo(date, options))
export function injectFocusTrap(target?: ElementTarget<HTMLElement>, options: Omit<u.FocusTrapOptions, 'initialFocus'> & { initialFocus?: string | ElementTarget<HTMLElement> } = {}) {
  const src = u.createFocusTrap(target ? toTarget(target) : host<HTMLElement>(), { ...options, initialFocus: typeof options.initialFocus === 'string' ? options.initialFocus : options.initialFocus ? toTarget(options.initialFocus) : undefined })
  return { state: injectSource(src), activate: src.activate, deactivate: src.deactivate }
}

export { formatCombo, formatTimeAgo, BREAKPOINTS } from '@uiverse/core/utils'
