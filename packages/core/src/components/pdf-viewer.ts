// PDF viewer on pdf.js: pages, thumbnails, zoom and search, with text you can select. Pages are drawn
// as they come near and let go once they are far. pdf.js is an optional peer, loaded on first use.
import type { PDFDocumentLoadingTask, PDFDocumentProxy, PDFPageProxy, RenderTask } from 'pdfjs-dist'
import { store } from '../store'
import { clamp } from '../physics'

type Options = { src: string | Uint8Array | ArrayBuffer; name?: string; page?: number; height?: number; thumbnails?: boolean; worker?: string; onPageChange?: (e: { page: number; pages: number }) => void; onLoad?: (e: { pages: number; title: string }) => void }
type Hit = { page: number; from: number; to: number }
type Sheet = { w: number; h: number }
type PdfJs = typeof import('pdfjs-dist')

let lib: Promise<PdfJs> | undefined
/** pdf.js, once. Its worker runs beside the page when `worker` gives its address, else in the page. */
const pdfjs = (worker?: string) => (lib ??= (async () => {
  const js = await import('pdfjs-dist')
  if (worker) js.GlobalWorkerOptions.workerSrc = worker
  // @ts-expect-error The worker has no types; importing it is all pdf.js needs to run without one.
  else (globalThis as Record<string, unknown>).pdfjsWorker ??= await import('pdfjs-dist/build/pdf.worker.min.mjs')
  return js
})())

const STEPS = [0.25, 0.5, 0.67, 0.8, 1, 1.25, 1.5, 2, 3, 4]
const THUMB = 104

