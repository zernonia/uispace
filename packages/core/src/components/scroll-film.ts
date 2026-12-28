// Scroll film: a run of pictures played by scrolling, one frame at a time, with words that come and go
// beside it. A few frames spread over the whole film load first, so it can be scrubbed at once and sharpens
// as the rest arrive. Give it `draw` instead of pictures to paint each moment yourself.
import { store } from '../store'
import { clamp } from '../physics'
import { scrollerOf } from './scroll-stack'

export interface FilmCaption { id: string; at: number; title: string; text?: string }
export type FilmDraw = (ctx: CanvasRenderingContext2D, progress: number, width: number, height: number) => void
type Options = { frames?: string[]; draw?: FilmDraw; captions?: FilmCaption[]; screens?: number; label?: string; onProgress?: (e: { progress: number }) => void }

/** The order to load frames in: ends first, then halves, quarters and so on, so gaps close evenly. */
export function loadOrder(count: number): number[] {
  const seen = new Set<number>(), out: number[] = []
  const take = (i: number) => { if (i >= 0 && i < count && !seen.has(i)) { seen.add(i); out.push(i) } }
  take(0)
  take(count - 1)
  for (let step = Math.max(1, Math.floor(count / 2)); ; step = Math.floor(step / 2)) { for (let i = 0; i < count; i += Math.max(1, step)) take(i); if (step <= 1) return out }
}

export function createScrollFilm(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let canvas: HTMLCanvasElement | null = null
  let from: HTMLElement | Window | undefined
  let pictures: (HTMLImageElement | undefined)[] = []
  let load = 0
  let want = 0
  let at = 0
  let frame = 0
  let drawn = ''
  let sizes: ResizeObserver | undefined
  let sight: IntersectionObserver | undefined
  const captions = () => [...(opts.captions ?? [])].sort((a, b) => a.at - b.at)
  const active = () => captions().filter((c) => c.at <= at + 0.001).at(-1)?.id ?? ''
  const view = () => ({ label: opts.label ?? 'A film you scroll through', captions: captions().map((c) => ({ ...c, text: c.text ?? '', on: c.id === active() })), tall: `${Math.max(1.2, opts.screens ?? 4)}` })
  const s = store(view())
  const paint = () => {
    if (!canvas) return
    const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
    if (!w || !h) return
    const n = opts.frames?.length ?? 0
    let i = Math.round(at * (n - 1))
    if (!opts.draw) { for (let d = 0; d < n; d++) { if (pictures[i - d]) { i -= d; break } if (pictures[i + d]) { i += d; break } } if (!pictures[i]) return }
    const key = `${w}x${h}:${opts.draw ? at.toFixed(5) : i}`
    if (key === drawn) return
    drawn = key
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, w, h)
    if (opts.draw) { ctx.save(); ctx.scale(dpr, dpr); opts.draw(ctx, at, w / dpr, h / dpr); ctx.restore(); return }
    const p = pictures[i]!, k = (getComputedStyle(canvas).objectFit === 'cover' ? Math.max : Math.min)(w / p.naturalWidth, h / p.naturalHeight), [pw, ph] = [p.naturalWidth * k, p.naturalHeight * k]
    ctx.drawImage(p, (w - pw) / 2, (h - ph) / 2, pw, ph)
  }
  const show = () => {
    root?.style.setProperty('--progress', at.toFixed(4))
    paint()
    const on = active()
    if (s.getState().captions.find((c) => c.on)?.id !== (on || undefined)) s.set(view())
  }
  const tick = () => {
    frame = 0
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.22
    at += (want - at) * quick
    if (Math.abs(want - at) < 0.0006) at = want
    show()
    if (at !== want) frame = requestAnimationFrame(tick)
  }
  const read = () => {
    if (!root || !from) return
    const r = root.getBoundingClientRect(), v = from instanceof HTMLElement ? from.getBoundingClientRect() : { top: 0, height: innerHeight }
    const stage = root.querySelector<HTMLElement>('[data-slot="scroll-film-stage"]')!, run = r.height - stage.offsetHeight
    const next = run > 0 ? clamp((v.top - r.top) / run, 0, 1) : 0
    if (next !== want) { want = next; opts.onProgress?.({ progress: want }) }
    if (at !== want) frame ||= requestAnimationFrame(tick)
  }
  const fetchAll = () => {
    const mine = ++load, list = opts.frames ?? [], order = loadOrder(list.length)
    pictures = new Array(list.length)
    const next = () => {
      const i = order.shift()
      if (i === undefined || mine !== load) return
      const p = new Image()
      p.decoding = 'async'
      p.src = list[i]
      p.decode().then(() => { if (mine === load) { pictures[i] = p; root?.setAttribute('data-ready', ''); paint() } }).catch(() => {}).finally(next)
    }
    for (let k = 0; k < 6; k++) next()
  }
  const start = () => {
    if (!root) return
    sight?.disconnect()
    // The pictures are fetched when the film is a screen away, not before.
    sight = new IntersectionObserver((seen) => { if (!seen.at(-1)?.isIntersecting) return; sight?.disconnect(); if (opts.draw) root?.setAttribute('data-ready', ''); else fetchAll() }, { rootMargin: '100% 0px' })
    sight.observe(root)
  }
  return {
    ...s,
    mount(node?: HTMLElement) {
      root = node
      canvas = node?.querySelector('canvas') ?? null
      if (!root) return
      from = scrollerOf(root)
      from.addEventListener('scroll', read, { passive: true })
      sizes = new ResizeObserver(() => { drawn = ''; read(); paint() })
      sizes.observe(root)
      if (canvas) sizes.observe(canvas)
      start()
      read()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onProgress: next.onProgress ?? opts.onProgress } },
    setFrames(frames?: string[]) { if (frames === opts.frames) return; opts = { ...opts, frames }; drawn = ''; if (root) start() },
    setDraw(draw?: FilmDraw) { if (draw === opts.draw) return; opts = { ...opts, draw }; drawn = ''; if (root) { start(); paint() } },
    setCaptions(list?: FilmCaption[]) { if (list === opts.captions) return; opts = { ...opts, captions: list }; s.set(view()) },
    setScreens(screens?: number) { opts = { ...opts, screens }; s.set(view()) },
    setLabel(label?: string) { opts = { ...opts, label }; s.set(view()) },
    destroy() {
      load++
      cancelAnimationFrame(frame)
      frame = 0
      from?.removeEventListener('scroll', read)
      sizes?.disconnect()
      sight?.disconnect()
      root = undefined
      canvas = null
      pictures = []
    },
  }
}
