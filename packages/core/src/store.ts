// The snapshot store every controller exposes to frameworks: immutable snapshots
// (compared by identity) and change listeners.

export interface Store<S> {
  getState(): S
  subscribe(listener: () => void): () => void
  set(next: Partial<S>): void
}

export function store<S extends object>(initial: S): Store<S> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    set(next) {
      state = { ...state, ...next }
      listeners.forEach((l) => l())
    },
  }
}
