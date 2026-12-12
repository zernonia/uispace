// Solid 2 wrappers for @uiverse/core/utils: an accessor that starts at the source's
// `initialState` and follows it once the owner settles. No behaviour here.
import { createSignal, onSettled, createEffect, type Accessor } from 'solid-js'
import * as u from '@uiverse/core/utils'

/** An element, or an accessor for one (a signal set by `ref`). */
export type ElementTarget<E extends Element = Element> = E | null | undefined | (() => E | null | undefined)

/** Follows any source: the building block every helper below uses. */
export function useSource<S>(source: u.Source<S>): Accessor<S> {
  const [state, setState] = createSignal<S>(source.initialState as Exclude<S, Function>, { equals: false })
  onSettled(() => {
    setState(() => source.get())
    return source.subscribe((s) => setState(() => s))
  })
  return state
}

// Input and keys
export const useMagicKeys = (options: { target?: ElementTarget<HTMLElement> } = {}) => useSource(u.createMagicKeys({ target: options.target }))

/** Calls `handler` on a combo (`"mod+k"`, `"shift+?"`, `"escape"`); pass `enabled` as an accessor to pause it. */
export function useHotkey(combo: string | string[] | Accessor<string | string[]>, handler: (e: KeyboardEvent) => void, options: Omit<u.HotkeyOptions, 'target'> & { target?: ElementTarget<HTMLElement>; enabled?: Accessor<boolean> } = {}) {
  let stop = () => {}
  createEffect(
    () => [typeof combo === 'function' ? combo() : combo, options.enabled?.() ?? true] as const,
    ([c, on]) => {
      stop()
      stop = on ? u.bindHotkey(c, handler, options) : () => {}
      return () => stop()
    },
  )
}

export const usePointer = (options: { target?: ElementTarget<HTMLElement> } = {}) => useSource(u.createPointer(options))
export const useIdle = (options: { timeout?: number; events?: string[] } = {}) => useSource(u.createIdle(options))

// Layout and viewport
export const useElementSize = (target: ElementTarget, options: { box?: 'content-box' | 'border-box' } = {}) => useSource(u.createElementSize(target, options))
export const useIntersection = (target: ElementTarget, options: u.IntersectionOptions = {}) => useSource(u.createIntersection(target, options))
export const useScroll = (target?: ElementTarget, options: { offset?: number; idle?: number } = {}) => useSource(u.createScroll(target, options))
export const useMediaQuery = (query: string, options: { initial?: boolean } = {}) => useSource(u.createMediaQuery(query, options))
export const useBreakpoints = <K extends string = keyof typeof u.BREAKPOINTS>(points?: Record<K, number>) => useSource(u.createBreakpoints<K>(points))

// Motion
export const useReducedMotion = () => useSource(u.createReducedMotion())
/** A springing number: `const s = useSpring(0); s.set(100); s.state().value`. */
export function useSpring(initial = 0, options: u.SpringOptions = {}) {
  const src = u.createSpring(initial, options)
  return { state: useSource(src), set: src.set, jump: src.jump }
}
export function useInertia(target: ElementTarget<HTMLElement>, options: u.InertiaOptions = {}) {
  const src = u.createInertia(target, options)
  return { state: useSource(src), to: src.to }
}
export const useParallax = (target: ElementTarget<HTMLElement>, options: u.SpringOptions = {}) => useSource(u.createParallax(target, options))

// Browser and state
export function useClipboard(options: { timeout?: number } = {}) {
  const src = u.createClipboard(options)
  return { state: useSource(src), copy: src.copy }
}
export function useLocalStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = u.createStoredValue(key, defaultValue, options)
  return { state: useSource(src), set: src.set, remove: src.remove }
}
export function useSessionStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = u.createStoredValue(key, defaultValue, { ...options, storage: 'session' })
  return { state: useSource(src), set: src.set, remove: src.remove }
}
export function useDark(options: u.DarkOptions = {}) {
  const src = u.createDark(options)
  return { state: useSource(src), set: src.set, toggle: src.toggle }
}
export const useNow = (options: { interval?: number; initial?: Date } = {}) => useSource(u.createNow(options))
export const useTimeAgo = (date: Date | number | string, options: Parameters<typeof u.createTimeAgo>[1] = {}) => useSource(u.createTimeAgo(date, options))
export function useFocusTrap(target: ElementTarget<HTMLElement>, options: u.FocusTrapOptions = {}) {
  const src = u.createFocusTrap(target, options)
  return { state: useSource(src), activate: src.activate, deactivate: src.deactivate }
}

export { formatCombo, formatTimeAgo, BREAKPOINTS } from '@uiverse/core/utils'
