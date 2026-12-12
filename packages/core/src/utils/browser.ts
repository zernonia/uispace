// Browser and state: the clipboard, stored values, the colour scheme, the clock, focus trapping.
import { createSource, resolve, inBrowser, type Source, type Target } from './source'

// ------------------------------------------------------------------ clipboard

export interface ClipboardState {
  /** True for `timeout` ms after a copy, for a "Copied" label. */
  copied: boolean
  /** What was copied last. */
  text: string
  /** Whether the Clipboard API is there (false on the server and in insecure contexts). */
  supported: boolean
}

export interface ClipboardSource extends Source<ClipboardState> {
  /** Copies text; resolves false if the browser refused. */
  copy(text: string): Promise<boolean>
}

/** Copy text, with a `copied` flag that resets after `timeout` ms. */
export function createClipboard(options: { timeout?: number } = {}): ClipboardSource {
  const { timeout = 1500 } = options
  const src = createSource<ClipboardState>({ copied: false, text: '', supported: false }, ({ get, set }) => {
    set({ ...get(), supported: !!navigator.clipboard?.writeText })
  })
  let timer: ReturnType<typeof setTimeout>
  return {
    initialState: src.initialState,
    get: src.get,
    subscribe: src.subscribe,
    async copy(text) {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        return false
      }
      clearTimeout(timer)
      src.set({ ...src.get(), copied: true, text })
      timer = setTimeout(() => src.set({ ...src.get(), copied: false }), timeout)
      return true
    },
  }
}

// ------------------------------------------------------------------ stored value

export interface StoredValueSource<T> extends Source<T> {
  /** Saves a value (or a function of the current one). */
  set(next: T | ((current: T) => T)): void
  /** Forgets the saved value and goes back to the default. */
  remove(): void
}

export interface StoredValueOptions<T> {
  /** `local` (the default) keeps it across visits; `session` until the tab closes. */
  storage?: 'local' | 'session'
  /** How it's written. JSON by default. */
  serialize?: (value: T) => string
  deserialize?: (raw: string) => T
}

/**
 * A value kept in localStorage or sessionStorage, in step across tabs. The server and the first
 * render show `defaultValue`; the saved value is read back once something subscribes.
 */
export function createStoredValue<T>(key: string, defaultValue: T, options: StoredValueOptions<T> = {}): StoredValueSource<T> {
  const { serialize = JSON.stringify, deserialize = JSON.parse } = options
  const store = () => {
    try { return inBrowser ? (options.storage === 'session' ? sessionStorage : localStorage) : undefined } catch { return undefined }
  }
  const read = (): T => {
    const raw = store()?.getItem(key)
    if (raw == null) return defaultValue
    try { return deserialize(raw) } catch { return defaultValue }
  }
  const src = createSource<T>(defaultValue, ({ set }) => {
    set(read())
    const on = (e: StorageEvent) => { if (e.key === key || e.key === null) set(read()) }
    window.addEventListener('storage', on)
    return () => window.removeEventListener('storage', on)
  })
  return {
    initialState: defaultValue,
    get: src.get,
    subscribe: src.subscribe,
    set(next) {
      const value = typeof next === 'function' ? (next as (c: T) => T)(src.get()) : next
      try { store()?.setItem(key, serialize(value)) } catch { /* full or blocked: keep it in memory */ }
      src.set(value)
    },
    remove() {
      try { store()?.removeItem(key) } catch {}
      src.set(defaultValue)
    },
  }
}

// ------------------------------------------------------------------ dark mode

export type Scheme = 'light' | 'dark' | 'system'

export interface DarkState {
  /** What shows now. */
  dark: boolean
  /** What was chosen: `system` follows the operating system. */
  scheme: Scheme
}

export interface DarkSource extends Source<DarkState> {
  /** Chooses `light`, `dark` or `system`, and remembers it. */
  set(scheme: Scheme): void
  /** Flips between light and dark (leaving `system`). */
  toggle(): void
}

