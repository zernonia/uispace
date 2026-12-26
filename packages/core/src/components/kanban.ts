// Kanban: columns of cards you drag between and within columns. The card follows the
// pointer, the others make room with a spring, and it drops into place. Keyboard: Space
// picks a card up, arrows move it, Space drops it.
import { animate, utils } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface KanbanPerson { name: string; src?: string }
export interface KanbanCard {
  id: string
  title: string
  tag?: string
  /** The tag's colour, as a hue (0 to 360). Without it the tag takes the accent. */
  hue?: number
  /** A picture across the top of the card. */
  image?: string
  /** Faces at the foot of the card. */
  people?: KanbanPerson[]
}
export interface KanbanColumn { id: string; title: string; cards: KanbanCard[] }

const SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const

export function createKanban(options: { columns: KanbanColumn[]; onMove?: (e: { card: KanbanCard; from: string; to: string; index: number }) => void }) {
  let opts = options
  let columns = (options.columns ?? []).map((c) => ({ ...c, cards: [...c.cards] }))
  let root: HTMLElement | undefined
  let lifted: string | null = null
  const s = store({ columns, dragging: null as string | null, lifted: null as string | null })
  const where = (id: string) => {
    for (const c of columns) {
      const i = c.cards.findIndex((k) => k.id === id)
      if (i >= 0) return { col: c, i }
    }
    return null
  }
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  // A box whose height changed eases to the new one instead of jumping.
  const grow = (el: HTMLElement, from: number) => {
    utils.remove(el)
    el.style.removeProperty('height')
    const to = el.offsetHeight
    if (Math.abs(from - to) > 0.5) animate(el, { height: [`${from}px`, `${to}px`], duration: 240, ease: 'outCubic', onComplete: () => el.style.removeProperty('height') })
  }
  // FLIP every card between a state change and the next frame, and ease the columns' heights.
  const glide = (change: () => void, skip?: string) => {
    const before = new Map<string, DOMRect>()
    root?.querySelectorAll<HTMLElement>('[data-slot="kanban-card"]').forEach((el) => before.set(el.dataset.id!, el.getBoundingClientRect()))
    const tall = new Map([...(root?.querySelectorAll<HTMLElement>('[data-slot="kanban-column"]') ?? [])].map((el) => [el, el.offsetHeight]))
    change()
    if (!root || still()) return
    requestAnimationFrame(() => {
      tall.forEach((h, el) => { if (el.isConnected) grow(el, h) })
      root?.querySelectorAll<HTMLElement>('[data-slot="kanban-card"]').forEach((el) => {
        // Measured where it will rest, not part-way through its last move.
        utils.remove(el)
        el.style.removeProperty('transform')
        const was = before.get(el.dataset.id!)
        if (!was || el.dataset.id === skip) return
        const now = el.getBoundingClientRect()
        const dx = was.left - now.left
        const dy = was.top - now.top
        if (Math.abs(dx) + Math.abs(dy) > 0.5) animate(el, { translateX: [dx, 0], translateY: [dy, 0], ...timing(SPRING, el), onComplete: () => el.style.removeProperty('transform') })
      })
    })
  }
  const place = (id: string, colId: string, index: number) => {
    const from = where(id)
    if (!from) return
    const to = columns.find((c) => c.id === colId)
    if (!to) return
    if (from.col.id === to.id && (from.i === index || from.i + 1 === index) && !lifted) return
    const [card] = from.col.cards.splice(from.i, 1)
    const at = from.col.id === to.id && from.i < index ? index - 1 : index
    to.cards.splice(Math.max(0, Math.min(at, to.cards.length)), 0, card)
    columns = columns.map((c) => ({ ...c, cards: [...c.cards] }))
  }
  // Pointer drag: a floating copy follows the pointer; the slot under it moves live.
  let drag: { id: string; ghost: HTMLElement; dx: number; dy: number; from: string; moved: boolean; x0: number; y0: number } | null = null
  const slotAt = (x: number, y: number) => {
    const colEl = [...root!.querySelectorAll<HTMLElement>('[data-slot="kanban-column"]')].find((c) => {
      const r = c.getBoundingClientRect()
      return x >= r.left && x <= r.right
    })
    if (!colEl) return null
    const cards = [...colEl.querySelectorAll<HTMLElement>('[data-slot="kanban-card"]')].filter((c) => c.dataset.id !== drag?.id)
    let index = cards.length
    for (let i = 0; i < cards.length; i++) {
      const r = cards[i].getBoundingClientRect()
      if (y < r.top + r.height / 2) {
        index = i
        break
      }
    }
    // Index among all cards in the column, counting the dragged one where it sits now.
    const col = columns.find((c) => c.id === colEl.dataset.id)!
    const ids = col.cards.map((c) => c.id).filter((i) => i !== drag?.id)
    const target = ids[index]
    return { col: col.id, index: target ? col.cards.findIndex((c) => c.id === target) : col.cards.length }
  }
  const onMove = (e: PointerEvent) => {
    if (!drag) return
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 4) return
    if (!drag.moved) {
      drag.moved = true
      drag.ghost.style.display = ''
      // The board keeps its height while a card is in the air, so the page around it stays still.
      if (root) {
        utils.remove(root)
        root.style.height = `${root.offsetHeight}px`
      }
      s.set({ dragging: drag.id })
    }
    drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px) rotate(2deg)`
    const slot = slotAt(e.clientX, e.clientY)
    if (!slot) return
    const now = where(drag.id)!
    const same = now.col.id === slot.col && (slot.index === now.i || slot.index === now.i + 1)
    if (same) return
    glide(() => {
      place(drag!.id, slot.col, slot.index)
      s.set({ columns })
    }, drag.id)
  }
  const onUp = () => {
    if (!drag) return
    const d = drag
    drag = null
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    if (!d.moved) {
      d.ghost.remove()
      return
    }
    const target = root?.querySelector<HTMLElement>(`[data-slot="kanban-card"][data-id="${CSS.escape(d.id)}"]`)
    const r = target?.getBoundingClientRect()
    const finish = () => {
      d.ghost.remove()
      s.set({ dragging: null })
      if (root && !drag?.moved) {
        if (still()) root.style.removeProperty('height')
        else grow(root, root.offsetHeight)
      }
      const now = where(d.id)!
      opts.onMove?.({ card: now.col.cards[now.i], from: d.from, to: now.col.id, index: now.i })
    }
    if (r && !still()) animate(d.ghost, { transform: `translate(${r.left}px, ${r.top}px) rotate(0deg)`, duration: 260, ease: 'outCubic', onComplete: finish })
    else finish()
  }
  const onDown = (e: PointerEvent) => {
    const card = (e.target as Element).closest<HTMLElement>('[data-slot="kanban-card"]')
    if (!card || e.button !== 0 || !root?.contains(card)) return
    e.preventDefault()
    const r = card.getBoundingClientRect()
    const ghost = card.cloneNode(true) as HTMLElement
    ghost.removeAttribute('data-id')
    ghost.setAttribute('data-slot', 'kanban-ghost')
    ghost.setAttribute('data-us', '')
    Object.assign(ghost.style, { position: 'fixed', left: '0', top: '0', width: `${r.width}px`, margin: '0', pointerEvents: 'none', zIndex: '60', display: 'none', transform: `translate(${r.left}px, ${r.top}px)` })
    document.body.append(ghost)
    drag = { id: card.dataset.id!, ghost, dx: e.clientX - r.left, dy: e.clientY - r.top, from: where(card.dataset.id!)!.col.id, moved: false, x0: e.clientX, y0: e.clientY }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }
  const onKey = (e: KeyboardEvent) => {
    const card = (e.target as Element).closest<HTMLElement>('[data-slot="kanban-card"]')
    if (!card) return
    const id = card.dataset.id!
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      if (lifted === id) {
        lifted = null
        const now = where(id)!
        s.set({ lifted: null })
        opts.onMove?.({ card: now.col.cards[now.i], from: now.col.id, to: now.col.id, index: now.i })
      } else {
        lifted = id
        s.set({ lifted: id })
      }
      return
    }
    if (lifted !== id) return
    const now = where(id)!
    const ci = columns.indexOf(now.col)
    let target: { col: string; index: number } | null = null
    if (e.key === 'ArrowUp' && now.i > 0) target = { col: now.col.id, index: now.i - 1 }
    else if (e.key === 'ArrowDown' && now.i < now.col.cards.length - 1) target = { col: now.col.id, index: now.i + 2 }
    else if (e.key === 'ArrowLeft' && ci > 0) target = { col: columns[ci - 1].id, index: Math.min(now.i, columns[ci - 1].cards.length) }
    else if (e.key === 'ArrowRight' && ci < columns.length - 1) target = { col: columns[ci + 1].id, index: Math.min(now.i, columns[ci + 1].cards.length) }
    else if (e.key === 'Escape') {
      lifted = null
      s.set({ lifted: null })
    }
    if (!target) return
    e.preventDefault()
    const t = target
    glide(() => {
      place(id, t.col, t.index)
      s.set({ columns })
    })
    requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-slot="kanban-card"][data-id="${CSS.escape(id)}"]`)?.focus())
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerdown', onDown)
      el?.addEventListener('keydown', onKey)
    },
    setOptions(next: { onMove?: (e: { card: KanbanCard; from: string; to: string; index: number }) => void }) {
      opts = { ...opts, ...next }
    },
    setColumns(next: KanbanColumn[]) {
      columns = (next ?? []).map((c) => ({ ...c, cards: [...c.cards] }))
      s.set({ columns })
    },
    destroy() {
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      drag?.ghost.remove()
    },
  }
}
