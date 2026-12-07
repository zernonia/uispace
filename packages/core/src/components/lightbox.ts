// Photo lightbox state, shared by every framework's Lightbox.
// Frameworks render a [data-slot=lightbox-cell][data-id] per item holding its tile (left
// out while that item is open) and, while open, a fixed overlay with the enlarged
// [data-slot=lightbox-photo]. Opening grows the photo out of the tile; closing (Escape,
// the backdrop, or dragging the photo away) shrinks it back into the tile's place before
// the tile returns. The photo lives in a fixed overlay, so no container clips the flight.
import { animate, set } from 'animejs'
import { timing } from '../motion'
import { bindDragDismiss } from '../gestures/dismiss'

export interface LightboxItem {
  id: string
  title?: string
  src?: string
  color?: string
}

export interface LightboxState<T extends LightboxItem = LightboxItem> {
  items: T[]
  isOpen: boolean
  /** The open item, or the last one opened (never undefined once there are items). */
  current: T
}

export interface LightboxOptions<T extends LightboxItem = LightboxItem> {
  items: T[]
  onOpenChange?: (event: { item: T; open: boolean }) => void
}

export interface Lightbox<T extends LightboxItem = LightboxItem> {
  getState(): LightboxState<T>
  subscribe(listener: () => void): () => void
  /** `flush` makes the framework apply pending renders now, so the photo can be measured. */
  mount(root: HTMLElement, flush: () => unknown): void
  setItems(items: T[]): void
  setOptions(options: Pick<LightboxOptions<T>, 'onOpenChange'>): void
  open(id: string): Promise<void>
  close(): Promise<void>
  destroy(): void
}

const SPRING = { type: 'spring', stiffness: 260, damping: 26 } as const

/** Transform that puts an element laid out at `base` over `to` (origin top left). */
const over = (base: DOMRect, to: DOMRect) => ({
  x: to.left - base.left,
  y: to.top - base.top,
  scaleX: to.width / base.width,
  scaleY: to.height / base.height,
})

export function createLightbox<T extends LightboxItem>(options: LightboxOptions<T>): Lightbox<T> {
  let opts = options
  let state: LightboxState<T> = { items: options.items, isOpen: false, current: options.items[0] }
  let root: HTMLElement | undefined
  let flush: () => unknown = () => {}
  let undrag: (() => void) | undefined
  let busy = false
  const listeners = new Set<() => void>()

  const commit = (next: Partial<LightboxState<T>>) => {
    state = { ...state, ...next }
    listeners.forEach((l) => l())
  }
  const part = (slot: string) => root?.querySelector<HTMLElement>(`[data-slot="${slot}"]`) ?? null
  const cell = (id: string) => root?.querySelector<HTMLElement>(`[data-slot="lightbox-cell"][data-id="${CSS.escape(id)}"]`) ?? null
  const fly = (el: HTMLElement, props: Record<string, unknown>) =>
    new Promise<void>((done) => animate(el, { ...props, ...timing(SPRING), onComplete: () => done() }))
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') void api.close()
  }

  const api: Lightbox<T> = {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el, apply) {
      root = el
      flush = apply
    },
    setItems(items) {
      if (items === state.items) return
      commit({ items, current: items.find((i) => i.id === state.current?.id) ?? items[0] })
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    async open(id) {
      const item = state.items.find((i) => i.id === id)
      const from = cell(id)?.getBoundingClientRect()
      if (!item || !from || state.isOpen || busy) return
      busy = true
      commit({ isOpen: true, current: item })
      await flush()
      const photo = part('lightbox-photo')
      if (photo) {
        photo.style.transformOrigin = '0 0'
        const start = over(photo.getBoundingClientRect(), from)
        set(photo, { ...start, borderRadius: '12px' })
        void fly(photo, { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: '8px' })
        undrag = bindDragDismiss(photo, { backdrop: part('lightbox-backdrop'), onDismiss: () => void api.close() })
      }
      document.addEventListener('keydown', onKey)
      busy = false
      opts.onOpenChange?.({ item, open: true })
    },
    async close() {
      if (!state.isOpen || busy) return
      busy = true
      undrag?.()
      undrag = undefined
      document.removeEventListener('keydown', onKey)
      const photo = part('lightbox-photo')
      const to = cell(state.current.id)?.getBoundingClientRect()
      if (photo && to) {
        // Wherever the drag left it, measure its untransformed box and fly from there.
        const now = photo.getBoundingClientRect()
        photo.style.transform = 'none'
        const base = photo.getBoundingClientRect()
        photo.style.transform = ''
        set(photo, { scale: 1, ...over(base, now) })
        const backdrop = part('lightbox-backdrop')
        if (backdrop) void fly(backdrop, { opacity: 0 })
        const closeButton = part('lightbox-close')
        if (closeButton) closeButton.style.opacity = '0'
        await fly(photo, { ...over(base, to), borderRadius: '12px' })
      }
      commit({ isOpen: false })
      busy = false
      opts.onOpenChange?.({ item: state.current, open: false })
    },
    destroy() {
      undrag?.()
      document.removeEventListener('keydown', onKey)
    },
  }
  return api
}
