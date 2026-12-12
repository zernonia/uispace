// Input and keys: which keys are down, shortcuts, the pointer, and whether the user is idle.
import { createSource, resolve, type Source, type Target } from './source'

const ALIAS: Record<string, string> = {
  control: 'ctrl', ' ': 'space', spacebar: 'space', esc: 'escape', os: 'meta', command: 'meta', cmd: 'meta',
  option: 'alt', arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right', return: 'enter', del: 'delete',
}
/** A key's name as the utilities spell it: lower case, `ctrl` for Control, `up` for ArrowUp, `space`. */
export const keyName = (key: string) => {
  const k = key.toLowerCase()
  return ALIAS[k] ?? k
}
const isMac = () => typeof navigator !== 'undefined' && /mac|iphone|ipad/i.test((navigator as any).userAgentData?.platform ?? navigator.platform ?? '')
/** Splits `"mod+shift+k"` into key names; `mod` is ⌘ on Apple devices and Ctrl elsewhere. */
export const parseCombo = (combo: string) =>
  combo.toLowerCase().split(/\s*\+\s*(?=.)/).map((k) => (k === 'mod' ? (isMac() ? 'meta' : 'ctrl') : keyName(k)))

const typing = (e: Event) => {
  const t = e.target as HTMLElement | null
  return !!t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))
}

// ------------------------------------------------------------------ magic keys

export interface MagicKeysState {
  /** Every key held now, by name (`shift`, `ctrl`, `a`, `up`), in the order they went down. */
  pressed: readonly string[]
  /** Whether a combo is held: `has('shift+a')`, `has('mod+k')`. */
  has(combo: string): boolean
}

const keysState = (pressed: string[]): MagicKeysState => {
  const set = new Set(pressed)
  return { pressed, has: (combo) => parseCombo(combo).every((k) => set.has(k)) }
}

/** The keys held down, for chords and "hold Shift to…" hints. Clears when the window loses focus. */
export function createMagicKeys(options: { target?: Target<HTMLElement> | Window } = {}): Source<MagicKeysState> {
  return createSource(keysState([]), ({ get, set }) => {
    const target = (options.target instanceof Window ? options.target : resolve(options.target as Target<HTMLElement>)) ?? window
    const down = (e: Event) => {
      const k = keyName((e as KeyboardEvent).key ?? '')
      if (k && !get().pressed.includes(k)) set(keysState([...get().pressed, k]))
    }
    const up = (e: Event) => {
      const k = keyName((e as KeyboardEvent).key ?? '')
      // A released modifier ends the chord: the browser sends no keyup for keys let go while ⌘ was held.
      const next = k === 'meta' ? [] : get().pressed.filter((p) => p !== k)
      set(keysState(next))
    }
    const clear = () => set(keysState([]))
    target.addEventListener('keydown', down)
    target.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    return () => {
      target.removeEventListener('keydown', down)
      target.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
    }
  })
}

// ------------------------------------------------------------------ hotkey

export interface HotkeyOptions {
  /** Where to listen. Defaults to the window. */
  target?: Target<HTMLElement> | Window
  /** Also fire while typing in a field. Defaults to false. */
  inInputs?: boolean
  /** Calls `preventDefault` on a match. Defaults to true. */
  preventDefault?: boolean
  /** Listen on keyup instead of keydown. */
  keyup?: boolean
}

/** Whether a keyboard event matches a combo exactly: the same modifiers, nothing extra held. */
export function matchesCombo(e: KeyboardEvent, combo: string) {
  const keys = parseCombo(combo)
  const mods = { ctrl: e.ctrlKey, meta: e.metaKey, alt: e.altKey, shift: e.shiftKey }
  for (const m of Object.keys(mods) as (keyof typeof mods)[]) if (mods[m] !== keys.includes(m)) {
    // Shift is part of typing `?` or `A`: a combo that names the shifted character doesn't need it.
    if (m === 'shift' && mods.shift && keys.some((k) => /^[^a-z0-9]$/.test(k))) continue
    return false
  }
  const main = keys.filter((k) => !(k in mods))
  if (!main.length) return true
  const key = keyName(e.key)
  const code = e.code?.toLowerCase().replace(/^key|^digit/, '')
  return main.every((k) => k === key || k === code)
}

/**
 * Calls `handler` when a combo is pressed: `"mod+k"`, `"shift+?"`, `"escape"`, or a list of them.
 * Returns the function that stops listening.
 */
