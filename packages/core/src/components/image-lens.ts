// Image lens: a glass that magnifies what is under the pointer. It trails the hand a little,
// grows when it lands, and the mouse wheel or + and - change how strong it is.
import { store } from '../store'
import { follow, type Follower } from '../follow'
import { clamp } from '../physics'

type Options = { src: string; alt: string; large?: string; zoom?: number; size?: number; onZoomChange?: (e: { zoom: number }) => void }

export function createImageLens(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let hand: Follower<'x' | 'y' | 'k' | 'z'> | undefined
  let box = { w: 1, h: 1 }
  let shown = false
  let zoom = options.zoom ?? 2.4
  const s = store({ src: options.src, alt: options.alt, large: options.large ?? options.src, on: false, zoom, hint: 'Arrow keys move the lens, + and - change its strength.' })
  const lens = () => root?.querySelector<HTMLElement>('[data-slot="image-lens-glass"]') ?? null
  const size = () => opts.size ?? 168
  const paint = (v: Record<'x' | 'y' | 'k' | 'z', number>) => {
    const el = lens()
    if (!el) return
    const d = size()
    el.style.width = el.style.height = `${d}px`
    el.style.transform = `translate(${(v.x - d / 2).toFixed(1)}px, ${(v.y - d / 2).toFixed(1)}px) scale(${v.k.toFixed(3)})`
    el.style.opacity = String(clamp((v.k - 0.5) * 2.6, 0, 1))
    const pic = el.firstElementChild as HTMLElement
    pic.style.width = `${(box.w * v.z).toFixed(1)}px`
    pic.style.height = `${(box.h * v.z).toFixed(1)}px`
    pic.style.transform = `translate(${(d / 2 - v.x * v.z).toFixed(1)}px, ${(d / 2 - v.y * v.z).toFixed(1)}px)`
  }
  const at = (e: PointerEvent) => { const r = root!.getBoundingClientRect(); box = { w: r.width, h: r.height }; return { x: clamp(e.clientX - r.left, 0, r.width), y: clamp(e.clientY - r.top, 0, r.height) } }
  const show = (p: { x: number; y: number }) => {
    if (!shown) { shown = true; hand?.snap({ ...p, k: Math.max(0.5, hand.get('k')) }); s.set({ on: true }) }
    hand?.set({ ...p, k: 1 })
  }
  const hide = () => { if (!shown) return; shown = false; hand?.set({ k: 0.5 }); s.set({ on: false }) }
  const strength = (z: number) => {
    const next = Math.round(clamp(z, 1.4, 8) * 10) / 10
    if (next === zoom) return
    zoom = next
    hand?.set({ z: zoom })
    s.set({ zoom })
    opts.onZoomChange?.({ zoom })
  }
  const onMove = (e: PointerEvent) => { if (e.pointerType !== 'touch' || root?.hasPointerCapture(e.pointerId)) show(at(e)) }
  const onDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { root?.setPointerCapture(e.pointerId); show(at(e)) } }
  const onLeave = (e: PointerEvent) => { if (e.type === 'pointerleave' || e.pointerType === 'touch') { if (root !== document.activeElement || !root?.matches(':focus-visible')) hide() } }
  const onWheel = (e: WheelEvent) => { if (!shown) return; e.preventDefault(); strength(zoom * Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018))) }
  const middle = () => { const r = root!.getBoundingClientRect(); box = { w: r.width, h: r.height }; show({ x: r.width / 2, y: r.height / 2 }) }
  const target = { x: 0, y: 0 }
  const onFocus = () => { if (root?.matches(':focus-visible')) { middle(); target.x = box.w / 2; target.y = box.h / 2 } }
  const onKey = (e: KeyboardEvent) => {
    const by = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key]
    if (by) { target.x = clamp(target.x + by[0] * box.w * 0.06, 0, box.w); target.y = clamp(target.y + by[1] * box.h * 0.06, 0, box.h); show(target) }
    else if (e.key === '+' || e.key === '=') strength(zoom + 0.4)
    else if (e.key === '-') strength(zoom - 0.4)
    else if (e.key === 'Escape') hide()
    else return
    e.preventDefault()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      hand = follow({ x: 0, y: 0, k: 0.5, z: zoom }, paint, matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 55)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('pointerleave', onLeave)
      el.addEventListener('pointerup', onLeave)
      el.addEventListener('pointercancel', onLeave)
      el.addEventListener('wheel', onWheel, { passive: false })
      el.addEventListener('focus', onFocus)
      el.addEventListener('blur', hide)
      el.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onZoomChange: next.onZoomChange ?? opts.onZoomChange } },
    setSrc(src: string) { opts = { ...opts, src }; s.set({ src, large: opts.large ?? src }) },
    setAlt(alt: string) { s.set({ alt }) },
    setLarge(large: string | undefined) { opts = { ...opts, large }; s.set({ large: large ?? opts.src }) },
    setZoom(z: number | undefined) { if (z !== undefined && z !== zoom) { zoom = clamp(z, 1.4, 8); hand?.set({ z: zoom }); s.set({ zoom }) } },
    setSize(size: number | undefined) { opts = { ...opts, size } },
    destroy() {
      hand?.stop()
      for (const [k, f] of [['pointermove', onMove], ['pointerdown', onDown], ['pointerleave', onLeave], ['pointerup', onLeave], ['pointercancel', onLeave], ['wheel', onWheel], ['focus', onFocus], ['blur', hide], ['keydown', onKey]] as const) root?.removeEventListener(k, f as EventListener)
    },
  }
}
