// Toasts: a store you call from anywhere (toast({ title })) and a Toaster that shows them
// as a stack. Collapsed, older toasts tuck behind the newest; hovering or focusing the
// stack fans them out and pauses their timers; a toast swipes away sideways.
// Frameworks render each toast as [data-slot=toaster-toast][data-toast-id] (newest first) inside
// the element passed to mount(); the controller measures them and sets --toast-index,
// --toast-offset and --toast-front-height, and the theme turns those into the stack.
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { spring, type SpringRun } from '../physics'

export type ToastType = 'info' | 'success' | 'warning' | 'error'

export interface ToastInput {
  title: string
  description?: string
  /** What kind of news it is: the theme gives it an icon, and @uispace/sound its own cue. */
  type?: ToastType
  /** Milliseconds before it leaves on its own (default 4000; Infinity to stay). */
  duration?: number
}

export interface Toast extends ToastInput {
  id: string
}

export interface ToastStore {
  toast(input: ToastInput | string): string
  dismiss(id: string): void
  /** Called with ('add', toast) and ('dismiss', id). */
  subscribe(listener: (type: 'add' | 'dismiss', value: Toast | string) => void): () => void
}

export function createToastStore(): ToastStore {
  const listeners = new Set<(type: 'add' | 'dismiss', value: Toast | string) => void>()
  let n = 0
  return {
    toast(input) {
      const t: Toast = { ...(typeof input === 'string' ? { title: input } : input), id: `t${Date.now().toString(36)}${n++}` }
      listeners.forEach((l) => l('add', t))
      return t.id
    },
    dismiss(id) {
      listeners.forEach((l) => l('dismiss', id))
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

/** The store a Toaster uses when it is not given one. */
export const toasts = /* @__PURE__ */ createToastStore()
export const toast = (input: ToastInput | string) => toasts.toast(input)

export interface ToastView extends Toast {
  leaving: boolean
}

export interface ToasterState {
  toasts: ToastView[]
  expanded: boolean
}

export interface ToasterOptions {
  store?: ToastStore
  /** How many toasts show behind the newest when collapsed (default 3). */
  visible?: number
}

export interface Toaster {
  getState(): ToasterState
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setStore(store: ToastStore | undefined): void
  dismiss(id: string): void
  destroy(): void
}

const GAP = 10
const LEAVE_MS = 320

export function createToaster(options: ToasterOptions = {}): Toaster {
  let store = options.store ?? toasts
  let state: ToasterState = { toasts: [], expanded: false }
  let root: HTMLElement | undefined
  let unstore: (() => void) | undefined
  let observer: MutationObserver | undefined
  const listeners = new Set<() => void>()
  const timers = new Map<string, { left: number; started: number; handle?: ReturnType<typeof setTimeout> }>()

  const commit = (next: Partial<ToasterState>) => {
    state = { ...state, ...next }
    listeners.forEach((l) => l())
    requestAnimationFrame(layout)
  }

  // Positions come from the toasts' real heights, so layout runs after every render.
  const layout = () => {
    if (!root) return
    // The type is written here, not in the template, so a Toaster copied before types existed has them too.
    for (const el of root.querySelectorAll<HTMLElement>('[data-slot="toaster-toast"]')) {
      const type = state.toasts.find((t) => t.id === el.dataset.toastId)?.type
      if (type && el.dataset.type !== type) el.dataset.type = type
    }
    const els = [...root.querySelectorAll<HTMLElement>('[data-slot="toaster-toast"]')]
    const live = els.filter((el) => !el.hasAttribute('data-leaving'))
    const front = live[0]?.offsetHeight ?? 0
    let offset = 0
    live.forEach((el, i) => {
      el.style.setProperty('--toast-index', String(i))
      el.style.setProperty('--toast-offset', `${offset}px`)
      el.style.setProperty('--toast-front-height', `${front}px`)
      el.toggleAttribute('data-hidden', i >= (options.visible ?? 3))
      offset += el.scrollHeight + GAP
    })
    root.style.setProperty('--toaster-height', `${state.expanded ? offset : front + GAP * 2}px`)
  }

  const arm = (id: string, ms: number) => {
    if (!Number.isFinite(ms)) return
    const t = { left: ms, started: Date.now(), handle: undefined as ReturnType<typeof setTimeout> | undefined }
    timers.set(id, t)
    if (!state.expanded) t.handle = setTimeout(() => api.dismiss(id), ms)
  }
  const pause = () => timers.forEach((t) => {
    clearTimeout(t.handle)
    t.left -= Date.now() - t.started
  })
  const resume = () => timers.forEach((t, id) => {
    t.started = Date.now()
    t.handle = setTimeout(() => api.dismiss(id), Math.max(t.left, 600))
  })

  const listen = () => {
    unstore?.()
    unstore = store.subscribe((type, value) => {
      if (type === 'add') {
        const t = value as Toast
        commit({ toasts: [{ ...t, leaving: false }, ...state.toasts] })
        arm(t.id, t.duration ?? 4000)
      } else api.dismiss(value as string)
    })
  }

  const setExpanded = (expanded: boolean) => {
    if (expanded === state.expanded) return
    if (expanded) pause()
    else resume()
    commit({ expanded })
  }
  // Focus events can fire in the middle of a framework's render (removing a focused toast
  // blurs it), so react to them a microtask later, when the render is done.
  const onEnter = () => queueMicrotask(() => setExpanded(true))
  const onLeave = (e: Event) => queueMicrotask(() => {
    if (e.type === 'focusout' && root?.contains((e as FocusEvent).relatedTarget as Node)) return
    if (root?.matches(':hover') || root?.contains(document.activeElement)) return
    setExpanded(false)
  })

  // Swipe a toast sideways to dismiss it.
  const onDown = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-slot="toaster-toast"]')
    if (!el || (e.target as Element).closest('button')) return
    const id = el.dataset.toastId!
    const tracker = createVelocityTracker()
    let dx = 0
    let back: SpringRun | undefined
    bindDrag(el, e, {
      threshold: dragThreshold,
      onStart: () => el.setAttribute('data-swiping', ''),
      onMove: (s) => {
        dx = s.x - e.clientX
        tracker.add(s.event.timeStamp, s.x)
        el.style.setProperty('--toast-swipe', `${dx}px`)
      },
      onEnd: (end, canceled) => {
        el.removeAttribute('data-swiping')
        const v = tracker.velocity(end.timeStamp)
        if (!canceled && (Math.abs(dx) > 80 || Math.abs(v) > 0.5)) {
          el.setAttribute('data-swipe-out', dx + v * 100 > 0 ? 'right' : 'left')
          return api.dismiss(id)
        }
        back?.stop()
        back = spring(dx, 0, v, (x) => el.style.setProperty('--toast-swipe', `${x}px`), { response: 0.3, damping: 0.8, el })
      },
    })
  }

  const api: Toaster = {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      listen()
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointerleave', onLeave)
      el.addEventListener('focusin', onEnter)
      el.addEventListener('focusout', onLeave)
      el.addEventListener('pointerdown', onDown)
      observer = new MutationObserver(() => layout())
      observer.observe(el, { childList: true, subtree: true })
      layout()
    },
    setStore(next) {
      next ??= toasts
      if (next === store) return
      store = next
      if (root) listen()
    },
    dismiss(id) {
      const t = state.toasts.find((x) => x.id === id)
      if (!t || t.leaving) return
      clearTimeout(timers.get(id)?.handle)
      timers.delete(id)
      commit({ toasts: state.toasts.map((x) => (x.id === id ? { ...x, leaving: true } : x)) })
      setTimeout(() => commit({ toasts: state.toasts.filter((x) => x.id !== id) }), LEAVE_MS)
      if (!state.toasts.some((x) => !x.leaving)) setExpanded(false)
    },
    destroy() {
      unstore?.()
      observer?.disconnect()
      timers.forEach((t) => clearTimeout(t.handle))
      timers.clear()
      if (!root) return
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('focusin', onEnter)
      root.removeEventListener('focusout', onLeave)
      root.removeEventListener('pointerdown', onDown)
    },
  }
  return api
}