export function bindHotkey(combo: string | string[], handler: (e: KeyboardEvent) => void, options: HotkeyOptions = {}) {
  const combos = Array.isArray(combo) ? combo : [combo]
  const target = (options.target instanceof Window ? options.target : resolve(options.target as Target<HTMLElement>)) ?? window
  const type = options.keyup ? 'keyup' : 'keydown'
  const on = (ev: Event) => {
    const e = ev as KeyboardEvent
    if (e.isComposing || (!options.inInputs && typing(e))) return
    if (!combos.some((c) => matchesCombo(e, c))) return
    if (options.preventDefault !== false) e.preventDefault()
    handler(e)
  }
  target.addEventListener(type, on)
  return () => target.removeEventListener(type, on)
}

/** Formats a combo for display: `mod+k` → `⌘K` on Apple devices, `Ctrl+K` elsewhere. */
export function formatCombo(combo: string) {
  const mac = isMac()
  const sym: Record<string, string> = mac
    ? { meta: '⌘', ctrl: '⌃', alt: '⌥', shift: '⇧', enter: '↩', escape: 'Esc', up: '↑', down: '↓', left: '←', right: '→', space: 'Space', backspace: '⌫' }
    : { meta: 'Win', ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift', enter: 'Enter', escape: 'Esc', up: '↑', down: '↓', left: '←', right: '→', space: 'Space', backspace: 'Backspace' }
  const parts = parseCombo(combo).map((k) => sym[k] ?? (k.length === 1 ? k.toUpperCase() : k[0].toUpperCase() + k.slice(1)))
  return parts.join(mac ? '' : '+')
}

// ------------------------------------------------------------------ pointer

export interface PointerState {
  /** Position in the viewport. */
  x: number
  y: number
  /** Position inside the target, when there is one. */
  elementX: number
  elementY: number
  /** Whether the pointer is over the target (always true without one, once it has moved). */
  inside: boolean
  /** Whether a button or finger is down. */
  pressed: boolean
  /** `mouse`, `touch`, `pen`, or `unknown` before the first move. */
  kind: 'mouse' | 'touch' | 'pen' | 'unknown'
}

const POINTER: PointerState = { x: 0, y: 0, elementX: 0, elementY: 0, inside: false, pressed: false, kind: 'unknown' }

/** Where the pointer is, in the viewport and inside a target. */
export function createPointer(options: { target?: Target<HTMLElement> } = {}): Source<PointerState> {
  return createSource(POINTER, ({ get, set }) => {
    const el = resolve(options.target)
    const read = (e: PointerEvent, pressed = get().pressed) => {
      const r = el?.getBoundingClientRect()
      const elementX = r ? e.clientX - r.left : e.clientX
      const elementY = r ? e.clientY - r.top : e.clientY
      const inside = r ? elementX >= 0 && elementY >= 0 && elementX <= r.width && elementY <= r.height : true
      set({ x: e.clientX, y: e.clientY, elementX, elementY, inside, pressed, kind: (e.pointerType || 'mouse') as PointerState['kind'] })
    }
    const move = (e: PointerEvent) => read(e)
    const down = (e: PointerEvent) => read(e, true)
    const up = (e: PointerEvent) => read(e, false)
    const leave = () => set({ ...get(), inside: false })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  })
}

// ------------------------------------------------------------------ idle

export interface IdleState {
  /** Whether nothing has happened for `timeout` ms, or the tab is hidden. */
  idle: boolean
  /** When the user last did something (ms since the epoch), 0 before anything is known. */
  lastActive: number
}

/** Whether the user has stepped away: no pointer, key, scroll or touch for a while. */
export function createIdle(options: { timeout?: number; events?: string[] } = {}): Source<IdleState> {
  const { timeout = 60_000, events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] } = options
  return createSource<IdleState>({ idle: false, lastActive: 0 }, ({ get, set }) => {
    let timer: ReturnType<typeof setTimeout>
    const arm = () => {
      clearTimeout(timer)
      timer = setTimeout(() => set({ ...get(), idle: true }), timeout)
    }
    let last = 0
    const active = () => {
      const now = Date.now()
      // Pointer moves come in at 60 a second; a new snapshot every 500 ms is plenty.
      if (get().idle || now - last > 500) { last = now; set({ idle: false, lastActive: now }) }
      arm()
    }
    const visible = () => (document.hidden ? set({ ...get(), idle: true }) : active())
    events.forEach((e) => window.addEventListener(e, active, { passive: true }))
    document.addEventListener('visibilitychange', visible)
    active()
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, active))
      document.removeEventListener('visibilitychange', visible)
    }
  })
}
