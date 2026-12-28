// Photo editor: crop, straighten, filters, colour, drawing and hiding, all in the browser. What you do is
// kept as a small list of edits (photo-render.ts), so it can be undone, saved and opened again, and the
// file is only made when you press Done.
import { bindDrag } from '@ui-sdk/core'
import { clamp, spring, type SpringRun } from '../physics'
import { store } from '../store'
import { PHOTO_FILTERS, coverOf, drawMarks, drawVignette, layPhoto, noEdits, photoMatrix, renderPhoto, sheetOf, sizeOf, textBox, tint, type PhotoAdjust, type PhotoEdits, type PhotoLayer, type PhotoMark, type PhotoTool } from './photo-render'

export type { PhotoAdjust, PhotoEdits, PhotoMark, PhotoTool } from './photo-render'
export { noEdits, renderPhoto } from './photo-render'
export type PhotoTab = 'crop' | 'filter' | 'adjust' | 'draw'
export interface PhotoResult { blob: Blob; width: number; height: number; edits: PhotoEdits }
export interface PhotoAspect { label: string; value: number }
export interface PhotoWords {
  editor: string; undo: string; redo: string; reset: string; cancel: string; done: string; saving: string; tools: string; opening: string; failed: string; photo: string; stage: string; cropStage: string
  crop: string; filter: string; adjust: string; draw: string; straighten: string; turn: string; mirror: string; shape: string; free: string; original: string
  topLeft: string; topRight: string; bottomRight: string; bottomLeft: string; top: string; right: string; bottom: string; left: string
  none: string; vivid: string; gold: string; coast: string; chalk: string; plum: string; print: string; mono: string; ink: string
  change: string; brightness: string; contrast: string; colour: string; warmth: string; fade: string; vignette: string
  tool: string; move: string; pen: string; arrow: string; box: string; oval: string; text: string; hide: string; words: string; color: string; hideHint: string; fill: string; copy: string; remove: string; size: string; rotate: string; arrowStart: string; arrowEnd: string; noFile: string
}
const WORDS: PhotoWords = {
  editor: 'Photo editor', undo: 'Undo', redo: 'Redo', reset: 'Reset', cancel: 'Cancel', done: 'Done', saving: 'Saving…', tools: 'Tools', opening: 'Opening…', failed: 'This photo couldn’t be opened', photo: 'The photo being edited', stage: 'Photo', cropStage: 'Crop: arrow keys move it',
  crop: 'Crop', filter: 'Filter', adjust: 'Adjust', draw: 'Draw', straighten: 'Straighten', turn: 'Turn left', mirror: 'Mirror', shape: 'Shape', free: 'Free', original: 'Original',
  topLeft: 'Top left corner', topRight: 'Top right corner', bottomRight: 'Bottom right corner', bottomLeft: 'Bottom left corner', top: 'Top edge', right: 'Right edge', bottom: 'Bottom edge', left: 'Left edge',
  none: 'Original', vivid: 'Vivid', gold: 'Gold', coast: 'Coast', chalk: 'Chalk', plum: 'Plum', print: 'Print', mono: 'Mono', ink: 'Ink',
  change: 'What to change', brightness: 'Light', contrast: 'Contrast', colour: 'Colour', warmth: 'Warmth', fade: 'Fade', vignette: 'Corners',
  tool: 'Tool', move: 'Move', pen: 'Pen', arrow: 'Arrow', box: 'Box', oval: 'Oval', text: 'Text', hide: 'Hide', words: 'Words', color: 'Colour', hideHint: 'Draw over what shouldn’t be seen. It is gone from the file, not covered.', fill: 'Filled in', copy: 'Duplicate', remove: 'Delete', size: 'Size', rotate: 'Turn', arrowStart: 'Start of the arrow', arrowEnd: 'Point of the arrow', noFile: 'This browser couldn’t make the file',
}
type Options = {
  image: string
  alt?: string
  edits?: PhotoEdits
  tabs?: PhotoTab[]
  tab?: PhotoTab
  aspects?: PhotoAspect[]
  colors?: string[]
  type?: 'image/jpeg' | 'image/png' | 'image/webp'
  quality?: number
  maxSize?: number
  doneLabel?: string
  closable?: boolean
  round?: boolean
  words?: Partial<PhotoWords>
  onSave?: (e: PhotoResult) => void
  onCancel?: (e: { edits: PhotoEdits }) => void
  onEdit?: (e: { edits: PhotoEdits }) => void
}
type Rect = { x: number; y: number; w: number; h: number }
type View = { x: number; y: number; k: number }

const TABS: PhotoTab[] = ['crop', 'filter', 'adjust', 'draw']
const ADJUST: PhotoAdjust[] = ['brightness', 'contrast', 'colour', 'warmth', 'fade', 'vignette']
const ASPECTS: PhotoAspect[] = [{ label: '1:1', value: 1 }, { label: '4:5', value: 0.8 }, { label: '3:2', value: 1.5 }, { label: '16:9', value: 16 / 9 }]
const COLORS = ['#e5484d', '#ffb224', '#30a46c', '#0091ff', '#ffffff', '#1c1d22']
const SIZES = { pen: 0.008, arrow: 0.01, box: 0.007, oval: 0.007, text: 0.045, hide: 0 }
let made = 0