export function createPdfViewer(options: Options) {
  let opts = options
  let root: HTMLElement | undefined, js: PdfJs | undefined, doc: PDFDocumentProxy | undefined, task: PDFDocumentLoadingTask | undefined, off: (() => void)[] = []
  let sheets: Sheet[] = [], page = options.page ?? 1, scale = 1, fitted = true, side = options.thumbnails !== false, status: 'loading' | 'ready' | 'failed' = 'loading', title = '', pixels = 1
  let query = '', hits: Hit[] = [], hit = 0, finding = false, texts: string[] | null = null, search = 0, load = 0
  const drawn = new Map<number, { scale: number; task?: RenderTask; proxy: PDFPageProxy }>(), thumbs = new Set<number>()
  const view = () => ({
    status, label: opts.name ?? (title || 'Document'), height: opts.height ? `${opts.height}px` : undefined,
    pages: sheets.map((p, i) => ({ n: i + 1, id: `page-${i + 1}`, w: `${Math.floor(p.w * scale)}px`, h: `${Math.floor(p.h * scale)}px`, label: `Page ${i + 1}` })),
    thumbs: side ? sheets.map((p, i) => ({ n: i + 1, id: `thumb-${i + 1}`, ratio: `${p.w} / ${p.h}`, on: i + 1 === page, label: `Page ${i + 1}`, found: hits.filter((x) => x.page === i + 1).length })) : [],
    side, total: sheets.length, page, percent: `${Math.round(scale * 100)}%`, fitted, canIn: scale < STEPS.at(-1)! - 0.01, canOut: scale > STEPS[0] + 0.01, first: page <= 1, last: page >= sheets.length,
    finding, found: query ? (hits.length ? `${hit + 1} of ${hits.length}` : search ? 'Looking…' : 'Not found') : '', hasHits: hits.length > 0, message: status === 'failed' ? 'This document could not be opened.' : 'Opening the document…',
  })
  const s = store(view())
  const refresh = () => s.set(view())
  const box = () => root?.querySelector<HTMLElement>('[data-slot="pdf-viewer-view"]') ?? null
  const sheet = (n: number) => root?.querySelector<HTMLElement>(`[data-slot="pdf-viewer-page"][data-n="${n}"]`) ?? null
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const fit = () => { const b = box(); return b && sheets.length ? clamp((b.clientWidth - 32) / Math.max(...sheets.map((p) => p.w)), 0.2, 1.3) : 1 }

  /** Marks the finds on a page that has its text. */
  const mark = (n: number) => {
    const el = sheet(n), layer = el?.querySelector<HTMLElement>('[data-slot="pdf-viewer-text"]'), marks = el?.querySelector<HTMLElement>('[data-slot="pdf-viewer-marks"]')
    if (!el || !layer || !marks) return
    marks.replaceChildren()
    const mine = hits.map((x, i) => ({ ...x, i })).filter((x) => x.page === n)
    if (!mine.length) return
    // The text layer holds the same strings, in the same order, as the text we searched.
    const nodes: { node: Text; a: number; b: number }[] = []
    let k = 0
    for (const w = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT); w.nextNode(); ) { const t = w.currentNode as Text; nodes.push({ node: t, a: k, b: k + t.length }); k += t.length }
    const at = el.getBoundingClientRect()
    for (const m of mine) {
      const a = nodes.find((x) => m.from < x.b), b = nodes.find((x) => m.to <= x.b)
      if (!a || !b) continue
      const r = document.createRange()
      r.setStart(a.node, clamp(m.from - a.a, 0, a.node.length))
      r.setEnd(b.node, clamp(m.to - b.a, 0, b.node.length))
      for (const c of r.getClientRects()) {
        const i = document.createElement('i')
        if (m.i === hit) i.dataset.on = ''
        Object.assign(i.style, { left: `${c.left - at.left - 1}px`, top: `${c.top - at.top - 1}px`, width: `${c.width + 2}px`, height: `${c.height + 2}px` })
        marks.append(i)
      }
    }
  }
  const drop = (n: number) => {
    const d = drawn.get(n)
    if (!d) return
    d.task?.cancel()
    drawn.delete(n)
    const el = sheet(n), cv = el?.querySelector('canvas')
    if (cv) cv.width = cv.height = 0
    el?.querySelector('[data-slot="pdf-viewer-text"]')?.replaceChildren()
    el?.removeAttribute('data-drawn')
  }
  const draw = async (n: number) => {
    const el = sheet(n), was = drawn.get(n), d0 = doc
    if (!el || !d0 || !js || was?.scale === scale) return
    was?.task?.cancel()
    const at = scale, proxy = was?.proxy ?? (await d0.getPage(n))
    if (doc !== d0 || at !== scale || !sheet(n)) return
    const entry: { scale: number; task?: RenderTask; proxy: PDFPageProxy } = { scale: at, proxy }
    drawn.set(n, entry)
    const vp = proxy.getViewport({ scale: at }), cv = el.querySelector('canvas')!, layer = el.querySelector<HTMLElement>('[data-slot="pdf-viewer-text"]')!
    // Drawn on a spare canvas and put in at once, so a zoom never blinks to white.
    const spare = document.createElement('canvas')
    spare.width = Math.floor(vp.width * pixels)
    spare.height = Math.floor(vp.height * pixels)
    entry.task = proxy.render({ canvas: spare, canvasContext: spare.getContext('2d')!, viewport: vp, transform: pixels === 1 ? undefined : [pixels, 0, 0, pixels, 0, 0] })
    try { await entry.task.promise } catch { return }
    if (drawn.get(n) !== entry) return
    cv.width = spare.width
    cv.height = spare.height
    cv.getContext('2d')!.drawImage(spare, 0, 0)
    el.dataset.drawn = ''
    layer.replaceChildren()
    layer.style.setProperty('--total-scale-factor', String(at))
    layer.style.setProperty('--scale-factor', String(at))
    const text = new js.TextLayer({ textContentSource: proxy.streamTextContent(), container: layer, viewport: vp })
    try { await text.render() } catch { return }
    if (drawn.get(n) === entry) mark(n)
  }
  const drawThumb = async (n: number) => {
    const el = root?.querySelector<HTMLElement>(`[data-slot="pdf-viewer-thumb"][data-n="${n}"] canvas`) as HTMLCanvasElement | null, d0 = doc
    if (!el || !d0 || thumbs.has(n)) return
    thumbs.add(n)
    const p = await d0.getPage(n), vp = p.getViewport({ scale: (THUMB * Math.min(2, pixels)) / sheets[n - 1].w }), spare = document.createElement('canvas')
    spare.width = Math.ceil(vp.width)
    spare.height = Math.ceil(vp.height)
    try { await p.render({ canvas: spare, canvasContext: spare.getContext('2d')!, viewport: vp }).promise } catch { thumbs.delete(n); return }
    if (doc !== d0 || !el.isConnected) { thumbs.delete(n); return }
    el.width = spare.width
    el.height = spare.height
    el.getContext('2d')!.drawImage(spare, 0, 0)
  }
  let frame = 0
  /** Which page is being read, and which are near enough to draw. */
  const look = () => {
    frame = 0
    const b = box()
    if (!b || status !== 'ready') return
    const r = b.getBoundingClientRect(), mid = r.top + Math.min(r.height * 0.4, 260)
    let now = page, best = Infinity
    for (const el of b.querySelectorAll<HTMLElement>('[data-slot="pdf-viewer-page"]')) {
      const n = Number(el.dataset.n), q = el.getBoundingClientRect(), away = q.top > r.bottom ? q.top - r.bottom : q.bottom < r.top ? r.top - q.bottom : 0
      const d = mid < q.top ? q.top - mid : mid > q.bottom ? mid - q.bottom : 0
      if (d < best) { best = d; now = n }
      if (away < r.height * 0.8) void draw(n)
      else if (away > r.height * 3) drop(n)
    }
    const list = root!.querySelector<HTMLElement>('[data-slot="pdf-viewer-thumbs"]')
    if (list) { const t = list.getBoundingClientRect(); for (const el of list.querySelectorAll<HTMLElement>('[data-slot="pdf-viewer-thumb"]')) { const q = el.getBoundingClientRect(); if (q.bottom > t.top - 300 && q.top < t.bottom + 300) void drawThumb(Number(el.dataset.n)) } }
    if (now !== page) {
      page = now
      refresh()
      field()
      const on = list?.querySelector<HTMLElement>(`[data-n="${page}"]`)
      if (on && list) { const t = on.offsetTop - list.clientHeight / 2 + on.offsetHeight / 2; list.scrollTo({ top: t, behavior: calm() ? 'auto' : 'smooth' }) }
      opts.onPageChange?.({ page, pages: sheets.length })
    }
  }
  const soon = () => { frame ||= requestAnimationFrame(look) }
  const field = () => { const f = root?.querySelector<HTMLInputElement>('[data-slot="pdf-viewer-number"]'); if (f && document.activeElement !== f) f.value = String(page) }
  /** Keeps the same place in view while the pages change size. */
  const resize = (next: number, keep = 0.3) => {
    const b = box(), to = clamp(next, STEPS[0], STEPS.at(-1)!)
    if (Math.abs(to - scale) < 0.001) return
    if (b && b.scrollTop < 20) keep = 0
    const el = sheet(page), r = el && b ? (b.getBoundingClientRect().top + b.clientHeight * keep - el.getBoundingClientRect().top) / el.offsetHeight : 0
    scale = to
    refresh()
    requestAnimationFrame(() => { const e2 = sheet(page); if (b && e2) b.scrollTop = e2.offsetTop + r * e2.offsetHeight - b.clientHeight * keep; soon() })
  }
  const go = (n: number, smooth = true) => {
    const b = box(), el = sheet(clamp(Math.round(n), 1, sheets.length))
    if (b && el) b.scrollTo({ top: el.offsetTop - 16, behavior: smooth && !calm() && Math.abs(n - page) < 4 ? 'smooth' : 'auto' })
    soon()
  }
  const show = () => {
    const h = hits[hit], b = box()
    refresh()
    for (const n of drawn.keys()) mark(n)
    if (!h || !b) return
    const reach = (tries: number) => {
      const on = sheet(h.page)?.querySelector<HTMLElement>('[data-slot="pdf-viewer-marks"] [data-on]')
      if (on) { const r = on.getBoundingClientRect(), v = b.getBoundingClientRect(); if (r.top < v.top + 40 || r.bottom > v.bottom - 40) b.scrollBy({ top: r.top - v.top - v.height * 0.35, behavior: calm() ? 'auto' : 'smooth' }) }
      else if (tries) setTimeout(() => { if (hits[hit] === h) reach(tries - 1) }, 90)
    }
    if (!sheet(h.page)?.querySelector('[data-on]')) go(h.page, false)
    reach(30)
  }
  const open = async () => {
    const mine = ++load
    status = 'loading'
    sheets = []
    hits = []
    texts = null
    for (const n of [...drawn.keys()]) drop(n)
    thumbs.clear()
    refresh()
    try {
      js = await pdfjs(opts.worker)
      if (mine !== load || !root) return
      const src = opts.src
      // pdf.js takes over the bytes it is given, so it gets a copy.
      task = js.getDocument({ ...(typeof src === 'string' ? { url: src } : { data: new Uint8Array(src instanceof Uint8Array ? src : new Uint8Array(src)) }), verbosity: 0 })
      const d = await task.promise
      if (mine !== load || !root) { void d.loadingTask.destroy(); return }
      doc = d
      const [one, meta] = await Promise.all([d.getPage(1), d.getMetadata().catch(() => null)]), v = one.getViewport({ scale: 1 })
      title = String((meta?.info as { Title?: string } | undefined)?.Title ?? '')
      sheets = Array.from({ length: d.numPages }, () => ({ w: v.width, h: v.height }))
      status = 'ready'
      page = clamp(opts.page ?? 1, 1, d.numPages)
      if (fitted) scale = fit()
      refresh()
      requestAnimationFrame(() => { field(); if (page > 1) go(page, false); soon() })
      opts.onLoad?.({ pages: d.numPages, title })
      // Pages may differ in size: put right as they are read.
      for (let n = 2; n <= d.numPages && mine === load; n++) { const q = (await d.getPage(n)).getViewport({ scale: 1 }); if (Math.abs(q.width - sheets[n - 1].w) > 0.5 || Math.abs(q.height - sheets[n - 1].h) > 0.5) { sheets = sheets.map((x, i) => (i === n - 1 ? { w: q.width, h: q.height } : x)); refresh() } }
    } catch { if (mine === load && root) { status = 'failed'; refresh() } }
  }
  const api = {
    ...s,
    /** Go to a page. */
    goTo(n: number) { go(Number(n) || 1) },
    turn(by: number) { go(page + by) },
    /** Closer or further: pass 1 or -1. */
    zoom(by: number) { fitted = false; const next = by > 0 ? STEPS.find((x) => x > scale + 0.01) : [...STEPS].reverse().find((x) => x < scale - 0.01); if (next) resize(next); refresh() },
    /** As wide as the frame. */
    fitWidth() { fitted = true; resize(fit()); refresh() },
    toggleThumbnails() { side = !side; thumbs.clear(); refresh(); requestAnimationFrame(() => { if (fitted) resize(fit()); soon() }) },
    toggleSearch() { finding = !finding; if (!finding) void api.find(''); refresh(); if (finding) requestAnimationFrame(() => requestAnimationFrame(() => { const f = root?.querySelector<HTMLInputElement>('[data-slot="pdf-viewer-find"]'); f?.focus(); f?.select() })) },
    /** Find words in the whole document. */
    async find(text: string) {
      query = text.trim()
      const mine = ++search, d = doc
      hits = []
      hit = 0
      if (!query || !d) { search = 0; show(); return }
      refresh()
      if (!texts) { const all: string[] = []; for (let n = 1; n <= d.numPages; n++) all.push((await (await d.getPage(n)).getTextContent()).items.map((i) => ('str' in i ? i.str : '')).join('')); if (doc !== d) return; texts = all }
      if (mine !== search) return
      const q = query.toLocaleLowerCase()
      texts.forEach((t, i) => { const low = t.toLocaleLowerCase(); for (let k = low.indexOf(q); k >= 0; k = low.indexOf(q, k + q.length)) hits.push({ page: i + 1, from: k, to: k + q.length }) })
      // Start from the page being read.
      hit = Math.max(0, hits.findIndex((x) => x.page >= page))
      search = 0
      show()
    },
    next(by = 1) { if (hits.length) { hit = (hit + by + hits.length) % hits.length; show() } },
    async download() {
      if (!doc) return
      const url = URL.createObjectURL(new Blob([(await doc.getData()) as BlobPart], { type: 'application/pdf' })), a = document.createElement('a')
      a.href = url
      a.download = `${(opts.name ?? (title || 'document')).replace(/\.pdf$/i, '')}.pdf`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 4000)
    },
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      pixels = Math.min(2, devicePixelRatio || 1)
      const b = box()!
      let w0 = b.clientWidth
      const ro = new ResizeObserver(() => { if (Math.abs(b.clientWidth - w0) < 1) return; w0 = b.clientWidth; if (fitted && sheets.length) { resize(fit(), 0); refresh() } else soon() })
      ro.observe(b)
      let wait = 0
      const onInput = (e: Event) => { const f = e.target as HTMLInputElement; if (f.dataset.slot === 'pdf-viewer-find') { clearTimeout(wait); wait = window.setTimeout(() => void api.find(f.value), 160) } }
      const onChange = (e: Event) => { const f = e.target as HTMLInputElement; if (f.dataset.slot === 'pdf-viewer-number') { const n = Number(f.value); if (n) go(n, false); f.value = String(clamp(Math.round(n) || page, 1, Math.max(1, sheets.length))) } }
      const onKey = (e: KeyboardEvent) => {
        const f = e.target as HTMLInputElement
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') { e.preventDefault(); if (!finding) api.toggleSearch(); else { const i = el.querySelector<HTMLInputElement>('[data-slot="pdf-viewer-find"]'); i?.focus(); i?.select() } return }
        if (f.dataset?.slot === 'pdf-viewer-find') { if (e.key === 'Enter') { e.preventDefault(); if (f.value.trim() !== query) { clearTimeout(wait); void api.find(f.value) } else api.next(e.shiftKey ? -1 : 1) } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); api.toggleSearch(); b.focus() } return }
        if (f !== b) return
        if (e.key === '+' || e.key === '=') api.zoom(1)
        else if (e.key === '-') api.zoom(-1)
        else if (e.key === '0') api.fitWidth()
        else if (e.key === 'ArrowRight') api.turn(1)
        else if (e.key === 'ArrowLeft') api.turn(-1)
        else if (e.key === 'Home') go(1, false)
        else if (e.key === 'End') go(sheets.length, false)
        else return
        e.preventDefault()
      }
      const onWheel = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); fitted = false; resize(scale * Math.exp(-e.deltaY * 0.004)); refresh() }
      const on: [string, (e: never) => void, AddEventListenerOptions?][] = [['input', onInput], ['change', onChange], ['keydown', onKey], ['scroll', soon, { capture: true, passive: true }], ['wheel', onWheel, { passive: false }]]
      for (const [k, f, o] of on) el.addEventListener(k, f as EventListener, o)
      off = [() => ro.disconnect(), () => clearTimeout(wait), () => { for (const [k, f, o] of on) el.removeEventListener(k, f as EventListener, o) }]
      if (opts.src) void open()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onPageChange: next.onPageChange ?? opts.onPageChange, onLoad: next.onLoad ?? opts.onLoad } },
    setSrc(src: Options['src']) { if (src === opts.src) return; opts = { ...opts, src }; if (root && src) { void doc?.loadingTask.destroy(); doc = undefined; void open() } },
    setName(name?: string) { opts = { ...opts, name }; refresh() },
    setPage(n?: number) { opts = { ...opts, page: n }; if (n && n !== page && status === 'ready') go(n) },
    setHeight(height?: number) { opts = { ...opts, height }; refresh() },
    setThumbnails(on?: boolean) { opts = { ...opts, thumbnails: on }; if (side !== (on !== false)) api.toggleThumbnails() },
    setWorker(worker?: string) { opts = { ...opts, worker } },
    destroy() { load++; search = 0; cancelAnimationFrame(frame); off.forEach((f) => f()); off = []; for (const d of drawn.values()) d.task?.cancel(); drawn.clear(); void (doc?.loadingTask ?? task)?.destroy(); doc = undefined; root = undefined },
  }
  return api
}
