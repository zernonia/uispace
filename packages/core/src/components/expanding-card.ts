// Expanding card: a card grows into its whole story and shrinks back into its place. The open card is a
// real layout all the way (its box and its picture change size, never a stretched copy), so the words
// stay sharp, and closing halfway simply turns it round.
import { spring, clamp, type SpringRun } from '../physics'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'

export interface ExpandingItem {
  id: string
  title: string
  image: string
  alt?: string
  eyebrow?: string
  text?: string
  /** What the open card says, a paragraph each. The `detail` slot replaces it. */
  body?: string[]
  color?: string
}
type Options = { items: ExpandingItem[]; label?: string; onOpenChange?: (e: { item: ExpandingItem; open: boolean }) => void }
type Box = { x: number; y: number; w: number; h: number; photo: number; r: number }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export function createExpandingCard(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let flush: () => unknown = () => {}
  let run: SpringRun | undefined
  let drag: (() => void) | undefined
  let t = 0
  let small: Box | undefined
  let large: Box | undefined
  let lock = ''
  const items = options.items ?? []
  const s = store({ items, isOpen: false, current: items[0] as ExpandingItem | undefined, label: options.label ?? 'Stories' })
  const part = (name: string) => root?.querySelector<HTMLElement>(`[data-slot="expanding-card-${name}"]`) ?? null
  const tile = () => { const id = s.getState().current?.id; return id === undefined ? null : root?.querySelector<HTMLElement>(`[data-slot="expanding-card-tile"][data-id="${CSS.escape(id)}"]`) ?? null }
  const radius = (e: Element) => parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0

  const paint = () => {
    const card = part('open'), photo = part('hero'), back = part('backdrop'), more = part('more')
    if (!card || !photo || !small || !large) return
    const at = (k: keyof Box) => mix(small![k], large![k], t)
    Object.assign(card.style, { left: `${at('x')}px`, top: `${at('y')}px`, width: `${Math.max(1, at('w'))}px`, height: `${Math.max(1, at('h'))}px`, borderRadius: `${Math.max(0, at('r'))}px` })
    photo.style.height = `${Math.max(1, at('photo'))}px`
    const seen = clamp(t, 0, 1)
    if (back) back.style.opacity = String(seen)
    // The story comes in on the second half, once there is room for it.
    if (more) { more.style.opacity = String(clamp((t - 0.45) / 0.5, 0, 1)); more.style.translate = `0 ${((1 - seen) * 24).toFixed(1)}px` }
    const x = part('close')
    if (x) { x.style.opacity = String(clamp((t - 0.5) / 0.4, 0, 1)); x.style.scale = String(mix(0.6, 1, clamp((t - 0.4) / 0.6, 0, 1))) }
  }
  const measure = () => {
    const from = tile(), card = part('open'), photo = part('hero')
    if (!from || !card || !photo) return
    const a = from.getBoundingClientRect()
    small = { x: a.x, y: a.y, w: a.width, h: a.height, photo: a.height, r: radius(from) }
    const kept = { card: card.style.cssText, photo: photo.style.cssText }
    card.style.cssText = ''
    photo.style.cssText = ''
    const b = card.getBoundingClientRect()
    large = { x: b.x, y: b.y, w: b.width, h: b.height, photo: photo.getBoundingClientRect().height, r: radius(card) }
    card.style.cssText = kept.card
    photo.style.cssText = kept.photo
  }
  /** Hands the open card back to CSS, so it follows the window from here. */
  const rest = () => { for (const n of ['open', 'hero', 'more', 'close', 'backdrop']) part(n)?.removeAttribute('style') }
  const travel = (to: 0 | 1, v = 0) => {
    run?.stop()
    const mine = spring(t, to, v, (n) => { t = n; paint() }, { response: to ? 0.52 : 0.42, damping: to ? 0.8 : 0.92, el: root })
    run = mine
    return mine.done.then(() => run === mine)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); void api.close(); return }
    if (e.key !== 'Tab') return
    const all = [...(part('open')?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((x) => x.offsetParent !== null)
    if (!all.length) return
    const on = document.activeElement as HTMLElement
    if (!all.includes(on)) { e.preventDefault(); all[0].focus() }
    else if (e.shiftKey && on === all[0]) { e.preventDefault(); all.at(-1)!.focus() }
    else if (!e.shiftKey && on === all.at(-1)) { e.preventDefault(); all[0].focus() }
  }
  // Pull the picture down and the card comes away with the finger, already shrinking.
  const onDown = (e: PointerEvent) => {
    const open = part('open')
    if (e.button || !open || open.scrollTop > 0 || (e.target as Element).closest('button, a')) return
    const reach = Math.max(260, innerHeight * 0.45), v = createVelocityTracker()
    let from = t
    drag = bindDrag(e.currentTarget as HTMLElement, e, {
      threshold: 6,
      onStart: () => { run?.stop(); measure(); from = t },
      onMove: (m) => { const by = m.y - e.clientY; v.add(m.event.timeStamp, m.y); t = clamp(from - by / reach, 0.35, 1 + Math.min(0, by) / -4000); paint() },
      onEnd: (end, canceled) => {
        const speed = v.velocity(end.timeStamp)
        if (!canceled && (t < 0.72 || speed > 0.6)) void api.close(-speed / reach)
        else void travel(1, -speed / reach).then((there) => { if (there) rest() })
      },
    })
  }

  const api = {
    ...s,
    mount(node?: HTMLElement, apply?: () => unknown) { root = node; if (apply) flush = apply },
    setItems(next: ExpandingItem[]) { if (next === s.getState().items) return; const id = s.getState().current?.id; s.set({ items: next ?? [], current: next?.find((x) => x.id === id) ?? next?.[0] }) },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'Stories' }) },
    setOptions(next: Partial<Options>) { opts = { ...opts, onOpenChange: next.onOpenChange ?? opts.onOpenChange } },
    async open(id: string) {
      const item = s.getState().items.find((x) => x.id === id)
      if (!item || s.getState().isOpen) return
      s.set({ isOpen: true, current: item })
      await flush()
      const over = part('overlay')
      if (!over) return
      if (over.showPopover && getComputedStyle(over).position === 'fixed') { over.popover = 'manual'; over.showPopover() }
      window.addEventListener('keydown', onKey, true)
      lock = document.documentElement.style.overflow
      const bar = innerWidth - document.documentElement.clientWidth
      // Only where the scroll bar takes no room: hiding one that does would shift the page.
      if (!bar) document.documentElement.style.overflow = 'hidden'
      t = 0
      measure()
      tile()?.setAttribute('data-away', '')
      paint()
      part('close')?.focus({ preventScroll: true })
      part('hero')?.addEventListener('pointerdown', onDown)
      opts.onOpenChange?.({ item, open: true })
      if (await travel(1)) rest()
    },
    async close(v = 0) {
      const { isOpen, current } = s.getState()
      if (!isOpen || !current || typeof v !== 'number') return
      drag?.()
      const card = part('open'), top = card?.scrollTop ?? 0
      window.removeEventListener('keydown', onKey, true)
      measure()
      paint()
      // From further down the story, the picture is brought back on the way.
      if (card && top) { card.scrollTop = 0; const hero = part('hero'); if (hero) hero.style.marginTop = '0' }
      const there = await travel(0, v)
      if (!there) return
      const back = part('overlay')?.contains(document.activeElement)
      const at = tile()
      s.set({ isOpen: false })
      document.documentElement.style.overflow = lock
      at?.removeAttribute('data-away')
      await flush()
      if (back) at?.focus({ preventScroll: true })
      opts.onOpenChange?.({ item: current, open: false })
    },
    destroy() {
      run?.stop()
      drag?.()
      window.removeEventListener('keydown', onKey, true)
      if (s.getState().isOpen) document.documentElement.style.overflow = lock
      root = undefined
    },
  }
  return api
}
