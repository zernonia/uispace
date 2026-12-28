// Slide to confirm: for what can't be taken back. Slide the handle across, or hold the button down until
// it fills; let go early and it springs back. From the keyboard or a screen reader, press once to arm it
// and again to confirm.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { animate } from 'animejs'
import { spring, clamp, type SpringRun } from '../physics'
import { tune } from '../motion'
import { store } from '../store'

export type ConfirmStatus = 'idle' | 'pending' | 'done' | 'failed'
export type ConfirmMode = 'slide' | 'hold'
type Options = {
  label?: string
  pendingLabel?: string
  doneLabel?: string
  failedLabel?: string
  mode?: ConfirmMode
  tone?: 'primary' | 'danger'
  status?: ConfirmStatus
  holdFor?: number
  disabled?: boolean
  onConfirm?: (e: { mode: ConfirmMode }) => void
}

export function createSlideToConfirm(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let run: SpringRun | undefined
  let filling: { cancel(): void } | undefined
  let stopDrag: (() => void) | undefined
  let p = 0
  let own: ConfirmStatus = 'idle'
  let armed = false
  let disarm: ReturnType<typeof setTimeout> | undefined
  let back: ReturnType<typeof setTimeout> | undefined
  // A press that came from the pointer or a held key is not also a click.
  let pressed = false
  const status = () => opts.status ?? own
  const free = () => status() === 'idle' && !opts.disabled
  const view = () => {
    const st = status(), label = opts.label ?? 'Slide to confirm'
    const said = st === 'pending' ? (opts.pendingLabel ?? 'One moment…') : st === 'done' ? (opts.doneLabel ?? 'Done') : st === 'failed' ? (opts.failedLabel ?? 'That didn’t work') : label
    return { status: st, label, said, armed, mode: opts.mode ?? 'slide', tone: opts.tone ?? 'primary', disabled: !!opts.disabled, busy: st !== 'idle', hint: armed ? 'Press again to confirm' : '', live: st !== 'idle' ? said : armed ? 'Press again to confirm' : '' }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const paint = () => root?.style.setProperty('--p', p.toFixed(4))
  const to = (v: number, speed = 0, damping = 0.72) => { run?.stop(); run = spring(p, v, speed, (n) => { p = clamp(n, -0.04, 1.04); paint() }, { response: 0.42, damping, el: root }) }
  const travel = () => { const track = root?.querySelector<HTMLElement>('[data-slot="slide-to-confirm-track"]'), thumb = root?.querySelector<HTMLElement>('[data-slot="slide-to-confirm-thumb"]'); return Math.max(1, (track?.clientWidth ?? 200) - (thumb?.offsetWidth ?? 48) - 8) }
  const confirm = () => {
    armed = false
    clearTimeout(disarm)
    to(1, 0, 1)
    if (opts.status === undefined) own = 'done'
    refresh()
    opts.onConfirm?.({ mode: opts.mode ?? 'slide' })
  }
  const cancel = () => { filling?.cancel(); filling = undefined }
  const hold = () => {
    if (!free() || filling) return
    run?.stop()
    const at = { p }, { scale } = tune(root)
    // The wait is the safety, not decoration: it is as long however little motion is asked for.
    const fill = animate(at, { p: 1, ease: 'linear', duration: Math.max(200, (opts.holdFor ?? 1100) * (1 - p) * Math.max(1, scale)), onUpdate: () => { p = at.p; paint() }, onComplete: () => { filling = undefined; root?.removeAttribute('data-holding'); confirm() } })
    filling = fill
    root?.setAttribute('data-holding', '')
  }
  const release = () => { if (!filling) return; cancel(); root?.removeAttribute('data-holding'); to(0, 0, 0.9) }
  const arm = () => {
    if (!free()) return
    if (armed) return confirm()
    armed = true
    refresh()
    if (opts.mode !== 'hold') to(0.12)
    clearTimeout(disarm)
    disarm = setTimeout(() => { armed = false; refresh(); if (p < 0.5) to(0) }, 4000)
  }
  const onDown = (e: PointerEvent) => {
    if (e.button || !free()) return
    pressed = true
    if (opts.mode === 'hold') { hold(); return }
    const thumb = (e.target as Element).closest<HTMLElement>('[data-slot="slide-to-confirm-thumb"]')
    if (!thumb) return
    run?.stop()
    const from = p, w = travel(), v = createVelocityTracker(), side = getComputedStyle(root!).direction === 'rtl' ? -1 : 1
    stopDrag = bindDrag(thumb, e, {
      onStart: () => root?.setAttribute('data-dragging', ''),
      onMove: (m) => { v.add(m.event.timeStamp, m.x); p = clamp(from + ((m.x - e.clientX) * side) / w, 0, 1); paint() },
      onEnd: (end, canceled) => {
        root?.removeAttribute('data-dragging')
        const speed = (v.velocity(end.timeStamp) * side) / w
        // A good flick from past the middle counts; a nudge from the start never does.
        if (!canceled && (p > 0.94 || (p > 0.5 && p + projectDistance(speed * w, 0.994) / w > 1))) confirm()
        else to(0, speed)
      },
    })
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && armed) { armed = false; clearTimeout(disarm); refresh(); to(0); return }
    if (opts.mode === 'hold' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) { pressed = true; hold() } }
  }
  const onKeyUp = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { if (opts.mode === 'hold') { e.preventDefault(); release() } pressed = false } }
  const onClick = (e: MouseEvent) => {
    const byHand = pressed || e.detail > 0
    pressed = false
    // Only a keyboard or an assistive press gets here without a pointer.
    if (!byHand && (e.target as Element).closest('button')) arm()
  }
  const onUp = () => { release(); setTimeout(() => { pressed = false }, 0) }
  const settle = () => {
    clearTimeout(back)
    const st = status()
    if (st === 'pending' || st === 'done') { if (p < 1) to(1, 0, 1) }
    else { cancel(); to(0) }
    refresh()
  }
  return {
    ...s,
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      if (status() === 'pending' || status() === 'done') p = 1
      paint()
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKeyDown)
      root.addEventListener('keyup', onKeyUp)
      root.addEventListener('click', onClick)
      root.addEventListener('contextmenu', stopMenu)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
      window.addEventListener('blur', onUp)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onConfirm: next.onConfirm ?? opts.onConfirm } },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    setPendingLabel(pendingLabel?: string) { opts = { ...opts, pendingLabel }; refresh() },
    setDoneLabel(doneLabel?: string) { opts = { ...opts, doneLabel }; refresh() },
    setFailedLabel(failedLabel?: string) { opts = { ...opts, failedLabel }; refresh() },
    setMode(mode?: ConfirmMode) { opts = { ...opts, mode }; refresh() },
    setTone(tone?: 'primary' | 'danger') { opts = { ...opts, tone }; refresh() },
    setStatus(next?: ConfirmStatus) { if (next === opts.status) return; opts = { ...opts, status: next }; settle() },
    setHoldFor(holdFor?: number) { opts = { ...opts, holdFor } },
    setDisabled(disabled?: boolean) { opts = { ...opts, disabled }; if (disabled) release(); refresh() },
    /** Ready to be confirmed again. */
    reset() { own = 'idle'; armed = false; settle() },
    destroy() {
      run?.stop(); cancel(); stopDrag?.(); clearTimeout(disarm); clearTimeout(back)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKeyDown)
      root?.removeEventListener('keyup', onKeyUp)
      root?.removeEventListener('click', onClick)
      root?.removeEventListener('contextmenu', stopMenu)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('blur', onUp)
      root = undefined
    },
  }
}
// A long press on a phone would open the browser's own menu halfway.
const stopMenu = (e: Event) => e.preventDefault()