export interface DarkOptions {
  /** Where `data-uv-scheme` goes. Defaults to `<html>`; the theme's tokens follow it. */
  target?: Target
  /** The key the choice is saved under, in localStorage. Defaults to `uv-scheme`; `false` saves nothing. */
  storageKey?: string | false
  /** The choice before anything is saved. Defaults to `system`. */
  defaultScheme?: Scheme
}

/**
 * Light or dark for uiverse's theme: sets `data-uv-scheme` (removed for `system`, where the
 * tokens follow `prefers-color-scheme` on their own), saves the choice, and follows the OS.
 */
export function createDark(options: DarkOptions = {}): DarkSource {
  const { storageKey = 'uv-scheme', defaultScheme = 'system' } = options
  const saved = storageKey ? createStoredValue<Scheme>(storageKey, defaultScheme, { serialize: String, deserialize: (r) => r as Scheme }) : undefined
  let scheme: Scheme = defaultScheme
  const os = () => inBrowser && matchMedia('(prefers-color-scheme: dark)').matches
  const state = (): DarkState => ({ scheme, dark: scheme === 'system' ? os() : scheme === 'dark' })
  const apply = () => {
    const el = resolve(options.target) ?? (inBrowser ? document.documentElement : undefined)
    if (!el) return
    if (scheme === 'system') el.removeAttribute('data-uv-scheme')
    else el.setAttribute('data-uv-scheme', scheme)
  }
  const src = createSource<DarkState>({ scheme: defaultScheme, dark: defaultScheme === 'dark' }, ({ set }) => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const offSaved = saved?.subscribe((s) => { scheme = s; apply(); set(state()) })
    scheme = saved?.get() ?? scheme
    apply()
    set(state())
    const on = () => set(state())
    mq.addEventListener('change', on)
    return () => { offSaved?.(); mq.removeEventListener('change', on) }
  })
  const choose = (next: Scheme) => {
    scheme = next
    if (saved) saved.set(next)
    apply()
    src.set(state())
  }
  return {
    initialState: src.initialState,
    get: src.get,
    subscribe: src.subscribe,
    set: choose,
    toggle: () => choose(src.get().dark ? 'light' : 'dark'),
  }
}

// ------------------------------------------------------------------ now and time ago

/** The current time, ticking every `interval` ms (a second by default). Starts at `initial` for hydration. */
export function createNow(options: { interval?: number; initial?: Date } = {}): Source<Date> {
  const { interval = 1000 } = options
  return createSource<Date>(options.initial ?? new Date(0), ({ set }) => {
    set(new Date())
    const id = setInterval(() => set(new Date()), interval)
    return () => clearInterval(id)
  })
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31_536_000], ['month', 2_592_000], ['week', 604_800], ['day', 86_400], ['hour', 3_600], ['minute', 60], ['second', 1]]

/** "3 minutes ago", "in 2 days": the nearest whole unit, in the given locale. */
export function formatTimeAgo(date: Date | number | string, now: Date | number = Date.now(), options: { locale?: string; style?: Intl.RelativeTimeFormatStyle; numeric?: 'always' | 'auto' } = {}) {
  const seconds = (new Date(date).getTime() - new Date(now).getTime()) / 1000
  const rtf = new Intl.RelativeTimeFormat(options.locale, { numeric: options.numeric ?? 'auto', style: options.style ?? 'long' })
  if (Math.abs(seconds) < 45) return rtf.format(0, 'second')
  const [unit, size] = UNITS.find(([, s]) => Math.abs(seconds) >= s * 0.95) ?? ['second', 1]
  return rtf.format(Math.round(seconds / size), unit)
}

