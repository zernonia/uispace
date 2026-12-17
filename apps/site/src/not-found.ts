// The 404 page's picture: "404" drawn in characters on a field of them, rippling like a wave.
// Around the pointer the type thickens and takes the framework colours. One canvas, redrawn each
// frame; with reduced motion it draws a single still frame. Loaded only on the 404 page.
import { FW_COLORS } from './render'

const RAMP = ' .,:;-=+*#%@'
const FW = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'].map((f) => FW_COLORS[f])

/** The text's coverage on a cols × rows grid: 0 (outside) to 1 (inside a stroke). */
function mask(cols: number, rows: number, text: string) {
  const c = document.createElement('canvas')
  c.width = cols
  c.height = rows
  const x = c.getContext('2d')!
  // Characters are about twice as tall as they are wide, so the word is drawn squashed to come
  // out the right shape in the grid.
  // A cell is 0.6 as wide as it is tall, so the word is squashed by that much vertically
  // (about its centre) to come out in proportion.
  const size = Math.min(rows * 1.15, cols * 0.42)
  x.font = `800 ${Math.round(size)}px system-ui, sans-serif`
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.setTransform(1, 0, 0, 0.6, 0, rows * 0.2)
  x.fillText(text, cols / 2, rows / 2)
  const data = x.getImageData(0, 0, cols, rows).data
  const m = new Float32Array(cols * rows)
  for (let i = 0; i < m.length; i++) m[i] = data[i * 4 + 3] / 255
  return m
}

export function mountNotFound(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')
  if (!g) return () => {}
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let dpr = 1, fs = 0, cw = 0, cols = 0, rows = 0, m = new Float32Array(0)
  let colours = { ink: '', dim: '', accent: '' }
  const pointer = { x: -1e4, y: -1e4, near: 0 }

  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1)
    const box = canvas.getBoundingClientRect()
    canvas.width = Math.round(box.width * dpr)
    canvas.height = Math.round(box.height * dpr)
    // Smaller type on a phone so the word still has enough cells to read.
    fs = Math.round((box.width < 560 ? 8 : 10) * dpr)
    cw = fs * 0.6
    cols = Math.floor(canvas.width / cw)
    rows = Math.floor(canvas.height / fs)
    m = mask(cols, rows, '404')
    const s = getComputedStyle(canvas)
    colours = {
      ink: s.getPropertyValue('--text').trim() || '#222',
      dim: s.getPropertyValue('--dim').trim() || '#888',
      accent: s.getPropertyValue('--us-primary-ink').trim() || '#1D9E75',
    }
    if (still) draw(0)
  }

  const draw = (t: number) => {
    g.clearRect(0, 0, canvas.width, canvas.height)
    g.font = `${fs}px ui-monospace, SFMono-Regular, Menlo, monospace`
    g.textBaseline = 'top'
    // The pointer's pull eases in and out, so the thick patch grows and fades rather than popping.
    pointer.near += ((pointer.x > -1e3 ? 1 : 0) - pointer.near) * 0.12
    const reach = 90 * dpr
    // One fillStyle per colour: collect each colour's characters, then draw them together.
    const runs = new Map<string, [string, number, number][]>()
    const put = (colour: string, ch: string, x: number, y: number) => {
      let r = runs.get(colour)
      if (!r) runs.set(colour, (r = []))
      r.push([ch, x, y])
    }
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const inside = m[y * cols + x]
        const wave = 0.5 + 0.5 * Math.sin(x * 0.18 + y * 0.25 - t / 350)
        const d = Math.hypot(x * cw - pointer.x, y * fs - pointer.y) / reach
        const boost = Math.max(0, 1 - d) * pointer.near
        const level = Math.min(0.999, inside > 0.5 ? 0.45 + wave * 0.4 + boost * 0.3 : wave * 0.18 + boost * 0.35)
        const ch = RAMP[Math.floor(level * RAMP.length)]
        if (ch === ' ') continue
        const colour = inside > 0.5 ? (boost > 0.1 ? FW[(x + y) % 6] : colours.accent) : boost > 0.25 ? FW[(x * 3 + y) % 6] : colours.dim
        put(colour, ch, x * cw, y * fs)
      }
    }
    for (const [colour, chars] of runs) {
      g.fillStyle = colour
      g.globalAlpha = colour === colours.dim ? 0.55 : 1
      for (const [ch, x, y] of chars) g.fillText(ch, x, y)
    }
    g.globalAlpha = 1
  }

  const move = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect()
    pointer.x = (e.clientX - b.left) * dpr
    pointer.y = (e.clientY - b.top) * dpr
  }
  const leave = () => {
    pointer.x = pointer.y = -1e4
  }

  let frame = 0
  const loop = (t: number) => {
    draw(t)
    frame = requestAnimationFrame(loop)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()
  if (!still) {
    // The whole page listens, so the type also reacts while the pointer is over the text below.
    addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    frame = requestAnimationFrame(loop)
  }
  return () => {
    cancelAnimationFrame(frame)
    ro.disconnect()
    removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', leave)
  }
}
