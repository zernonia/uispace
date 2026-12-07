// Bottom sheet state, shared by every framework's Sheet.
// Frameworks render [data-slot=sheet-panel] (with a [data-sheet-scroll] list inside, if
// any) and [data-slot=sheet-backdrop] inside the element passed to mount(). The gesture,
// snapping and springs live in bindSheet.
import { bindSheet, type SheetController } from '../gestures/sheet'

export interface SheetState {
  /** Index into `snaps` the sheet rests at (0 is the lowest; a 0 snap means hidden). */
  snap: number
}

export interface SheetOptions {
  /** Heights as fractions of the container, lowest first. Default [0, 0.5, 0.9]. */
  snaps?: number[]
  snap?: number
  onSnapChange?: (event: { snap: number }) => void
}

export interface Sheet {
  getState(): SheetState
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setSnaps(snaps: number[] | undefined): void
  /** Move to a snap point (a new `snap` prop, or a button). */
  setSnap(snap: number | undefined): void
  setOptions(options: Pick<SheetOptions, 'onSnapChange'>): void
  destroy(): void
}

const DEFAULT_SNAPS = [0, 0.5, 0.9]

export function createSheet(options: SheetOptions = {}): Sheet {
  let opts = options
  let snaps = options.snaps ?? DEFAULT_SNAPS
  let state: SheetState = { snap: options.snap ?? 0 }
  let root: HTMLElement | undefined
  let gesture: SheetController | undefined
  const listeners = new Set<() => void>()

  const commit = (snap: number) => {
    if (snap === state.snap) return
    state = { snap }
    listeners.forEach((l) => l())
  }
  const bind = () => {
    gesture?.destroy()
    if (!root) return
    const panel = root.querySelector<HTMLElement>('[data-slot="sheet-panel"]')!
    gesture = bindSheet(panel, {
      snaps,
      initial: state.snap,
      backdrop: root.querySelector<HTMLElement>('[data-slot="sheet-backdrop"]'),
      onSnap: (snap) => {
        commit(snap)
        opts.onSnapChange?.({ snap })
      },
    })
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      bind()
    },
    setSnaps(next) {
      next ??= DEFAULT_SNAPS
      if (next.join() === snaps.join()) return
      snaps = next
      bind()
    },
    setSnap(snap) {
      if (snap === undefined || snap === state.snap) return
      if (gesture) gesture.snapTo(snap) // reports back through onSnap
      else commit(snap)
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    destroy() {
      gesture?.destroy()
      gesture = undefined
    },
  }
}