export function createPhotoEditor(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let canvas: HTMLCanvasElement | null = null
  let stage: HTMLElement | null = null
  let photo: HTMLImageElement | undefined
  let loading = 0
  let failed = false
  let saving = false
  let past: PhotoEdits[] = [options.edits ?? noEdits()]
  let at = 0
  let edits = past[0]
  // What a run of small changes belongs to: one drag of a slider is one step back.
  let last = ''
  let tab: PhotoTab = options.tab ?? options.tabs?.[0] ?? 'crop'
  let aspect = 'free'
  let adjusting: PhotoAdjust = 'brightness'
  let tool: PhotoTool | 'move' = 'move'
  let color = ''
  let picked = ''
  let drawing: PhotoMark | null = null
  let whole: PhotoLayer | undefined
  let close: { raw: ImageData; layer: PhotoLayer; key: string } | undefined
  let view: View = { x: 0.5, y: 0.5, k: 1 }
  let zoom = 1
  let pan = { x: 0, y: 0 }
  let shown: Rect | null = null
  let run: SpringRun | undefined
  let spin: SpringRun | undefined
  let frame = 0
  let stopDrag: (() => void) | undefined
  let sizes: ResizeObserver | undefined

  const tabs = () => (opts.tabs?.length ? opts.tabs : TABS)
  const colors = () => opts.colors ?? COLORS
  const ink = () => color || colors()[0]
  const sheet = (e = edits) => (photo ? sheetOf(sizeOf(photo), e.turn) : { w: 1, h: 0.7 })
  const cropOf = (e = edits): Rect => e.crop ?? { x: 0, y: 0, ...sheet(e) }
  const w = (): PhotoWords => ({ ...WORDS, ...opts.words })
  const mark = () => edits.marks.find((m) => m.id === picked)
  const view_ = () => {
    const m = mark(), a = edits.adjust[adjusting] ?? 0, words = w()
    return {
      words, round: !!opts.round,
      alt: opts.alt ?? words.photo, ready: !!photo, failed, busy: saving, tab, tabs: tabs().map((id) => ({ id, label: words[id] })), many: tabs().length > 1,
      canUndo: at > 0, canRedo: at < past.length - 1, changed: at > 0 || past.length > 1, closable: !!opts.closable, done: saving ? words.saving : (opts.doneLabel ?? words.done),
      aspect, aspects: [{ id: 'free', label: words.free }, { id: 'own', label: words.original }, ...(opts.aspects ?? ASPECTS).map((x) => ({ id: x.label, label: x.label }))], tilt: Math.round(edits.tilt * 10) / 10,
      filter: edits.filter, filters: PHOTO_FILTERS.map(({ id, label }) => ({ id, label: words[id as 'mono'] ?? label })),
      adjusting, amount: a, amountLabel: words[adjusting], adjusts: ADJUST.map((id) => ({ id, label: words[id], on: !!edits.adjust[id] })),
      tool, colors: colors(), color: m?.color ?? ink(), picked: m?.kind ?? '', hasPick: !!m, isText: m?.kind === 'text', canFill: !!m && ['box', 'oval', 'hide'].includes(m.kind), filled: !!m?.fill, canColor: tab === 'draw' && tool !== 'hide' && !(m?.kind === 'hide' && !m.fill), ends: !!m && m.kind === 'arrow', boxy: !!m && !m.points,
      cropping: tab === 'crop', live: '',
    }
  }
  const s = store(view_())
  const refresh = () => { s.set(view_()); draw(); requestAnimationFrame(thumbs) }

  /** Where the camera should be: over the whole sheet to crop it, else over what is kept. */
  const goal = (): View => {
    if (!stage || !photo) return view
    const r = tab === 'crop' ? { x: 0, y: 0, ...sheet() } : cropOf(), pad = tab === 'crop' ? 30 : 14
    const k = Math.min((stage.clientWidth - 2 * pad) / r.w, (stage.clientHeight - 2 * pad) / r.h) * zoom
    return { x: r.x + r.w / 2 + pan.x, y: r.y + r.h / 2 + pan.y, k: Math.max(1, k) }
  }
  const travel = (crop?: Rect) => {
    run?.stop()
    const from = view, to = goal(), was = shown ?? cropOf(), end = crop
    if (crop) shown = was
    const mine = spring(0, 1, 0, (t) => {
      view = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, k: from.k * Math.pow(to.k / from.k, t) }
      if (end) shown = { x: was.x + (end.x - was.x) * t, y: was.y + (end.y - was.y) * t, w: was.w + (end.w - was.w) * t, h: was.h + (end.h - was.h) * t }
      paint()
    }, { response: 0.42, damping: 0.9, el: root })
    run = mine
    void mine.done.then(() => { if (run !== mine) return; run = undefined; shown = null; view = goal(); draw() })
  }
  const jump = () => { run?.stop(); run = undefined; shown = null; view = goal(); draw() }

  const layers = () => {
    if (!photo || !stage) return
    const dpr = Math.min(2, devicePixelRatio || 1), turned = `${edits.turn}:${edits.flip}:${edits.tilt}`, colour = JSON.stringify([edits.filter, edits.adjust])
    const make = (part: Rect, k: number, key: string) => {
      const layer = layPhoto(photo!, edits, part, k)
      return { raw: layer.canvas.getContext('2d')!.getImageData(0, 0, layer.canvas.width, layer.canvas.height), layer, key }
    }
    const paintOn = (raw: ImageData, layer: PhotoLayer) => layer.canvas.getContext('2d')!.putImageData(tint(new ImageData(new Uint8ClampedArray(raw.data), raw.width, raw.height), photoMatrix(edits)), 0, 0)
    // Only as many pixels as the stage can show, so a slider stays quick on a large photo.
    const part = tab === 'crop' ? { x: 0, y: 0, ...sheet() } : cropOf(), nat = Math.max(sizeOf(photo).w, sizeOf(photo).h)
    const k = Math.min(goal().k * dpr, nat * 1.2, Math.sqrt(1_500_000 / (part.w * part.h))), key = `${turned}:${[part.x, part.y, part.w, part.h, k].map((v) => v.toFixed(3))}`
    if (close?.key !== key) { close = make(part, k, key); tinted = '' }
    if (tinted !== colour) { paintOn(close.raw, close.layer); tinted = colour; wholeKey = '' }
    if (tab !== 'crop') {
      const w = `${turned}:${colour}`
      if (run && wholeKey !== w) { const sh = { x: 0, y: 0, ...sheet() }, m = make(sh, 420, ''); paintOn(m.raw, m.layer); whole = m.layer; wholeKey = w }
    } else whole = close.layer
  }
  let tinted = ''
  let wholeKey = ''
  const paint = () => {
    if (!canvas || !stage || !photo || !root) return
    const dpr = Math.min(2, devicePixelRatio || 1), W = stage.clientWidth, H = stage.clientHeight
    if (!W || !H) return
    layers()
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr) }
    const ctx = canvas.getContext('2d')!, k = view.k * dpr, ox = (W / 2) * dpr - view.x * k, oy = (H / 2) * dpr - view.y * k
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.translate(ox, oy)
    const crop = shown ?? cropOf(), sh = sheet(), under = [whole, close?.layer].filter((x): x is PhotoLayer => !!x)
    ctx.save()
    if (tab !== 'crop' && !run) { ctx.beginPath(); ctx.rect(crop.x * k, crop.y * k, crop.w * k, crop.h * k); ctx.clip() }
    ctx.imageSmoothingQuality = 'high'
    for (const l of under) if (tab === 'crop' || run || l === close?.layer) ctx.drawImage(l.canvas, l.x * k, l.y * k, (l.canvas.width / l.k) * k, (l.canvas.height / l.k) * k)
    const marks = drawing ? [...edits.marks, drawing] : edits.marks
    drawMarks(ctx, marks.filter((m) => m.kind === 'hide'), k, under)
    drawVignette(ctx, edits.adjust.vignette ?? 0, crop.x * k, crop.y * k, crop.w * k, crop.h * k)
    drawMarks(ctx, marks.filter((m) => m.kind !== 'hide'), k, under)
    ctx.restore()
    if (tab === 'crop' || run) {
      // What will be cut away, dimmed.
      ctx.fillStyle = tab === 'crop' ? 'rgb(12 13 18 / 0.62)' : 'rgb(12 13 18 / 0.3)'
      ctx.beginPath(); ctx.rect(0, 0, sh.w * k, sh.h * k); ctx.rect(crop.x * k, crop.y * k, crop.w * k, crop.h * k); ctx.fill('evenodd')
    }
    const px = (x: number, y: number) => [W / 2 + (x - view.x) * view.k, H / 2 + (y - view.y) * view.k], put = (n: string, v: number, unit = 'px') => root!.style.setProperty(`--${n}`, `${v.toFixed(2)}${unit}`)
    const [l, t] = px(crop.x, crop.y)
    put('cx', l); put('cy', t); put('cw', crop.w * view.k); put('ch', crop.h * view.k)
    const m = mark()
    if (m) {
      const b = boxOf(m), [x, y] = px(b.x, b.y)
      put('mx', x); put('my', y); put('mw', b.w * view.k); put('mh', b.h * view.k); put('ma', b.angle, 'deg')
      if (m.points) { const [a, z] = [px(...m.points[0]), px(...m.points[m.points.length - 1])]; put('ax', a[0]); put('ay', a[1]); put('zx', z[0]); put('zy', z[1]) }
    }
  }
  const draw = () => { frame ||= requestAnimationFrame(() => { frame = 0; paint() }) }
  const thumbs = () => {
    if (!photo || tab !== 'filter' || !root) return
    const c = cropOf(), side = Math.min(c.w, c.h), part = { x: c.x + (c.w - side) / 2, y: c.y + (c.h - side) / 2, w: side, h: side }, key = JSON.stringify([edits.turn, edits.flip, edits.tilt, part, edits.adjust, photo.src])
    let raw: ImageData | undefined
    for (const el of root.querySelectorAll<HTMLCanvasElement>('[data-filter]')) {
      if (el.dataset.key === key) continue
      el.dataset.key = key
      if (!raw) { const l = layPhoto(photo, edits, part, 112 / side); raw = l.canvas.getContext('2d')!.getImageData(0, 0, 112, 112) }
      el.width = el.height = 112
      el.getContext('2d')!.putImageData(tint(new ImageData(new Uint8ClampedArray(raw.data), 112, 112), photoMatrix({ filter: el.dataset.filter!, adjust: edits.adjust })), 0, 0)
    }
  }

  const change = (next: Partial<PhotoEdits>, group = '') => {
    edits = { ...edits, ...next }
    if (group && group === last) past[at] = edits
    else { past = [...past.slice(0, at + 1), edits]; if (past.length > 80) past.shift(); at = past.length - 1 }
    last = group
    refresh()
    opts.onEdit?.({ edits })
  }
  const goTo = (i: number) => {
    if (i < 0 || i >= past.length) return
    at = i; edits = past[i]; last = ''
    if (!mark()) picked = ''
    refresh(); jump()
    opts.onEdit?.({ edits })
  }
  // Marks are part of the photo: turn it, and they turn with it.
  const carry = (marks: PhotoMark[], f: (x: number, y: number) => [number, number], turn: number, k = 1, mirror = false) => marks.map((m) => {
    const [x, y] = f(m.x, m.y)
    return { ...m, x, y, w: m.w * k, h: m.h * k, size: m.size * (m.points || m.kind === 'text' ? k : 1), angle: mirror ? -m.angle : m.angle + turn, points: m.points?.map(([a, b]) => f(a, b)) }
  })
  const boxOf = (m: PhotoMark) => {
    if (!m.points) return { x: m.x, y: m.y, w: m.w, h: m.h, angle: m.angle }
    const xs = m.points.map((p) => p[0]), ys = m.points.map((p) => p[1]), [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    return { x: (a + b) / 2, y: (c + d) / 2, w: b - a + m.size * 2, h: d - c + m.size * 2, angle: 0 }
  }
  const setMark = (id: string, next: Partial<PhotoMark>, group = '') => change({ marks: edits.marks.map((m) => (m.id === id ? { ...m, ...next } : m)) }, group)
  const move = (m: PhotoMark, dx: number, dy: number): Partial<PhotoMark> => ({ x: m.x + dx, y: m.y + dy, points: m.points?.map(([x, y]) => [x + dx, y + dy]) })

  const ratio = () => { if (opts.round) return 1; if (aspect === 'free') return 0; if (aspect === 'own') { const q = sheet(); return q.w / q.h } return (opts.aspects ?? ASPECTS).find((x) => x.label === aspect)?.value ?? 0 }
  const fitCrop = (r: number, about = cropOf()): Rect => {
    const q = sheet(), w = Math.min(q.w, q.h * r), h = w / r, cx = about.x + about.w / 2, cy = about.y + about.h / 2
    return { x: clamp(cx - w / 2, 0, q.w - w), y: clamp(cy - h / 2, 0, q.h - h), w, h }
  }
  /** Pulls one edge or corner of the crop, or moves it whole. */
  const pull = (from: Rect, edge: string, dx: number, dy: number): Rect => {
    const q = sheet(), least = 0.06, r = ratio()
    if (edge === 'all') return { ...from, x: clamp(from.x + dx, 0, q.w - from.w), y: clamp(from.y + dy, 0, q.h - from.h) }
    let [l, t, rr, b] = [from.x, from.y, from.x + from.w, from.y + from.h]
    if (edge.includes('w')) l = clamp(l + dx, 0, rr - least)
    if (edge.includes('e')) rr = clamp(rr + dx, l + least, q.w)
    if (edge.includes('n')) t = clamp(t + dy, 0, b - least)
    if (edge.includes('s')) b = clamp(b + dy, t + least, q.h)
    if (!r) return { x: l, y: t, w: rr - l, h: b - t }
    // With a fixed shape, the side that was pulled leads and the other follows, from the far corner.
    let w = edge === 'n' || edge === 's' ? (b - t) * r : rr - l
    const [ax, ay] = [edge.includes('w') ? from.x + from.w : edge.includes('e') ? from.x : from.x + from.w / 2, edge.includes('n') ? from.y + from.h : edge.includes('s') ? from.y : from.y + from.h / 2]
    const [gx, gy] = [edge.includes('w') ? ax : edge.includes('e') ? q.w - ax : 2 * Math.min(ax, q.w - ax), edge.includes('n') ? ay : edge.includes('s') ? q.h - ay : 2 * Math.min(ay, q.h - ay)]
    w = Math.max(least, Math.min(w, gx, gy * r))
    const h = w / r
    return { x: edge.includes('w') ? ax - w : edge.includes('e') ? ax : ax - w / 2, y: edge.includes('n') ? ay - h : edge.includes('s') ? ay : ay - h / 2, w, h }
  }

  const point = (e: { clientX: number; clientY: number }): [number, number] => { const r = stage!.getBoundingClientRect(); return [view.x + (e.clientX - r.left - r.width / 2) / view.k, view.y + (e.clientY - r.top - r.height / 2) / view.k] }
  const hit = ([x, y]: [number, number]) => [...edits.marks].reverse().find((m) => {
    if (!m.points) { const a = (-m.angle * Math.PI) / 180, dx = x - m.x, dy = y - m.y, u = dx * Math.cos(a) - dy * Math.sin(a), v = dx * Math.sin(a) + dy * Math.cos(a), p = 6 / view.k; return Math.abs(u) < m.w / 2 + p && Math.abs(v) < m.h / 2 + p }
    const near = Math.max(m.size, 11 / view.k)
    return m.points.some((b, i) => { const a = m.points![Math.max(0, i - 1)], d = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, t = d ? clamp(((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / d, 0, 1) : 0; return Math.hypot(x - a[0] - t * (b[0] - a[0]), y - a[1] - t * (b[1] - a[1])) < near })
  })
  const fresh = (kind: PhotoTool, x: number, y: number): PhotoMark => {
    // Sizes suit what is in view, so a line on a small crop isn't a beam.
    const c = cropOf(), k = Math.max(c.w, c.h), size = SIZES[kind] * k, m: PhotoMark = { id: `mark-${Date.now().toString(36)}-${++made}`, kind, color: kind === 'hide' ? '#1c1d22' : ink(), size, x, y, w: 0, h: 0, angle: 0 }
    if (kind === 'text') Object.assign(m, { text: w().text, ...textBox(w().text, size) })
    if (kind === 'pen' || kind === 'arrow') m.points = [[x, y]]
    return m
  }
  const add = (m: PhotoMark) => { picked = m.id; tool = m.kind === 'pen' ? 'pen' : 'move'; if (m.kind === 'pen') picked = ''; change({ marks: [...edits.marks, m] }); if (m.kind === 'text') requestAnimationFrame(() => requestAnimationFrame(() => { const f = field(); f?.focus({ preventScroll: true }); f?.select() })) }
  const field = () => root?.querySelector<HTMLInputElement>('[data-slot="photo-editor-words"]') ?? null

  const onDown = (e: PointerEvent) => {
    if (e.button || !photo || !stage) return
    const on = e.target as Element, handle = on.closest<HTMLElement>('[data-grip]')?.dataset.grip
    if (!on.closest('[data-slot="photo-editor-stage"]')) return
    e.preventDefault()
    ;(on.closest<HTMLElement>('[data-grip]') ?? stage).focus({ preventScroll: true })
    run?.stop(); run = undefined
    const start = point(e), group = `drag-${++made}`
    if (tab === 'crop') {
      const from = cropOf(), edge = handle ?? 'all'
      root?.setAttribute('data-moving', '')
      stopDrag = bindDrag(root!, e, { onMove: (m) => { const p = point({ clientX: m.x, clientY: m.y }); change({ crop: pull(from, edge, p[0] - start[0], p[1] - start[1]) }, group) }, onEnd: () => { root?.removeAttribute('data-moving'); last = '' } })
      return
    }
    if (tab !== 'draw') return
    const m = mark()
    if (handle && m) {
      const from = { ...m }, b = boxOf(m), a = (b.angle * Math.PI) / 180
      stopDrag = bindDrag(root!, e, {
        onMove: (d) => {
          const p = point({ clientX: d.x, clientY: d.y })
          if (handle === 'a' || handle === 'z') { const pts = [...from.points!]; pts[handle === 'a' ? 0 : pts.length - 1] = p; setMark(m.id, { points: pts }, group) }
          else if (handle === 'turn') { let angle = (Math.atan2(p[1] - b.y, p[0] - b.x) * 180) / Math.PI + 90; const near = Math.round(angle / 45) * 45; if (Math.abs(angle - near) < 4) angle = near; setMark(m.id, { angle }, group) }
          else if (from.kind === 'text') { const k = clamp(Math.hypot(p[0] - b.x, p[1] - b.y) / (Math.hypot(b.w, b.h) / 2), 0.25, 12), size = from.size * k; setMark(m.id, { size, ...textBox(from.text ?? '', size) }, group) }
          else {
            // The far corner stays where it is, whichever way the box is turned.
            const [ox, oy] = [b.x - (Math.cos(a) * b.w - Math.sin(a) * b.h) / 2, b.y - (Math.sin(a) * b.w + Math.cos(a) * b.h) / 2], [dx, dy] = [p[0] - ox, p[1] - oy]
            const w = Math.max(0.015, dx * Math.cos(a) + dy * Math.sin(a)), h = Math.max(0.015, -dx * Math.sin(a) + dy * Math.cos(a))
            setMark(m.id, { w, h, x: ox + (Math.cos(a) * w - Math.sin(a) * h) / 2, y: oy + (Math.sin(a) * w + Math.cos(a) * h) / 2 }, group)
          }
        },
        onEnd: () => { last = '' },
      })
      return
    }
    const over = hit(start)
    if (tool === 'move' || (over && over.id === picked)) {
      picked = over?.id ?? ''
      refresh()
      const from = over && { ...over }, was = { ...pan }
      stopDrag = bindDrag(root!, e, {
        threshold: 3,
        onMove: (d) => {
          const p = [(d.x - e.clientX) / view.k, (d.y - e.clientY) / view.k]
          if (from) setMark(from.id, move(from, p[0], p[1]), group)
          else if (zoom > 1) { pan = { x: was.x - p[0], y: was.y - p[1] }; view = goal(); draw() }
        },
        onEnd: () => { last = '' },
      })
      return
    }
    const kind = tool, mine = fresh(kind, ...start)
    picked = ''
    refresh()
    if (kind === 'text') { add(mine); return }
    drawing = mine
    stopDrag = bindDrag(root!, e, {
      onMove: (d) => {
        const p = point({ clientX: d.x, clientY: d.y })
        if (kind === 'pen') { const q = mine.points!.at(-1)!; if (Math.hypot(p[0] - q[0], p[1] - q[1]) * view.k > 2.5) mine.points!.push(p) }
        else if (kind === 'arrow') mine.points = [start, p]
        else {
          let [w, h] = [p[0] - start[0], p[1] - start[1]]
          if ((d.event as PointerEvent).shiftKey) { const q = Math.max(Math.abs(w), Math.abs(h)); w = Math.sign(w || 1) * q; h = Math.sign(h || 1) * q }
          Object.assign(mine, { x: start[0] + w / 2, y: start[1] + h / 2, w: Math.abs(w), h: Math.abs(h) })
        }
        draw()
      },
      onEnd: (_, canceled) => {
        drawing = null
        const small = kind === 'arrow' ? Math.hypot(...((mine.points!.at(-1) ?? start).map((v, i) => v - start[i]) as [number, number])) : kind === 'pen' ? 1 : Math.max(mine.w, mine.h)
        // A press without a pull still leaves something: one of a fair size.
        if (!canceled) { if (small * view.k < 6) Object.assign(mine, sized(kind, ...start)); add(mine) } else draw()
      },
    })
  }
  const sized = (kind: PhotoTool, x: number, y: number): Partial<PhotoMark> => { const c = cropOf(), k = Math.min(c.w, c.h) * 0.3; return kind === 'arrow' ? { points: [[x - k * 0.7, y + k * 0.7], [x, y]] } : { x, y, w: k * 1.4, h: k } }
  const onKey = (e: KeyboardEvent) => {
    const on = e.target as HTMLElement, typing = on.matches('input, textarea')
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); goTo(at + (e.shiftKey ? 1 : -1)); return }
    if (on.dataset.slot === 'photo-editor-words' && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); e.stopPropagation(); stage?.focus(); return }
    if (typing || !on.closest('[data-slot="photo-editor-stage"]') || e.ctrlKey || e.metaKey) return
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key], k = (e.shiftKey ? 24 : 4) / view.k, m = mark()
    if (d && tab === 'crop') { e.preventDefault(); change({ crop: pull(cropOf(), on.dataset.grip ?? 'all', d[0] * k, d[1] * k) }, 'keys') }
    else if (d && m) { e.preventDefault(); setMark(m.id, move(m, d[0] * k, d[1] * k), 'keys') }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && m) { e.preventDefault(); api.remove() }
    else if (e.key === 'Escape' && m) { e.preventDefault(); e.stopPropagation(); picked = ''; refresh() }
    else if (e.key === 'Enter' && tab === 'draw' && tool !== 'move') { e.preventDefault(); const c = cropOf(), kind = tool, n = fresh(kind, c.x + c.w / 2, c.y + c.h / 2); if (kind === 'pen') return; if (kind !== 'text') Object.assign(n, sized(kind, n.x, n.y)); add(n) }
  }
  // Two fingers: closer or further, and along, while drawing.
  const fingers = new Map<number, { x: number; y: number }>()
  let pinch: { gap: number; x: number; y: number } | null = null
  const twoOf = () => { const [a, b] = [...fingers.values()]; return { gap: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
  const onFinger = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return
    if (e.type === 'pointerdown') { if (!(e.target as Element).closest('[data-slot="photo-editor-stage"]')) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }) }
    else if (!fingers.has(e.pointerId)) return
    else if (e.type === 'pointermove') fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    else { fingers.delete(e.pointerId); if (fingers.size < 2) pinch = null; return }
    if (fingers.size !== 2 || tab !== 'draw' || !photo) return
    e.stopPropagation()
    const now = twoOf()
    if (!pinch) { pinch = now; stopDrag?.(); stopDrag = undefined; drawing = null; draw(); return }
    closer(zoom * (now.gap / pinch.gap), pinch, now)
    pinch = now
  }
  /** Goes closer, keeping what was at `was` under `at`. */
  const closer = (to: number, was: { x: number; y: number }, at_: { x: number; y: number }) => {
    const before = point({ clientX: was.x, clientY: was.y })
    zoom = clamp(to, 1, 8)
    run?.stop(); run = undefined
    if (zoom === 1) pan = { x: 0, y: 0 }
    view = goal()
    if (zoom > 1) { const now = point({ clientX: at_.x, clientY: at_.y }); pan = { x: pan.x + before[0] - now[0], y: pan.y + before[1] - now[1] }; view = goal() }
    draw()
  }
  const onWheel = (e: WheelEvent) => {
    if (tab !== 'draw' || !stage || !photo) return
    e.preventDefault()
    closer(zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0025)), { x: e.clientX, y: e.clientY }, { x: e.clientX, y: e.clientY })
  }
  const onInput = (e: Event) => { const f = e.target as HTMLInputElement, m = mark(); if (f.dataset.slot === 'photo-editor-words' && m) setMark(m.id, { text: f.value, ...textBox(f.value, m.size) }, `text-${m.id}`) }
  const onFocus = (e: FocusEvent) => { const f = e.target as HTMLInputElement; if (f.dataset?.slot === 'photo-editor-words') f.value = mark()?.text ?? '' }

  const open = () => {
    const mine = ++loading, src = opts.image
    photo = undefined; failed = false; close = undefined; whole = undefined; tinted = wholeKey = ''
    s.set(view_())
    if (!src) return
    const img = new Image()
    // Without this a photo from another address could be shown but not saved.
    if (!/^(data|blob):/.test(src)) img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    img.src = src
    img.decode().then(() => { if (mine !== loading) return; photo = img; if (opts.round && !edits.crop) { edits = { ...edits, crop: fitCrop(1) }; past[at] = edits } jump(); refresh(); root?.setAttribute('data-ready', '') }, () => { if (mine !== loading) return; failed = true; s.set(view_()) })
  }
  const about = (q: { w: number; h: number }) => ({ x: q.w / 2, y: q.h / 2 })

  const api = {
    ...s,
    show(id: string) {
      if (id === tab || !TABS.includes(id as PhotoTab)) return
      tab = id as PhotoTab; picked = ''; zoom = 1; pan = { x: 0, y: 0 }; last = ''
      refresh()
      travel()
    },
    undo() { goTo(at - 1) },
    redo() { goTo(at + 1) },
    reset() { picked = ''; aspect = 'free'; change(noEdits(), 'reset'); if (opts.round) change({ crop: fitCrop(1) }, 'reset'); last = ''; jump() },
    /** A quarter turn to the left. */
    rotate() {
      const q = sheet(), c = edits.crop, turn = ((edits.turn + (edits.flip ? 90 : 270)) % 360) as PhotoEdits['turn']
      const inverse = aspect !== 'free' && aspect !== 'own'
      change({ turn, crop: c && { x: c.y, y: q.w - c.x - c.w, w: c.h, h: c.w }, marks: carry(edits.marks, (x, y) => [y, q.w - x], -90) })
      if (inverse) { const next = fitCrop(ratio()); change({ crop: next }, last) }
      jump()
      twirl(90, 1)
    },
    /** Mirrors it, left to right. */
    mirror() {
      const q = sheet(), c = edits.crop
      change({ flip: !edits.flip, tilt: -edits.tilt, crop: c && { ...c, x: q.w - c.x - c.w }, marks: carry(edits.marks, (x, y) => [q.w - x, y], 0, 1, true) })
      twirl(0, -1)
    },
    tilt(deg: number) {
      const to = clamp(deg, -45, 45)
      if (to === edits.tilt || !photo) return
      const q = sheet(), o = about(q), k = coverOf(q, to) / coverOf(q, edits.tilt), a = ((to - edits.tilt) * Math.PI) / 180, [c, n] = [Math.cos(a) * k, Math.sin(a) * k]
      change({ tilt: to, marks: carry(edits.marks, (x, y) => [o.x + (x - o.x) * c - (y - o.y) * n, o.y + (x - o.x) * n + (y - o.y) * c], to - edits.tilt, k) }, 'tilt')
    },
    /** Ends a run of small changes, so the next is a step of its own. */
    rest() { last = '' },
    shape(id: string) {
      if (id === aspect) return
      aspect = id
      const r = ratio()
      if (!r) { refresh(); return }
      const to = fitCrop(r), was = shown ?? cropOf()
      change({ crop: to })
      shown = was
      travel(to)
    },
    filter(id: string) { if (id !== edits.filter) change({ filter: id }) },
    choose(id: string) { adjusting = id as PhotoAdjust; last = ''; refresh() },
    adjust(amount: number) { const v = clamp(Math.round(amount), -100, 100); if (v !== (edits.adjust[adjusting] ?? 0)) change({ adjust: { ...edits.adjust, [adjusting]: v } }, `adjust-${adjusting}`) },
    take(id: string) { if (id === tool) return; tool = id as PhotoTool; picked = ''; refresh() },
    paint(c: string) { color = c; const m = mark(); if (m) { if (m.color !== c) setMark(m.id, { color: c }) } else refresh() },
    fill() { const m = mark(); if (m) setMark(m.id, { fill: !m.fill }) },
    /** Another of what is picked, a little to the side. */
    copy() { const m = mark(); if (!m) return; const d = 14 / view.k; add({ ...m, ...move(m, d, d), id: `mark-${Date.now().toString(36)}-${++made}` } as PhotoMark) },
    remove() { if (!mark()) return; const id = picked; picked = ''; change({ marks: edits.marks.filter((m) => m.id !== id) }); stage?.focus({ preventScroll: true }) },
    /** Makes the file. The `save` event carries it, and so does what this returns. */
    async save(): Promise<PhotoResult | undefined> {
      if (!photo || saving) return
      saving = true
      s.set(view_())
      // A breath, so the button can say so before the work starts.
      await new Promise((r) => setTimeout(r, 30))
      try {
        const out = renderPhoto(photo, edits, { maxSize: opts.maxSize }), type = opts.type ?? 'image/jpeg'
        if (type === 'image/jpeg') { const c = out.getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-over'; c.fillStyle = '#fff'; c.fillRect(0, 0, out.width, out.height) }
        const blob = await new Promise<Blob | null>((r) => out.toBlob(r, type, opts.quality ?? 0.9))
        if (!blob) throw new Error(w().noFile)
        const result = { blob, width: out.width, height: out.height, edits }
        opts.onSave?.(result)
        return result
      } finally { saving = false; s.set(view_()) }
    },
    cancel() { opts.onCancel?.({ edits }) },
    mount(node?: HTMLElement) {
      root = node
      stage = node?.querySelector('[data-slot="photo-editor-stage"]') ?? null
      canvas = node?.querySelector('[data-slot="photo-editor-canvas"]') ?? null
      if (!root || !stage) return
      sizes = new ResizeObserver(() => { if (!run) { view = goal(); draw() } })
      sizes.observe(stage)
      for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const) window.addEventListener(t, onFinger, true)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      root.addEventListener('input', onInput)
      root.addEventListener('focusin', onFocus)
      stage.addEventListener('wheel', onWheel, { passive: false })
      open()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSave: next.onSave ?? opts.onSave, onCancel: next.onCancel ?? opts.onCancel, onEdit: next.onEdit ?? opts.onEdit } },
    setImage(image: string) { if (image === opts.image) return; opts = { ...opts, image }; edits = opts.edits ?? noEdits(); past = [edits]; at = 0; picked = ''; if (root) open() },
    setAlt(alt?: string) { opts = { ...opts, alt }; s.set(view_()) },
    setEdits(next?: PhotoEdits) { if (!next || next === opts.edits || next === edits) return; opts = { ...opts, edits: next }; edits = next; past = [next]; at = 0; picked = ''; refresh(); if (photo) jump() },
    setTabs(list?: PhotoTab[]) { opts = { ...opts, tabs: list }; if (!tabs().includes(tab)) tab = tabs()[0]; refresh(); if (photo) jump() },
    setTab(id?: PhotoTab) { if (id && id !== opts.tab) { opts = { ...opts, tab: id }; if (root) api.show(id); else { tab = id; s.set(view_()) } } },
    setAspects(aspects?: PhotoAspect[]) { opts = { ...opts, aspects }; s.set(view_()) },
    setColors(list?: string[]) { opts = { ...opts, colors: list }; s.set(view_()) },
    setType(type?: Options['type']) { opts = { ...opts, type } },
    setQuality(quality?: number) { opts = { ...opts, quality } },
    setMaxSize(maxSize?: number) { opts = { ...opts, maxSize } },
    setDoneLabel(doneLabel?: string) { opts = { ...opts, doneLabel }; s.set(view_()) },
    setRound(round?: boolean) { opts = { ...opts, round }; s.set(view_()) },
    setWords(words?: Partial<PhotoWords>) { opts = { ...opts, words }; s.set(view_()) },
    setClosable(closable?: boolean) { opts = { ...opts, closable }; s.set(view_()) },
    destroy() {
      loading++
      cancelAnimationFrame(frame); frame = 0
      run?.stop(); spin?.stop(); stopDrag?.()
      sizes?.disconnect()
      for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const) window.removeEventListener(t, onFinger, true)
      fingers.clear()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('focusin', onFocus)
      stage?.removeEventListener('wheel', onWheel)
      root = undefined; stage = canvas = null
    },
  }
  // The new picture starts as the old one lay and swings into place.
  const twirl = (deg: number, side: number) => {
    spin?.stop()
    if (!canvas) return
    paint()
    const c = canvas, mine = spring(0, 1, 0, (t) => { c.style.transform = deg ? `rotate(${(deg * (1 - t)).toFixed(2)}deg) scale(${(1 - 0.16 * Math.sin(Math.min(1, Math.max(0, t)) * Math.PI)).toFixed(3)})` : `scaleX(${(side + (1 - side) * t).toFixed(3)})` }, { response: 0.4, damping: 0.86, el: root })
    root?.setAttribute('data-turning', '')
    spin = mine
    void mine.done.then(() => { if (spin !== mine) return; c.style.transform = ''; root?.removeAttribute('data-turning') })
  }
  return api
}
