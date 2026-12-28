// Edits to a photo, and drawing them. The original is never touched: an edit is a small object that can be
// saved, opened again and drawn at any size. Lengths are fractions of the photo's longer side, so they mean
// the same on a thumbnail and on the full file.
import { clamp } from '../physics'

export type PhotoTool = 'pen' | 'arrow' | 'box' | 'oval' | 'text' | 'hide'
export interface PhotoMark {
  id: string
  kind: PhotoTool
  color: string
  /** Thickness of a line, or height of the letters. */
  size: number
  /** A pen's or an arrow's points. */
  points?: [number, number][]
  /** Everything else: its middle, its size and how far it is turned, in degrees. */
  x: number
  y: number
  w: number
  h: number
  angle: number
  /** Filled, not outlined. A filled `hide` is one flat colour. */
  fill?: boolean
  text?: string
}
export type PhotoAdjust = 'brightness' | 'contrast' | 'colour' | 'warmth' | 'fade' | 'vignette'
export interface PhotoEdits {
  /** Quarter turns, in degrees, then a mirror, then a few degrees to straighten it. */
  turn: 0 | 90 | 180 | 270
  flip: boolean
  tilt: number
  crop: { x: number; y: number; w: number; h: number } | null
  filter: string
  /** Each from -100 to 100. */
  adjust: Partial<Record<PhotoAdjust, number>>
  marks: PhotoMark[]
}
export type PhotoSource = CanvasImageSource & { width: number | SVGAnimatedLength; height: number | SVGAnimatedLength }
export const noEdits = (): PhotoEdits => ({ turn: 0, flip: false, tilt: 0, crop: null, filter: 'none', adjust: {}, marks: [] })

type Matrix = number[] // three rows of four: red, green, blue, and what is added
const times = (a: Matrix, b: Matrix): Matrix => [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0)))
const same: Matrix = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]
const gain = (r: number, g = r, b = r, add = 0): Matrix => [r, 0, 0, add, 0, g, 0, add, 0, 0, b, add]
const saturate = (s: number): Matrix => { const [r, g, b] = [0.2126 * (1 - s), 0.7152 * (1 - s), 0.0722 * (1 - s)]; return [r + s, g, b, 0, r, g + s, b, 0, r, g, b + s, 0] }
const contrast = (c: number) => gain(c, c, c, 0.5 * (1 - c))
export const PHOTO_FILTERS: { id: string; label: string; matrix: number[] }[] = /* @__PURE__ */ (() => [
  { id: 'none', label: 'Original', matrix: same },
  { id: 'vivid', label: 'Vivid', matrix: times(contrast(1.12), saturate(1.38)) },
  { id: 'gold', label: 'Gold', matrix: times(gain(1.07, 0.985, 0.86, 0.015), saturate(1.06)) },
  { id: 'coast', label: 'Coast', matrix: times(gain(0.93, 1.02, 1.12, 0.01), saturate(0.92)) },
  { id: 'chalk', label: 'Chalk', matrix: times(gain(0.8, 0.8, 0.82, 0.14), saturate(0.72)) },
  { id: 'plum', label: 'Plum', matrix: times(gain(1.04, 0.9, 1.06, 0.02), contrast(1.06)) },
  { id: 'print', label: 'Print', matrix: times([0.95, 0, 0, 0.06, 0, 0.88, 0, 0.05, 0, 0, 0.72, 0.07], saturate(0.55)) },
  { id: 'mono', label: 'Mono', matrix: times(contrast(1.05), saturate(0)) },
  { id: 'ink', label: 'Ink', matrix: times(contrast(1.55), saturate(0)) },
])()

/** Every change of colour as one matrix. */
export function photoMatrix(edits: Pick<PhotoEdits, 'filter' | 'adjust'>): number[] {
  const a = (k: PhotoAdjust) => clamp(edits.adjust[k] ?? 0, -100, 100) / 100
  let m = PHOTO_FILTERS.find((f) => f.id === edits.filter)?.matrix ?? same
  if (a('colour')) m = times(saturate(1 + a('colour') * (a('colour') > 0 ? 0.9 : 1)), m)
  if (a('warmth')) m = times(gain(1 + 0.14 * a('warmth'), 1 + 0.02 * a('warmth'), 1 - 0.17 * a('warmth')), m)
  if (a('brightness')) m = times(gain(1 + a('brightness') * 0.42), m)
  if (a('contrast')) m = times(contrast(1 + a('contrast') * 0.6), m)
  if (a('fade')) m = times(gain(1 - 0.32 * a('fade'), 1 - 0.32 * a('fade'), 1 - 0.32 * a('fade'), 0.17 * a('fade')), m)
  return m
}
export function tint(data: ImageData, m: number[]) {
  if (m === same) return data
  const d = data.data, [a, b, c, k, e, f, g, l, h, i, j, n] = m, [p, q, r] = [k * 255, l * 255, n * 255]
  for (let o = 0; o < d.length; o += 4) { const x = d[o], y = d[o + 1], z = d[o + 2]; d[o] = a * x + b * y + c * z + p; d[o + 1] = e * x + f * y + g * z + q; d[o + 2] = h * x + i * y + j * z + r }
  return data
}

