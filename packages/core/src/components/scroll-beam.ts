// Scroll beam: a line of light that draws itself down the page as you read, lighting each stop as
// it passes. It bends to reach every stop, wherever they end up.
import { store } from '../store'
import { follow, type Follower } from '../follow'
import { scrollerOf } from './scroll-stack'

export interface BeamStop { id: string; title: string; text?: string; image?: string; label?: string }
type Options = { stops: BeamStop[]; at?: number; label?: string; onReach?: (e: { id: string; index: number }) => void }

export function createScrollBeam(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let from: HTMLElement | Window | undefined
  let sizes: ResizeObserver | undefined
  let light: Follower<'y'> | undefined
  let marks: number[] = []
  let lit = -1
  const view = (stops: BeamStop[]) => (stops ?? []).map((x, i) => ({ id: x.id, title: x.title, text: x.text ?? '', image: x.image ?? '', label: x.label ?? '', i, on: i <= lit }))
  const s = store({ stops: view(options.stops), d: '', height: 1, label: options.label ?? 'Steps' })
  const q = <T extends Element>(slot: string) => root?.querySelector<T>(`[data-slot="${slot}"]`) ?? null
  // The path goes through the centre of every dot, swinging out between them.
  const shape = () => {
    if (!root) return
    const box = root.getBoundingClientRect()
    const dots = [...root.querySelectorAll<HTMLElement>('[data-slot="scroll-beam-dot"]')]
    const x = 20
    marks = dots.map((d) => { const r = d.getBoundingClientRect(); return r.top - box.top + r.height / 2 })
    let d = `M${x} 0`
    let y = 0
    marks.forEach((m, i) => {
      const bend = i ? (i % 2 ? 13 : -13) : 0
      d += `C${x + bend} ${(y + (m - y) * 0.35).toFixed(1)} ${x + bend} ${(y + (m - y) * 0.65).toFixed(1)} ${x} ${m.toFixed(1)}`
      y = m
    })
    d += `L${x} ${box.height.toFixed(1)}`
    s.set({ d, height: Math.max(1, Math.round(box.height)) })
    requestAnimationFrame(() => { light?.set({ y: target() }); draw(light?.get('y') ?? 0) })
  }
  const target = () => {
    if (!root) return 0
    const r = root.getBoundingClientRect()
    const top = from instanceof Window || !from ? 0 : from.getBoundingClientRect().top
    const h = from instanceof Window || !from ? innerHeight : from.clientHeight
    const scroller = from instanceof Window || !from ? document.scrollingElement! : from
    // At the very end of the scroll everything is lit, however short the last stop is.
    if (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 2 && scroller.scrollTop > 0) return r.height
    return Math.min(r.height, Math.max(0, top + h * (opts.at ?? 0.55) - r.top))
  }
  const draw = (y: number) => {
    const path = q<SVGPathElement>('scroll-beam-light')
    if (!path || !s.getState().d) return
    const all = path.getTotalLength()
    // Down the page to along the path: the path only grows downwards, so halve the gap a few times.
    let lo = 0
    let hi = all
    for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (path.getPointAtLength(m).y < y) lo = m; else hi = m }
    path.style.strokeDasharray = `${lo.toFixed(1)} ${(all + 10).toFixed(1)}`
    const p = path.getPointAtLength(lo)
    const head = q<SVGElement>('scroll-beam-head')
    head?.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`)
    head?.toggleAttribute('data-show', lo > 2 && lo < all - 2)
    let now = -1
    marks.forEach((m, i) => { if (y >= m - 2) now = i })
    if (now === lit) return
    const was = lit
    lit = now
    s.set({ stops: view(opts.stops) })
    if (now > was) opts.onReach?.({ id: opts.stops[now].id, index: now })
  }
  const onScroll = () => light?.set({ y: target() })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      from = scrollerOf(el)
      light = follow({ y: 0 }, (v) => draw(v.y), matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 110)
      from.addEventListener('scroll', onScroll, { passive: true })
      sizes = new ResizeObserver(shape)
      sizes.observe(el)
      shape()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onReach: next.onReach ?? opts.onReach } },
    setStops(stops: BeamStop[]) { opts = { ...opts, stops: stops ?? [] }; s.set({ stops: view(stops) }); requestAnimationFrame(shape) },
    setAt(at: number | undefined) { opts = { ...opts, at }; onScroll() },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'Steps' }) },
    destroy() { light?.stop(); sizes?.disconnect(); from?.removeEventListener('scroll', onScroll) },
  }
}
