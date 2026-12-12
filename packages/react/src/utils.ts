// React wrappers for @uiverse/core/utils: each source is created once and read with
// useSyncExternalStore (the server and hydration read `initialState`). No behaviour here.
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
import * as u from '@uiverse/core/utils'

/** An element, or a ref to one. */
export type ElementTarget<E extends Element = Element> = RefObject<E | null> | E | null | undefined

const toTarget = <E extends Element>(t: ElementTarget<E> | Window | undefined): u.Target<E> =>
  t && 'current' in (t as object) ? () => (t as RefObject<E | null>).current : (t as E)

/** Reads any source: the building block every hook below uses. */
export function useSource<S>(source: u.Source<S>): S {
  return useSyncExternalStore(source.subscribe, source.get, () => source.initialState)
}

function useOnce<T>(make: () => T): T {
  const [value] = useState(make)
  return value
}

// Input and keys
export const useMagicKeys = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  useSource(useOnce(() => u.createMagicKeys({ target: toTarget(options.target) as u.Target<HTMLElement> })))

/** Calls `handler` on a combo (`"mod+k"`, `"shift+?"`, `"escape"`). The latest handler always runs. */
export function useHotkey(combo: string | string[], handler: (e: KeyboardEvent) => void, options: Omit<u.HotkeyOptions, 'target'> & { target?: ElementTarget<HTMLElement>; enabled?: boolean } = {}) {
  const latest = useRef(handler)
  latest.current = handler
  const key = Array.isArray(combo) ? combo.join(',') : combo
  useEffect(() => {
    if (options.enabled === false) return
    return u.bindHotkey(key.split(','), (e) => latest.current(e), { ...options, target: toTarget(options.target) as u.Target<HTMLElement> })
  }, [key, options.enabled, options.inInputs, options.keyup, options.preventDefault])
}

export const usePointer = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  useSource(useOnce(() => u.createPointer({ target: toTarget(options.target) })))
export const useIdle = (options: { timeout?: number; events?: string[] } = {}) => useSource(useOnce(() => u.createIdle(options)))

// Layout and viewport
export const useElementSize = (target: ElementTarget, options: { box?: 'content-box' | 'border-box' } = {}) =>
  useSource(useOnce(() => u.createElementSize(toTarget(target), options)))
export const useIntersection = (target: ElementTarget, options: Omit<u.IntersectionOptions, 'root'> & { root?: ElementTarget } = {}) =>
  useSource(useOnce(() => u.createIntersection(toTarget(target), { ...options, root: toTarget(options.root) })))
export const useScroll = (target?: ElementTarget, options: { offset?: number; idle?: number } = {}) =>
  useSource(useOnce(() => u.createScroll(target === undefined ? undefined : toTarget(target), options)))
export const useMediaQuery = (query: string, options: { initial?: boolean } = {}) => useSource(useOnce(() => u.createMediaQuery(query, options)))
export const useBreakpoints = <K extends string = keyof typeof u.BREAKPOINTS>(points?: Record<K, number>) =>
  useSource(useOnce(() => u.createBreakpoints<K>(points)))

// Motion
export const useReducedMotion = () => useSource(useOnce(() => u.createReducedMotion()))
/** A springing number: `const s = useSpring(0); s.set(100); s.state.value`. */
export function useSpring(initial = 0, options: u.SpringOptions = {}) {
  const src = useOnce(() => u.createSpring(initial, options))
  return { state: useSource(src), set: src.set, jump: src.jump }
}
export function useInertia(target: ElementTarget<HTMLElement>, options: u.InertiaOptions = {}) {
  const src = useOnce(() => u.createInertia(toTarget(target), options))
  return { state: useSource(src), to: src.to }
}
export const useParallax = (target: ElementTarget<HTMLElement>, options: u.SpringOptions = {}) =>
  useSource(useOnce(() => u.createParallax(toTarget(target), options)))

// Browser and state
export function useClipboard(options: { timeout?: number } = {}) {
  const src = useOnce(() => u.createClipboard(options))
  return { state: useSource(src), copy: src.copy }
}
export function useLocalStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = useOnce(() => u.createStoredValue(key, defaultValue, options))
  return { state: useSource(src), set: src.set, remove: src.remove }
}
export function useSessionStorage<T>(key: string, defaultValue: T, options: Omit<u.StoredValueOptions<T>, 'storage'> = {}) {
  const src = useOnce(() => u.createStoredValue(key, defaultValue, { ...options, storage: 'session' }))
  return { state: useSource(src), set: src.set, remove: src.remove }
}
export function useDark(options: Omit<u.DarkOptions, 'target'> & { target?: ElementTarget } = {}) {
  const src = useOnce(() => u.createDark({ ...options, target: toTarget(options.target) }))
  return { state: useSource(src), set: src.set, toggle: src.toggle }
}
export const useNow = (options: { interval?: number; initial?: Date } = {}) => useSource(useOnce(() => u.createNow(options)))
export const useTimeAgo = (date: Date | number | string, options: Parameters<typeof u.createTimeAgo>[1] = {}) => {
  const [src, setSrc] = useState(() => ({ at: new Date(date).getTime(), src: u.createTimeAgo(date, options) }))
  const at = new Date(date).getTime()
  if (at !== src.at) setSrc({ at, src: u.createTimeAgo(date, options) })
  return useSource(src.src)
}
export function useFocusTrap(target: ElementTarget<HTMLElement>, options: Omit<u.FocusTrapOptions, 'initialFocus'> & { initialFocus?: string | ElementTarget<HTMLElement> } = {}) {
  const src = useOnce(() => u.createFocusTrap(toTarget(target), { ...options, initialFocus: typeof options.initialFocus === 'string' ? options.initialFocus : toTarget(options.initialFocus) }))
  return { state: useSource(src), activate: src.activate, deactivate: src.deactivate }
}

export { formatCombo, formatTimeAgo, BREAKPOINTS } from '@uiverse/core/utils'
