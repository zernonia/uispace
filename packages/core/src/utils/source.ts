// A source: state that something outside the framework keeps (a key, a size, a media query),
// read the way UI SDK's preferences are read. `initialState` is what the server and the first
// client render show; listeners attach only while something subscribes, and the state catches
// up as soon as the first subscriber arrives. Every framework wraps a source in a few lines.

export interface Source<S> {
  /** What the server and the first client render show. */
  readonly initialState: S
  /** The current state: the same object until something changes. */
  get(): S
  /** Hears every change. Listeners attach while anything subscribes. Returns the function that stops it. */
  subscribe(listener: (state: S) => void): () => void
}

/** An element, or a function that returns one once it exists (a ref's getter). */
export type Target<E extends Element = Element> = E | null | undefined | (() => E | null | undefined)

export const resolve = <E extends Element>(t: Target<E>): E | null | undefined => (typeof t === 'function' ? t() : t)

export const inBrowser = typeof window !== 'undefined' && typeof document !== 'undefined'

// Plain objects and arrays compare by their fields; anything else (a Date, a Map) by identity,
// since it keeps its state where Object.keys can't see it.
const plain = (x: object) => Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype || Object.getPrototypeOf(x) === null
const same = (a: unknown, b: unknown) => {
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  if (!plain(a) || !plain(b)) return false
  const ka = Object.keys(a), kb = Object.keys(b)
  return ka.length === kb.length && ka.every((k) => Object.is((a as any)[k], (b as any)[k]))
}

export interface SourceContext<S> {
  get(): S
  /** Replaces the state; a shallow-equal state is ignored, so listeners hear real changes only. */
  set(next: S): void
}

/**
 * Builds a source. `start` runs when the first listener subscribes and returns the cleanup that
 * runs when the last one leaves; in between it reads the world and calls `set`.
 */
export function createSource<S>(initialState: S, start: (ctx: SourceContext<S>) => void | (() => void)): Source<S> & SourceContext<S> {
  let state = initialState
  const listeners = new Set<(state: S) => void>()
  let stop: void | (() => void)
  const ctx: SourceContext<S> = {
    get: () => state,
    set(next) {
      if (same(state, next)) return
      state = next
      listeners.forEach((l) => l(state))
    },
  }
  return {
    initialState,
    ...ctx,
    subscribe(listener) {
      listeners.add(listener)
      if (listeners.size === 1 && inBrowser) stop = start(ctx)
      return () => {
        if (!listeners.delete(listener)) return
        if (listeners.size === 0) { stop?.(); stop = undefined }
      }
    },
  }
}
