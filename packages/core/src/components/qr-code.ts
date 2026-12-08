// QR code: any text or link as a scannable code, drawn crisp at any size in the theme's
// colours. Modules ripple in from the centre whenever the value changes.
import qrcode from 'qrcode-generator'
import { animate } from 'animejs'
import { store } from '../store'

export type QrLevel = 'L' | 'M' | 'Q' | 'H'

export function createQrCode(options: { value: string; level?: QrLevel; label?: string }) {
  let value = options.value ?? ''
  let level: QrLevel = options.level ?? 'M'
  let canvas: HTMLCanvasElement | null = null
  let modules: boolean[][] = []
  let progress = { t: 1 }
  let run: { cancel(): void } | undefined
  const s = store({ label: options.label ?? `QR code: ${value}` })
  const encode = () => {
    const qr = qrcode(0, level)
    qr.addData(value || ' ')
    qr.make()
    const n = qr.getModuleCount()
    modules = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)))
  }
  const draw = () => {
    if (!canvas) return
    const dpr = Math.min(devicePixelRatio || 1, 3)
    const size = Math.max(1, Math.round(canvas.clientWidth * dpr))
    if (canvas.width !== size) canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')!
    const style = getComputedStyle(canvas)
    const fg = style.color || '#000'
    ctx.clearRect(0, 0, size, size)
    const n = modules.length
    const quiet = 2
    const cell = size / (n + quiet * 2)
    const mid = (n - 1) / 2
    const reach = Math.hypot(mid, mid)
    ctx.fillStyle = fg
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        if (!modules[r][c]) continue
        // Each module grows in once the ripple from the centre reaches it.
        const d = Math.hypot(r - mid, c - mid) / reach
        const k = Math.min(1, Math.max(0, (progress.t * 1.4 - d * 0.4) / 1))
        if (k <= 0) continue
        const g = cell * k
        const x = (c + quiet) * cell + (cell - g) / 2
        const y = (r + quiet) * cell + (cell - g) / 2
        ctx.beginPath()
        ctx.roundRect(x, y, g + 0.5, g + 0.5, g * 0.28)
        ctx.fill()
      }
  }
  const play = () => {
    run?.cancel()
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress.t = 1
      draw()
      return
    }
    progress = { t: 0 }
    run = animate(progress, { t: 1, duration: 700, ease: 'outCubic', onUpdate: draw }) as unknown as { cancel(): void }
  }
  const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => draw()) : undefined
  encode()
  return {
    ...s,
    mount(el?: HTMLElement) {
      canvas = el instanceof HTMLCanvasElement ? el : el?.querySelector('canvas') ?? null
      if (canvas) sizes?.observe(canvas)
      play()
    },
    setValue(next: string) {
      if ((next ?? '') === value) return
      value = next ?? ''
      encode()
      s.set({ label: options.label ?? `QR code: ${value}` })
      play()
    },
    setLevel(next: QrLevel | undefined) {
      level = next ?? 'M'
      encode()
      draw()
    },
    setLabel(next: string | undefined) {
      options = { ...options, label: next }
      s.set({ label: next ?? `QR code: ${value}` })
    },
    destroy() {
      run?.cancel()
      sizes?.disconnect()
    },
  }
}
