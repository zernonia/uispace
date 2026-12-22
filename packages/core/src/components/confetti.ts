// Confetti: wrap a button; clicking it bursts confetti from where it was clicked. Pieces
// fly up, tumble and fall under gravity on a canvas around the button (it does not catch
// clicks). Reduced motion skips the burst.

export interface ConfettiOptions {
  /** CSS colours; default a bright mix around the theme's primary. */
  colors?: string[]
  /** Pieces per burst. Default 70. */
  count?: number
}

export interface Confetti {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setColors(colors: string[] | undefined): void
  /** Burst from a point in client coordinates (default: the centre). */
  burst(x?: number, y?: number): void
  destroy(): void
}

interface Piece { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; color: string; life: number }

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createConfetti(options: ConfettiOptions = {}): Confetti {
  let colors = options.colors
  let root: HTMLElement | undefined
  let canvas: HTMLCanvasElement | undefined
  let pieces: Piece[] = []
  let frame = 0
  let last = 0
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const palette = () => {
    if (colors?.length) return colors
    const primary = getComputedStyle(root!).getPropertyValue('--ui-primary').trim() || 'oklch(0.55 0.2 277)'
    return [primary, 'oklch(0.78 0.16 80)', 'oklch(0.7 0.19 20)', 'oklch(0.72 0.15 160)', 'oklch(0.75 0.14 230)']
  }
  const tick = (now: number) => {
    const dt = Math.min(0.033, (now - (last || now - 16)) / 1000)
    last = now
    const ctx = canvas!.getContext('2d')!
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const w = canvas!.clientWidth, h = canvas!.clientHeight
    if (canvas!.width !== Math.round(w * dpr)) (canvas!.width = Math.round(w * dpr)), (canvas!.height = Math.round(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    pieces = pieces.filter((p) => (p.life -= dt) > 0 && p.y < h + 20)
    for (const p of pieces) {
      p.vy += 900 * dt
      p.vx *= Math.exp(-dt * 1.6)
      p.vy *= Math.exp(-dt * 0.9)
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.r += p.vr * dt
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.r)
      // Tumbling: the piece's apparent width swings as it spins.
      ctx.scale(Math.cos(p.r * 1.7), 1)
      ctx.globalAlpha = Math.min(1, p.life * 2)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      ctx.restore()
    }
    frame = pieces.length ? requestAnimationFrame(tick) : 0
    if (!frame) {
      last = 0
      canvas!.hidden = true
    }
  }
  const api: Confetti = {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      canvas = el.querySelector<HTMLCanvasElement>('[data-slot="confetti-canvas"]')!
      el.addEventListener('click', onClick)
    },
    setColors(next) {
      colors = next
    },
    burst(x, y) {
      if (!canvas || still.matches) return
      // The canvas is there only while pieces fly, and moves in from the page's right edge if it
      // would reach past it (that would let the page scroll sideways).
      if (canvas.hidden || !frame) {
        canvas.style.left = ''
        canvas.hidden = false
        const past = canvas.getBoundingClientRect().right - document.documentElement.clientWidth
        if (past > 0) canvas.style.left = `calc(50% - ${Math.ceil(past)}px)`
      }
      const box = canvas.getBoundingClientRect()
      const r = root!.getBoundingClientRect()
      const ox = (x ?? r.left + r.width / 2) - box.left
      const oy = (y ?? r.top + r.height / 2) - box.top
      const list = palette()
      for (let i = 0; i < (options.count ?? 70); i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9
        const speed = 380 + Math.random() * 520
        pieces.push({
          x: ox, y: oy, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
          r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 14,
          w: 6 + Math.random() * 5, h: 3 + Math.random() * 4,
          color: list[i % list.length], life: 1.6 + Math.random() * 0.8,
        })
      }
      if (!frame) frame = requestAnimationFrame(tick)
    },
    destroy() {
      cancelAnimationFrame(frame)
      root?.removeEventListener('click', onClick)
    },
  }
  function onClick(e: MouseEvent) {
    api.burst(e.detail ? e.clientX : undefined, e.detail ? e.clientY : undefined)
  }
  return api
}