/** A date as "3 minutes ago", kept current: it ticks faster for recent dates and slower for old ones. */
export function createTimeAgo(date: Date | number | string, options: { locale?: string; style?: Intl.RelativeTimeFormatStyle; numeric?: 'always' | 'auto' } = {}): Source<string> {
  const then = new Date(date).getTime()
  return createSource<string>(new Date(then).toISOString().slice(0, 10), ({ set }) => {
    let id: ReturnType<typeof setTimeout>
    const tick = () => {
      set(formatTimeAgo(then, Date.now(), options))
      const age = Math.abs(Date.now() - then)
      id = setTimeout(tick, age < 60_000 ? 1_000 : age < 3_600_000 ? 30_000 : 600_000)
    }
    tick()
    return () => clearTimeout(id)
  })
}

// ------------------------------------------------------------------ focus trap

const TABBABLE = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, audio[controls], video[controls], summary, [contenteditable]:not([contenteditable="false"]), [tabindex]'
/** The elements Tab stops on inside `root`, in order: visible, enabled, not `tabindex="-1"` or inert. */
export const tabbables = (root: ParentNode) =>
  [...root.querySelectorAll<HTMLElement>(TABBABLE)].filter((el) => el.tabIndex >= 0 && !el.closest('[inert]') && el.getClientRects().length > 0)

export interface FocusTrapState {
  /** Whether Tab is held inside the element. */
  active: boolean
}

export interface FocusTrapOptions {
  /** Where focus goes on activate: an element, a selector inside the trap, or the first tabbable. */
  initialFocus?: Target<HTMLElement> | string
  /** Puts focus back where it was on deactivate. Defaults to true. */
  returnFocus?: boolean
  /** Escape deactivates it. Defaults to true. */
  escape?: boolean
  /** Called when Escape deactivates it. */
  onEscape?: () => void
}

export interface FocusTrapSource extends Source<FocusTrapState> {
  activate(): void
  deactivate(): void
}

/**
 * Keeps Tab and Shift+Tab inside an element while active (a custom dialog or popover), focusing
 * the first tabbable on the way in and returning focus on the way out. 
 */
export function createFocusTrap(target: Target<HTMLElement>, options: FocusTrapOptions = {}): FocusTrapSource {
  const { returnFocus = true, escape = true } = options
  let before: HTMLElement | null = null
  let stop: (() => void) | undefined
  const src = createSource<FocusTrapState>({ active: false }, () => () => off())
  const off = () => {
    if (!stop) return
    stop()
    stop = undefined
    src.set({ active: false })
    if (returnFocus && before?.isConnected) before.focus({ preventScroll: true })
  }
  const on = () => {
    const el = resolve(target)
    if (!el || stop) return
    before = document.activeElement as HTMLElement | null
    const first = () => {
      const f = options.initialFocus
      const pick = typeof f === 'string' ? el.querySelector<HTMLElement>(f) : resolve(f as Target<HTMLElement>)
      ;(pick ?? tabbables(el)[0] ?? el).focus({ preventScroll: true })
    }
    if (!el.hasAttribute('tabindex') && !tabbables(el).length) el.tabIndex = -1
    const key = (e: KeyboardEvent) => {
      if (escape && e.key === 'Escape') { e.stopPropagation(); off(); options.onEscape?.(); return }
      if (e.key !== 'Tab') return
      const list = tabbables(el)
      if (!list.length) { e.preventDefault(); return }
      const i = list.indexOf(document.activeElement as HTMLElement)
      const next = e.shiftKey ? (i <= 0 ? list[list.length - 1] : null) : (i === list.length - 1 || i < 0 ? list[0] : null)
      if (next) { e.preventDefault(); next.focus() }
    }
    // Focus that escapes some other way (a click outside, a script) is pulled back in.
    const focusin = (e: FocusEvent) => { if (!el.contains(e.target as Node)) first() }
    document.addEventListener('keydown', key, true)
    document.addEventListener('focusin', focusin)
    stop = () => { document.removeEventListener('keydown', key, true); document.removeEventListener('focusin', focusin) }
    first()
    src.set({ active: true })
  }
  return { initialState: src.initialState, get: src.get, subscribe: src.subscribe, activate: on, deactivate: off }
}
