// Photo lightbox state, shared by every framework's Lightbox.
// Frameworks render a [data-slot=lightbox-cell][data-id] per item holding its tile (left
// out while that item is open) and, while open, a fixed overlay with the enlarged
// [data-slot=lightbox-photo]. Opening grows the photo out of the tile; closing (Escape,
// the backdrop, or dragging the photo away) shrinks it back into the tile's place before
// the tile returns. The photo lives in a fixed overlay, so no container clips the flight, and
// the overlay in the browser's top layer, so nothing on the page shows over it, whatever its
// z-index and wherever the lightbox sits.
import { animate } from 'animejs'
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
/** The corner radius CSS gives an element, in px. */
const radiusOf = (el: Element | null | undefined) => (el ? parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 : 0)
const tileOf = (cell: HTMLElement | null) => cell?.querySelector('[data-slot="lightbox-tile"]')

interface Box { left: number; top: number; width: number; height: number; radius: number }
const box = (r: DOMRect, radius: number): Box => ({ left: r.left, top: r.top, width: r.width, height: r.height, radius })
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Put `el` (laid out at `base`) over `b`: translate and scale from the top-left corner, with
 * the corner radius divided by the scale on each axis so it reads as `b.radius` on screen
 * however the box is stretched.
 */
function place(el: HTMLElement, base: DOMRect, b: Box) {
  const sx = b.width / base.width
  const sy = b.height / base.height
  el.style.transformOrigin = '0 0'
  el.style.transform = `translate(${b.left - base.left}px, ${b.top - base.top}px) scale(${sx}, ${sy})`
  el.style.borderRadius = `${b.radius / sx}px / ${b.radius / sy}px`
}

/**
 * Spring `el` from box `a` to box `b`. With `early`, resolves once it is visually there
 * (every edge within a pixel) rather than when the spring's tail finishes settling, so
 * whatever comes next (the tile returning) isn't held up.
 */
interface Flight extends Promise<void> {
  /** Stop where it is; the promise then never settles. */
  cancel(): void
  /** The box it is showing right now. */
  current(): Box
}

function travel(el: HTMLElement, base: DOMRect, a: Box, b: Box, early = false): Flight {
  const p = { t: 0 }
  const at = (t: number): Box => ({ left: lerp(a.left, b.left, t), top: lerp(a.top, b.top, t), width: lerp(a.width, b.width, t), height: lerp(a.height, b.height, t), radius: lerp(a.radius, b.radius, t) })
  let anim: ReturnType<typeof animate> | undefined
  let canceled = false
  const flight = new Promise<void>((done) => {
    let resolved = false
    const finish = () => {
      if (!resolved && !canceled) (resolved = true), done()
    }
    place(el, base, a)
    anim = animate(p, {
      t: 1,
      ...timing(SPRING, el),
      onUpdate: () => {
        if (canceled) return
        place(el, base, at(p.t))
        // Hand over once every edge is within a pixel of the target: any further and the
        // swap to the tile shows as a small pop.
        if (early) {
          const c = at(p.t)
          if (Math.max(Math.abs(c.left - b.left), Math.abs(c.top - b.top), Math.abs(c.left + c.width - b.left - b.width), Math.abs(c.top + c.height - b.top - b.height)) < 1) finish()
        }
      },
      onComplete: finish,
    })
  }) as Flight
  flight.cancel = () => {
    canceled = true
    anim?.cancel()
  }
  flight.current = () => at(p.t)
  return flight
}

export function createLightbox<T extends LightboxItem>(options: LightboxOptions<T>): Lightbox<T> {
  let opts = options
  let state: LightboxState<T> = { items: options.items, isOpen: false, current: options.items[0] }
  let root: HTMLElement | undefined
  let flush: () => unknown = () => {}
  let undrag: (() => void) | undefined
  let busy = false
  let photoRadius = 0
  // The opening flight, while it runs: closing early takes over from wherever it is.
  let opening: Flight | undefined
  let tileRadius = 0
  const listeners = new Set<() => void>()

  const commit = (next: Partial<LightboxState<T>>) => {
    state = { ...state, ...next }
    listeners.forEach((l) => l())
  }
  const part = (slot: string) => root?.querySelector<HTMLElement>(`[data-slot="${slot}"]`) ?? null
  const cell = (id: string) => root?.querySelector<HTMLElement>(`[data-slot="lightbox-cell"][data-id="${CSS.escape(id)}"]`) ?? null
  // First in line on the window, so Escape closes the photo and not a dialog around it.
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      void api.close()
    } else if (e.key === 'Tab') {
      // Close is the one control there is.
      e.preventDefault()
      part('lightbox-close')?.focus()
    }
  }
  /** Over everything on the page, unless --lightbox-position keeps it in a container. */
  const raise = (el: HTMLElement | null) => {
    if (!el?.showPopover || getComputedStyle(el).position !== 'fixed') return
    el.popover = 'manual'
    el.showPopover()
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
      tileRadius = radiusOf(tileOf(cell(id)))
      if (!item || !from || state.isOpen || busy) return
      busy = true
      commit({ isOpen: true, current: item })
      await flush()
      raise(part('lightbox-overlay'))
      part('lightbox-close')?.focus({ preventScroll: true })
      const photo = part('lightbox-photo')
      if (photo) {
        const base = photo.getBoundingClientRect()
        photoRadius = radiusOf(photo)
        opening = travel(photo, base, box(from, tileRadius), box(base, photoRadius))
        void opening.then(() => {
          opening = undefined
          // Hand the photo back to CSS (and the drag) at rest.
          photo.style.transform = ''
          photo.style.borderRadius = ''
          if (state.isOpen && photo.isConnected) undrag = bindDragDismiss(photo, { backdrop: part('lightbox-backdrop'), onDismiss: () => void api.close() })
        })
      }
      window.addEventListener('keydown', onKey, true)
      busy = false
      opts.onOpenChange?.({ item, open: true })
    },
    async close() {
      if (!state.isOpen || busy) return
      busy = true
      undrag?.()
      undrag = undefined
      window.removeEventListener('keydown', onKey, true)
      const photo = part('lightbox-photo')
      const to = cell(state.current.id)?.getBoundingClientRect()
      if (photo && to) {
        // Wherever the drag left it, measure its untransformed box and fly from there.
        const now = photo.getBoundingClientRect()
        // Stop the opening flight if it is still going, and start from where it got to.
        // (The drag shrinks the photo but keeps its corners the same on screen.)
        const radius = opening ? opening.current().radius : photoRadius
        opening?.cancel()
        opening = undefined
        photo.style.transform = 'none'
        photo.style.translate = 'none'
        photo.style.scale = 'none'
        const base = photo.getBoundingClientRect()
        const backdrop = part('lightbox-backdrop')
        if (backdrop) animate(backdrop, { opacity: 0, duration: 220, ease: 'outQuad' })
        const closeButton = part('lightbox-close')
        if (closeButton) closeButton.style.opacity = '0'
        // The tile is hidden while open; its cell has the same box, and CSS gives tiles one radius.
        await travel(photo, base, box(now, radius), box(to, tileRadius), true)
      }
      const back = part('lightbox-overlay')?.contains(document.activeElement)
      commit({ isOpen: false })
      await flush()
      if (back) cell(state.current.id)?.querySelector<HTMLElement>('[data-slot="lightbox-tile"]')?.focus({ preventScroll: true })
      busy = false
      opts.onOpenChange?.({ item: state.current, open: false })
    },
    destroy() {
      undrag?.()
      window.removeEventListener('keydown', onKey, true)
    },
  }
  return api
}