export const sizeOf = (s: PhotoSource) => { const any = s as unknown as { naturalWidth?: number; naturalHeight?: number; videoWidth?: number; videoHeight?: number; width: number; height: number }; return { w: any.naturalWidth || any.videoWidth || any.width, h: any.naturalHeight || any.videoHeight || any.height } }
/** The turned photo's own sheet, its longer side being 1. */
export const sheetOf = (nat: { w: number; h: number }, turn: number) => { const l = Math.max(nat.w, nat.h) || 1, [w, h] = turn % 180 ? [nat.h, nat.w] : [nat.w, nat.h]; return { w: w / l, h: h / l } }
/** How much larger a straightened photo has to be so no corner of its sheet is left bare. */
export const coverOf = (sheet: { w: number; h: number }, tilt: number) => { const t = (Math.abs(tilt) * Math.PI) / 180; return Math.cos(t) + Math.sin(t) * Math.max(sheet.w / sheet.h, sheet.h / sheet.w) }

/** A canvas holding part of the sheet, `k` pixels to the unit. */
export interface PhotoLayer { canvas: HTMLCanvasElement; x: number; y: number; k: number }
const sheetCanvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c }
/** The photo turned, mirrored and straightened, in its own colours. */
export function layPhoto(src: PhotoSource, edits: PhotoEdits, part: { x: number; y: number; w: number; h: number }, k: number): PhotoLayer {
  const nat = sizeOf(src), sheet = sheetOf(nat, edits.turn), c = sheetCanvas(part.w * k, part.h * k), ctx = c.getContext('2d', { willReadFrequently: true })!, s = k / Math.max(nat.w, nat.h)
  ctx.imageSmoothingQuality = 'high'
  ctx.translate((sheet.w / 2 - part.x) * k, (sheet.h / 2 - part.y) * k)
  ctx.rotate((edits.tilt * Math.PI) / 180)
  const cover = coverOf(sheet, edits.tilt)
  ctx.scale(cover * (edits.flip ? -1 : 1), cover)
  ctx.rotate((edits.turn * Math.PI) / 180)
  ctx.drawImage(src, (-nat.w * s) / 2, (-nat.h * s) / 2, nat.w * s, nat.h * s)
  return { canvas: c, x: part.x, y: part.y, k }
}

