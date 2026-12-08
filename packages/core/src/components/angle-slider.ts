// Angle slider: a dial you turn by dragging around it (or with the arrow keys) to pick an
// angle; the arc fills and the value follows. Snaps to steps; Shift moves in big steps.
import { store } from '../store'

export function createAngleSlider(options: { value?: number; step?: number; onValueChange?: (e: { value: number }) => void }) {
  let opts = options
  let step = options.step ?? 1
  let root: HTMLElement | undefined
  let dragging = false
  const norm = (v: number) => ((Math.round(v / step) * step) % 360 + 360) % 360
  const s = store({ value: norm(options.value ?? 45), dragging: false })
  const set = (v: number, report = true) => {
    const value = norm(v)
    if (value === s.getState().value) return
    s.set({ value })
    if (report) opts.onValueChange?.({ value })
  }
  const fromPointer = (e: PointerEvent) => {
    const dial = root!.querySelector<HTMLElement>('[data-slot="angle-slider-dial"]')!
    const r = dial.getBoundingClientRect()
    // 0° at the top, clockwise.
    const a = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI + 90
    set(a)
  }
  const onDown = (e: PointerEvent) => {
    const dial = (e.target as Element).closest('[data-slot="angle-slider-dial"]')
    if (!dial || e.button > 0) return
    e.preventDefault()
    dragging = true
    s.set({ dragging: true })
    ;(dial as HTMLElement).setPointerCapture(e.pointerId)
    root?.querySelector<HTMLElement>('[data-slot="angle-slider-thumb"]')?.focus()
    fromPointer(e)
  }
  const onMove = (e: PointerEvent) => dragging && fromPointer(e)
  const onUp = () => {
    dragging = false
    s.set({ dragging: false })
  }
  const onKey = (e: KeyboardEvent) => {
    const big = e.shiftKey ? 15 : step
    const v = s.getState().value
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') set(v + big)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') set(v - big)
    else if (e.key === 'Home') set(0)
    else if (e.key === 'PageUp') set(v + 45)
    else if (e.key === 'PageDown') set(v - 45)
    else return
    e.preventDefault()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerdown', onDown)
      el?.addEventListener('pointermove', onMove)
      el?.addEventListener('pointerup', onUp)
      el?.addEventListener('pointercancel', onUp)
      el?.addEventListener('keydown', onKey)
    },
    setOptions(next: { onValueChange?: (e: { value: number }) => void }) {
      opts = { ...opts, ...next }
    },
    setValue(next: number | undefined) {
      if (next !== undefined) set(next, false)
    },
    setStep(next: number | undefined) {
      step = next ?? 1
    },
    destroy() {
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerup', onUp)
      root?.removeEventListener('pointercancel', onUp)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
