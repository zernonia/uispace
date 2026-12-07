// Compare slider: two layers, "before" and "after"; drag the handle (or anywhere, or use
// the arrow keys) to wipe between them. The handle eases after the pointer.
import { bindDrag } from '@ui-sdk/core'
import { follow } from '../follow'
import { store } from '../store'

export interface CompareSliderState { position: number; rounded: number; label: string }

export function createCompareSlider(options: { position?: number; onChange?: (e: { position: number }) => void }) {
  let opts = options
  const label = (p: number) => `${Math.round(p)}% before`
  const view = (p: number) => ({ position: p, rounded: Math.round(p), label: label(p) })
  const s = store<CompareSliderState>(view(options.position ?? 50))
  let root: HTMLElement | undefined
  let stopDrag: (() => void) | undefined
  const shown = follow({ p: s.getState().position }, ({ p }) => root?.style.setProperty('--compare', `${p.toFixed(2)}%`), 60)
  const to = (p: number, ease = true) => {
    const position = Math.max(0, Math.min(100, p))
    s.set(view(position))
    if (ease) shown.set({ p: position })
    else shown.snap({ p: position })
    opts.onChange?.({ position })
  }
  const at = (x: number) => {
    const r = root!.getBoundingClientRect()
    return ((x - r.left) / r.width) * 100
  }
  const onDown = (e: PointerEvent) => {
    to(at(e.clientX))
    root!.setAttribute('data-dragging', '')
    stopDrag = bindDrag(root!, e, {
      threshold: 0,
      onMove: (m) => to(at(m.x)),
      onEnd: () => root!.removeAttribute('data-dragging'),
    })
  }
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowLeft' ? -5 : e.key === 'ArrowRight' ? 5 : e.key === 'Home' ? -100 : e.key === 'End' ? 100 : 0
    if (!d) return
    e.preventDefault()
    to(s.getState().position + d)
  }
  return {
    ...s,
    mount(el: HTMLElement) {
      root = el
      shown.snap({ p: s.getState().position })
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('keydown', onKey)
    },
    setPosition(p: number | undefined) {
      if (p === undefined || p === s.getState().position) return
      s.set(view(p))
      shown.set({ p })
    },
    setOptions(next: { onChange?: (e: { position: number }) => void }) {
      opts = { ...opts, ...next }
    },
    destroy() {
      shown.stop()
      stopDrag?.()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