const dark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) < 150 }
const FONT = (px: number) => `600 ${px}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
let ruler: CanvasRenderingContext2D | null = null
/** How large a text's plate is, for its letters and words. */
export function textBox(text: string, size: number) {
  ruler ??= document.createElement('canvas').getContext('2d')!
  ruler.font = FONT(100)
  const lines = (text || ' ').split('\n')
  return { w: (Math.max(...lines.map((l) => ruler!.measureText(l).width)) / 100 + 0.9) * size, h: (lines.length * 1.22 + 0.42) * size }
}
/** Draws marks on a canvas whose origin is the sheet's, `k` pixels to the unit. `under` is what the photo looks like below them, for the ones that hide it. */
export function drawMarks(ctx: CanvasRenderingContext2D, marks: PhotoMark[], k: number, under: PhotoLayer[]) {
  const plate = (w: number, h: number, r: number) => { ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(r, w / 2, h / 2)) }
  // What is hidden lies under everything drawn.
  for (const m of [...marks.filter((x) => x.kind === 'hide'), ...marks.filter((x) => x.kind !== 'hide')]) {
    ctx.save()
    ctx.strokeStyle = ctx.fillStyle = m.color
    ctx.lineWidth = m.size * k
    ctx.lineCap = ctx.lineJoin = 'round'
    if (m.points) {
      const p = m.points.map(([x, y]) => [x * k, y * k])
      ctx.beginPath()
      if (m.kind === 'arrow') {
        const [a, b] = [p[0], p[p.length - 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], head = Math.min(d, m.size * k * 3.6), wide = head * 0.52
        ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - u[0] * head * 0.7, b[1] - u[1] * head * 0.7); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - u[0] * head - u[1] * wide, b[1] - u[1] * head + u[0] * wide); ctx.lineTo(b[0] - u[0] * head + u[1] * wide, b[1] - u[1] * head - u[0] * wide); ctx.closePath()
        ctx.lineWidth = m.size * k * 0.5; ctx.fill(); ctx.stroke()
      } else {
        ctx.moveTo(p[0][0], p[0][1])
        if (p.length === 1) ctx.lineTo(p[0][0] + 0.01, p[0][1])
        for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2)
        if (p.length > 1) ctx.lineTo(p[p.length - 1][0], p[p.length - 1][1])
        ctx.stroke()
      }
    } else {
      ctx.translate(m.x * k, m.y * k)
      ctx.rotate((m.angle * Math.PI) / 180)
      const [w, h] = [m.w * k, m.h * k]
      if (m.kind === 'box') { plate(w, h, m.size * k * 1.4); if (m.fill) ctx.fill(); else ctx.stroke() }
      else if (m.kind === 'oval') { ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); if (m.fill) ctx.fill(); else ctx.stroke() }
      else if (m.kind === 'text') {
        plate(w, h, m.size * k * 0.42); ctx.fill()
        ctx.fillStyle = dark(m.color) ? '#ffffff' : '#17181c'
        ctx.font = FONT(m.size * k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        const lines = (m.text || ' ').split('\n')
        lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * 1.22 * m.size * k + m.size * k * 0.04))
      } else if (m.fill) { ctx.fillRect(-w / 2, -h / 2, w, h) }
      else if (w > 1 && h > 1) {
        // A few large squares, whatever the photo's size: too coarse to read a word or a face from.
        const across = 5 / Math.min(m.w, m.h), fine = sheetCanvas(clamp(m.w * across, 1, 60) * 8, clamp(m.h * across, 1, 60) * 8), f = fine.getContext('2d')!
        f.setTransform(fine.width / m.w, 0, 0, fine.height / m.h, fine.width / 2, fine.height / 2)
        f.rotate((-m.angle * Math.PI) / 180); f.translate(-m.x, -m.y)
        for (const l of under) f.drawImage(l.canvas, l.x, l.y, l.canvas.width / l.k, l.canvas.height / l.k)
        const few = sheetCanvas(fine.width / 8, fine.height / 8), g = few.getContext('2d')!
        g.imageSmoothingQuality = 'high'; g.drawImage(fine, 0, 0, fine.width / 2, fine.height / 2)
        g.clearRect(0, 0, few.width, few.height); g.drawImage(fine, 0, 0, few.width, few.height)
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(few, -w / 2, -h / 2, w, h)
      }
    }
    ctx.restore()
  }
}
/** Darkens or lightens the corners of what is cropped. */
export function drawVignette(ctx: CanvasRenderingContext2D, amount: number, x: number, y: number, w: number, h: number) {
  if (!amount) return
  const c = amount > 0 ? '0 0 0' : '255 255 255', a = Math.abs(amount) / 100, r = Math.hypot(w, h) / 2
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, r * 0.38, x + w / 2, y + h / 2, r)
  g.addColorStop(0, `rgb(${c} / 0)`); g.addColorStop(0.6, `rgb(${c} / ${0.28 * a})`); g.addColorStop(1, `rgb(${c} / ${0.82 * a})`)
  ctx.fillStyle = g
  ctx.fillRect(x, y, w, h)
}

/**
 * Draws a photo with its edits, at its full size or no larger than `maxSize` on its longer side. For a batch,
 * or to make the final file from edits saved earlier.
 */
export function renderPhoto(src: PhotoSource, edits: PhotoEdits, { maxSize = 8192 }: { maxSize?: number } = {}): HTMLCanvasElement {
  const nat = sizeOf(src), sheet = sheetOf(nat, edits.turn), crop = edits.crop ?? { x: 0, y: 0, ...sheet }
  let k = Math.max(nat.w, nat.h)
  k = Math.min(k, maxSize / Math.max(crop.w, crop.h))
  // Safari refuses canvases much over sixteen million pixels.
  k = Math.min(k, Math.sqrt(16_700_000 / (crop.w * crop.h)))
  const base = layPhoto(src, edits, crop, k), { canvas } = base, ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  const m = photoMatrix(edits)
  if (m !== same) ctx.putImageData(tint(ctx.getImageData(0, 0, canvas.width, canvas.height), m), 0, 0)
  if (!edits.marks.length && !edits.adjust.vignette) return canvas
  const out = sheetCanvas(canvas.width, canvas.height), o = out.getContext('2d')!
  o.drawImage(canvas, 0, 0)
  o.translate(-crop.x * k, -crop.y * k)
  drawMarks(o, edits.marks.filter((x) => x.kind === 'hide'), k, [base])
  drawVignette(o, edits.adjust.vignette ?? 0, crop.x * k, crop.y * k, crop.w * k, crop.h * k)
  drawMarks(o, edits.marks.filter((x) => x.kind !== 'hide'), k, [base])
  return out
}
