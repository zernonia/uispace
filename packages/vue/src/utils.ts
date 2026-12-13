// Vue composables for @uispace/core/utils: a shallowRef that starts at the source's
// `initialState`, follows it from mount, and lets go when the scope is disposed. No behaviour here.
import { getCurrentInstance, getCurrentScope, onMounted, onScopeDispose, shallowRef, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue'
import * as u from '@uispace/core/utils'

/** An element, a template ref holding one, or a getter. A component ref is read through its `$el`. */
export type ElementTarget<E extends Element = Element> = MaybeRefOrGetter<E | { $el: E } | null | undefined>

const toTarget = <E extends Element>(t: ElementTarget<E> | undefined): u.Target<E> => () => {
  const v = toValue(t) as any
  return v && '$el' in v ? v.$el : v
}

/** Follows any source: the building block every composable below uses. */
export function useSource<S>(source: u.Source<S>): Readonly<Ref<S>> {
  const state = shallowRef(source.initialState)
  let stop = () => {}
  const start = () => {
    stop = source.subscribe((s) => (state.value = s))
    state.value = source.get()
  }
  if (getCurrentInstance()) onMounted(start)
  else if (typeof window !== 'undefined') start()
  if (getCurrentScope()) onScopeDispose(() => stop())
  return state
}

// Input and keys
export const useMagicKeys = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  useSource(u.createMagicKeys({ target: options.target ? toTarget(options.target) : undefined }))

/** Calls `handler` on a combo (`"mod+k"`, `"shift+?"`, `"escape"`); pass `enabled` as a ref to pause it. */
export function useHotkey(combo: MaybeRefOrGetter<string | string[]>, handler: (e: KeyboardEvent) => void, options: Omit<u.HotkeyOptions, 'target'> & { target?: ElementTarget<HTMLElement>; enabled?: MaybeRefOrGetter<boolean> } = {}) {
  let stop = () => {}
  const bind = () => {
    stop()
    stop = () => {}
    if (toValue(options.enabled) === false) return
    stop = u.bindHotkey(toValue(combo), handler, { ...options, target: options.target ? toTarget(options.target) : undefined })
  }
  if (getCurrentInstance()) onMounted(bind)
  else if (typeof window !== 'undefined') bind()
  watch(() => [toValue(combo), toValue(options.enabled)], bind)
  if (getCurrentScope()) onScopeDispose(() => stop())
}

export const usePointer = (options: { target?: ElementTarget<HTMLElement> } = {}) =>
  useSource(u.createPointer({ target: options.target ? toTarget(options.target) : undefined }))
export const useIdle = (options: { timeout?: number; events?: string[] } = {}) => useSource(u.createIdle(options))

// Layout and viewport
export const useElementSize = (target: ElementTarget, options: { box?: 'content-box' | 'border-box' } = {}) => useSource(u.createElementSize(toTarget(target), options))
export const useIntersection = (target: ElementTarget, options: Omit<u.IntersectionOptions, 'root'> & { root?: ElementTarget } = {}) =>
  useSource(u.createIntersection(toTarget(target), { ...options, root: options.root ? toTarget(options.root) : undefined }))
export const useScroll = (target?: ElementTarget, options: { offset?: number; idle?: number } = {}) =>
  useSource(u.createScroll(target === undefined ? undefined : toTarget(target), options))
export const useMediaQuery = (query: string, options: { initial?: boolean } = {}) => useSource(u.createMediaQuery(query, options))
export const useBreakpoints = <K extends string = keyof typeof u.BREAKPOINTS>(points?: Record<K, number>) => useSource(u.createBreakpoints<K>(points))

// Motion
export const useReducedMotion = () => useSource(u.createReducedMotion())
/** A springing number: `const s = useSpring(0); s.set(100); s.state.value.value`. */
export function useSpring(initial = 0, options: u.SpringOptions = {}) {
  const src = u.createSpring(initial, options)
  return { state: useSource(src), set: src.set, jump: src.jump }
}
export function useInertia(target: ElementTarget<HTMLElement>, options: u.InertiaOptions = {}) {
  const src = u.createInertia(toTarget(target), options)
  return { state: useSource(src), to: src.to }
}
export const useParallax = (target: ElementTarget<HTMLElement>, options: u.SpringOptions = {}) => useSource(u.createParallax(toTarget(target), options))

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
export function useDark(options: Omit<u.DarkOptions, 'target'> & { target?: ElementTarget } = {}) {
  const src = u.createDark({ ...options, target: options.target ? toTarget(options.target) : undefined })
  return { state: useSource(src), set: src.set, toggle: src.toggle }
}
export const useNow = (options: { interval?: number; initial?: Date } = {}) => useSource(u.createNow(options))
/** Follows `date` (a ref or getter works) as "3 minutes ago". */
export function useTimeAgo(date: MaybeRefOrGetter<Date | number | string>, options: Parameters<typeof u.createTimeAgo>[1] = {}) {
  const out = shallowRef(u.createTimeAgo(toValue(date), options).initialState)
  let stop = () => {}
  const follow = () => {
    stop()
    const src = u.createTimeAgo(toValue(date), options)
    stop = src.subscribe((s) => (out.value = s))
    out.value = src.get()
  }
  if (getCurrentInstance()) onMounted(follow)
  else if (typeof window !== 'undefined') follow()
  watch(() => new Date(toValue(date)).getTime(), follow)
  if (getCurrentScope()) onScopeDispose(() => stop())
  return out as Readonly<Ref<string>>
}
export function useFocusTrap(target: ElementTarget<HTMLElement>, options: Omit<u.FocusTrapOptions, 'initialFocus'> & { initialFocus?: string | ElementTarget<HTMLElement> } = {}) {
  const src = u.createFocusTrap(toTarget(target), { ...options, initialFocus: typeof options.initialFocus === 'string' ? options.initialFocus : options.initialFocus ? toTarget(options.initialFocus) : undefined })
  return { state: useSource(src), activate: src.activate, deactivate: src.deactivate }
}

export { formatCombo, formatTimeAgo, BREAKPOINTS } from '@uispace/core/utils'
