// Which sound a change on the page asks for. Nothing in a component knows about sound: this
// reads what uispace components already say in the DOM (aria-checked, aria-expanded, a toast
// arriving…), the same in all six frameworks.
import type { Cue } from './packs'

const RANK: Record<Cue, number> = { tick: 0, tap: 1, step: 2, off: 2, on: 3, close: 4, open: 5, info: 6, success: 6, warning: 6, error: 7 }
const PRESSABLE = 'button, a[href], summary, [role="button"], [role="menuitem"], [role="option"]'
const POPUP = '[role="dialog"], [role="alertdialog"]'
const TOAST = '[data-slot="toast"], [data-slot="toaster-toast"], ui-toast'
const TOAST_CUE: Record<string, Cue> = { success: 'success', warning: 'warning', error: 'error', danger: 'error', destructive: 'error' }

/** Is this element part of uispace? Its own components mark their root with `data-us`. The
 *  primitives are UI SDK parts dressed by the uispace theme: a part's name, and our tokens
 *  reaching it. (`data-state` on a part is Radix, so a shadcn/ui control.) */
export function isUispace(el: Element): boolean {
  // On <html> or <body>, data-us dresses the page: there only the parts below are uispace's.
  if (el.closest('[data-us]:not(html, body)')) return true
  // The bare buttons the theme dresses as Button (controls.css).
  if (el.matches(':is([data-slot="controls"], [data-slot="row"], [data-us-plain]) > button:not([data-slot])')) return true
  const part = el.closest('[data-slot]')
  if (!part || part.hasAttribute('data-state')) return false
  // A plain element inside a part (a bare button in a dialog) isn't one itself.
  if (part !== el && el.matches(PRESSABLE)) return false
  return getComputedStyle(part).getPropertyValue('--us-selected-bg') !== ''
}

export interface Heard { cue: Cue; el: Element; pitch: number }

export function watch(root: Document | HTMLElement, play: (heard: Heard) => void) {
  const doc = root instanceof Document ? root : root.ownerDocument
  let touched = -Infinity // the person's last press or key
  let best: Heard | null = null
  let lastRank = 0
  let lastAt = -Infinity

  let late = 0 // toasts whose type is still on its way
  const flush = () => {
    if (late) return void setTimeout(flush)
    const heard = best
    best = null
    if (!heard) return
    const now = performance.now()
    // One action, one sound: a menu's close doesn't follow the click that closed it.
    if (RANK[heard.cue] <= lastRank && now - lastAt < 70) return
    lastRank = RANK[heard.cue]
    lastAt = now
    play(heard)
  }

  const hear = (cue: Cue, el: Element, { pitch = 1, alone = false } = {}) => {
    // Only what a person did makes a sound; a toast may speak for itself.
    if (!alone && performance.now() - touched > 500) return
    if (!isUispace(el)) return
    const say = el.closest('[data-sound]')?.getAttribute('data-sound')
    if (say === 'off') return
    if (say && say in RANK && cue !== 'tick') cue = say as Cue
    if (best && RANK[best.cue] >= RANK[cue]) return
    if (!best) setTimeout(flush)
    best = { cue, el, pitch }
  }

  // A toast is heard once for each type it takes: a loading one waits, then turns into a success
  // or an error. (Its type can be set just after it arrives: that toast gets one more turn, and
  // the press that raised it waits with it, so the two don't both sound.)
  const said = new WeakMap<Element, string>()
  let lastToast = { cue: '', at: -Infinity }
  const toasted = (toast: Element, again = false) => {
    const type = toast.getAttribute('data-type')
    if (type === null && !again) {
      late++
      return void setTimeout(() => {
        late--
        if (toast.isConnected) toasted(toast, true)
      })
    }
    if (type === 'loading' || said.get(toast) === (type ?? '')) return
    said.set(toast, type ?? '')
    const cue = TOAST_CUE[type ?? ''] ?? 'info'
    const now = performance.now()
    // The same news drawn again in a new element isn't news.
    if (cue === lastToast.cue && now - lastToast.at < 250) return
    lastToast = { cue, at: now }
    hear(cue, toast, { alone: true })
  }

  const slid = (el: Element) => {
    const field = el as HTMLInputElement
    const num = (aria: string, own: string) => Number(el.getAttribute(aria) ?? own)
    const min = num('aria-valuemin', field.min || '0'), max = num('aria-valuemax', field.max || '100'), at = num('aria-valuenow', field.value)
    hear('tick', el, { pitch: 0.75 + 0.75 * Math.min(1, Math.max(0, (at - min) / (max - min || 1))) })
  }

  const changed = (el: Element, name: string | null, was: string | null) => {
    const now = name && el.getAttribute(name)
    if (now === was) return
    const role = el.getAttribute('role')
    switch (name) {
      case 'aria-checked':
      case 'aria-pressed':
        if (role === 'radio' || role === 'menuitemradio') return now === 'true' ? hear('step', el) : undefined
        if (now === 'true') return hear('on', el)
        return was === 'true' ? hear('off', el) : undefined
      case 'aria-selected':
        return now === 'true' && was !== null ? hear('step', el) : undefined
      case 'aria-expanded':
        return was === null ? undefined : hear(now === 'true' ? 'open' : 'close', el)
      case 'data-open':
        // Popups opened without a trigger of their own.
        return el.matches(POPUP) ? hear(now === null ? 'close' : 'open', el) : undefined
      case 'data-type':
        return el.matches(TOAST) ? toasted(el) : undefined
      case 'aria-invalid':
        return now === 'true' ? hear('error', el) : undefined
      case 'aria-valuenow':
      case 'aria-valuetext':
        return role === 'slider' || (el as HTMLInputElement).type === 'range' ? slid(el) : undefined
    }
  }

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'attributes') changed(r.target as Element, r.attributeName, r.oldValue)
      else for (const n of r.addedNodes) {
        if (!(n instanceof HTMLElement)) continue
        const toast = n.matches(TOAST) ? n : n.querySelector(TOAST)
        if (toast) toasted(toast)
        else {
          const popup = n.matches(POPUP) ? n : n.querySelector(POPUP)
          if (popup) hear('open', popup)
        }
      }
    }
  })
  observer.observe(root, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['aria-checked', 'aria-pressed', 'aria-selected', 'aria-expanded', 'aria-invalid', 'aria-valuenow', 'aria-valuetext', 'data-open', 'data-type'] })

  const touch = () => void (touched = performance.now())
  const drag = (e: Event) => void ((e as PointerEvent).buttons && touch())
  const click = (e: Event) => {
    touch()
    const el = (e.target as Element).closest?.(PRESSABLE)
    if (el) hear('tap', el)
  }
  const input = (e: Event) => {
    touch()
    if ((e.target as HTMLInputElement).type === 'range') slid(e.target as Element)
  }
  const on: [string, (e: Event) => void][] = [['pointerdown', touch], ['pointerup', touch], ['keydown', touch], ['pointermove', drag], ['click', click], ['input', input]]
  for (const [type, fn] of on) (type === 'click' || type === 'input' ? root : doc).addEventListener(type, fn, { capture: true, passive: true })

  return () => {
    observer.disconnect()
    for (const [type, fn] of on) (type === 'click' || type === 'input' ? root : doc).removeEventListener(type, fn, { capture: true })
  }
}
