// Image annotator: press anywhere on a picture to leave a comment there. Pins can be dragged, answered
// and settled. Each thread is a UI SDK popover, so focus, Escape and pressing away come from it.
import { bindDrag } from '@ui-sdk/core'
import { ownEscape } from '../escape'
import { clamp } from '../physics'
import { store } from '../store'

export interface AnnotatorNote { id: string; author: string; image?: string; text: string; time?: string }
export interface AnnotatorPin {
  id: string
  /** Where it is, from 0 to 1 across and down the picture. */
  x: number
  y: number
  notes: AnnotatorNote[]
  resolved?: boolean
}
type Options = {
  src: string
  pins: AnnotatorPin[]
  me: { name: string; image?: string }
  alt?: string
  readonly?: boolean
  onChange?: (e: { pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }) => void
}
let made = 0
const PANEL = '[data-part="image-annotator-panel"]'

export function createImageAnnotator(options: Options) {
  let opts = options
  let pins = options.pins ?? []
  let draft: AnnotatorPin | null = null
  let openId = ''
  let settled = false
  let moving = ''
  let root: HTMLElement | undefined
  let stopDrag: (() => void) | undefined
  let free: (() => void) | undefined
  let quiet = false
  let late: ReturnType<typeof setTimeout> | undefined
  const me = () => opts.me ?? { name: 'You' }
  const view = () => {
    const open = pins.filter((p) => !p.resolved).length, done = pins.length - open
    // A pin keeps its number whether or not the settled ones are showing.
    const list = [...pins.map((p, i) => ({ p, n: i + 1 })), ...(draft ? [{ p: draft, n: pins.length + 1 }] : [])].filter(({ p }) => settled || !p.resolved || p.id === openId)
    return {
      src: opts.src, alt: opts.alt ?? '', settled, done, moving, writable: !opts.readonly,
      count: open === 1 ? '1 open comment' : `${open} open comments`, doneLabel: `${settled ? 'Hide' : 'Show'} ${done} settled`,
      pins: list.map(({ p, n }) => ({
        id: p.id, n, x: `${(p.x * 100).toFixed(3)}%`, y: `${(p.y * 100).toFixed(3)}%`, open: p.id === openId, resolved: !!p.resolved, isNew: !p.notes.length, moving: p.id === moving,
        face: p.notes[0]?.image ?? (p.notes.length ? '' : (me().image ?? '')), notes: p.notes.map((x) => ({ id: x.id, author: x.author, image: x.image ?? '', text: x.text, time: x.time ?? '', initial: x.author.slice(0, 1) })),
        label: p.notes.length ? `Comment ${n} by ${p.notes[0].author}: ${p.notes[0].text}${p.resolved ? ' (settled)' : ''}` : 'New comment', title: p.notes.length ? `Comment ${n}` : 'New comment',
        hint: p.notes.length ? 'Reply' : 'What do you see here?', send: p.notes.length ? 'Reply' : 'Comment', settle: p.resolved ? 'Reopen' : 'Settle',
      })),
    }
  }
  const s = store(view())
  const refresh = () => s.set(view())
  const find = (id: string) => pins.find((p) => p.id === id)
  const change = (id: string, next: Partial<AnnotatorPin>, action: 'reply' | 'move' | 'resolve' | 'reopen') => {
    pins = pins.map((p) => (p.id === id ? { ...p, ...next } : p))
    refresh()
    opts.onChange?.({ pins, pin: find(id)!, action })
  }
  const box = (id: string) => [...document.querySelectorAll<HTMLElement>(PANEL)].find((e) => e.dataset.pin === id)?.querySelector('textarea') ?? null
  const photo = () => root?.querySelector<HTMLElement>('[data-slot="image-annotator-photo"]') ?? null
  const start = (x: number, y: number) => {
    if (opts.readonly) return
    draft = { id: `new-${++made}`, x: clamp(x, 0, 1), y: clamp(y, 0, 1), notes: [] }
    refresh()
    // The pin has to be in the page before its popover can open beside it.
    const { id } = draft
    requestAnimationFrame(() => { if (draft?.id === id) { openId = id; refresh() } })
  }
  // Pressing away from an open comment only closes it. Asked on the window, before the popover hears the press.
  const note = () => { quiet = openId !== '' }
  const onDown = (e: PointerEvent) => {
    const pin = (e.target as Element).closest<HTMLElement>('[data-pin]')
    if (e.button || !pin || opts.readonly || !find(pin.dataset.pin!)) return
    const id = pin.dataset.pin!, from = find(id)!, r = photo()!.getBoundingClientRect()
    let at = { x: from.x, y: from.y }, moved = false
    stopDrag = bindDrag(pin, e, {
      threshold: 4,
      onStart: () => { moved = true; openId = ''; moving = id },
      onMove: (m) => { at = { x: clamp(from.x + (m.x - e.clientX) / r.width, 0, 1), y: clamp(from.y + (m.y - e.clientY) / r.height, 0, 1) }; pins = pins.map((p) => (p.id === id ? { ...p, ...at } : p)); refresh() },
      onEnd: (_, canceled) => {
        moving = ''
        if (!moved) return
        // The click at the end of a drag isn't a press.
        const stop = (c: Event) => { c.stopPropagation(); c.preventDefault() }
        root?.addEventListener('click', stop, { capture: true, once: true })
        setTimeout(() => root?.removeEventListener('click', stop, { capture: true }), 60)
        change(id, canceled ? { x: from.x, y: from.y } : at, 'move')
      },
    })
  }
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('[data-pin], button') || !(e.target as Element).closest('[data-slot="image-annotator-photo"]')) return
    if (quiet) { quiet = false; return }
    const r = photo()!.getBoundingClientRect()
    start((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
  }
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement
    const panel = t.closest?.<HTMLElement>(PANEL)
    if (panel && t.tagName === 'TEXTAREA' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); api.send(panel.dataset.pin!); return }
    const pin = root?.contains(t) ? t.closest<HTMLElement>('[data-pin]') : null
    const by = ({ ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0], ArrowUp: [0, -0.01], ArrowDown: [0, 0.01] } as Record<string, number[]>)[e.key]
    const p = pin && find(pin.dataset.pin!)
    if (!by || !p || opts.readonly) return
    e.preventDefault()
    const k = e.shiftKey ? 5 : 1
    change(p.id, { x: clamp(p.x + by[0] * k, 0, 1), y: clamp(p.y + by[1] * k, 0, 1) }, 'move')
  }

  const api = {
    ...s,
    setOpen(id: string, open: boolean) {
      if (open) openId = id
      else if (openId === id) openId = ''
      else return
      // A comment nobody wrote leaves no pin behind.
      // Its popover is let go of first: a framework that takes both away at once would close what is gone.
      if (!open && draft?.id === id) { clearTimeout(late); late = setTimeout(() => { if (draft?.id === id && openId !== id) { draft = null; refresh() } }, 160) }
      refresh()
    },
    /** Sends what is written in a pin's box. */
    send(id: string) {
      const area = box(id), text = area?.value.trim() ?? ''
      if (!text) { area?.focus(); return }
      const note: AnnotatorNote = { id: `note-${++made}`, author: me().name, image: me().image, text, time: 'Just now' }
      area!.value = ''
      if (draft?.id === id) {
        const pin = { ...draft, notes: [note] }
        draft = null
        pins = [...pins, pin]
        refresh()
        opts.onChange?.({ pins, pin, action: 'add' })
      } else { const p = find(id); if (p) change(id, { notes: [...p.notes, note], resolved: false }, 'reply') }
    },
    settle(id: string) {
      const p = find(id)
      if (!p) return
      const resolved = !p.resolved
      if (resolved) openId = ''
      change(id, { resolved }, resolved ? 'resolve' : 'reopen')
    },
    toggleSettled() { settled = !settled; refresh() },
    /** Starts a comment in the middle of the picture, for those who don't use a pointer: the arrow keys move it once it is written. */
    add() { start(0.5, 0.5) },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      free = ownEscape()
      window.addEventListener('pointerdown', note, true)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('click', onClick)
      document.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange } },
    setSrc(src: string) { opts = { ...opts, src }; refresh() },
    setPins(next: AnnotatorPin[]) { if (next === pins) return; pins = next ?? []; refresh() },
    setMe(next: Options['me']) { opts = { ...opts, me: next }; refresh() },
    setAlt(alt?: string) { opts = { ...opts, alt }; refresh() },
    setReadonly(readonly?: boolean) { opts = { ...opts, readonly }; refresh() },
    destroy() {
      stopDrag?.()
      clearTimeout(late)
      free?.()
      window.removeEventListener('pointerdown', note, true)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      root = undefined
    },
  }
  return api
}
