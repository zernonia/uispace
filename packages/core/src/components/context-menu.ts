// Context menu: right-click (or long-press, or Shift+F10 / the menu key) on an area opens a
// menu at the pointer. Arrow keys move, Enter picks, Escape or clicking away closes.
// The items come from `items`, or (as parts, with no `items`) from the ContextMenuItem
// elements inside the menu, read from the page when needed. Listeners sit on the root.
import { store } from '../store'

export interface MenuEntry { id: string; label?: string; shortcut?: string; danger?: boolean; separator?: boolean; disabled?: boolean }
export interface MenuRow extends MenuEntry { highlighted: boolean }

export function createContextMenu(options: { items?: MenuEntry[]; onSelect?: (e: { item: MenuEntry }) => void }) {
  let opts = options
  let items = options.items ?? []
  let root: HTMLElement | undefined
  let press = 0
  const rows = (highlight: string | null): MenuRow[] => items.map((i) => ({ ...i, highlighted: i.id === highlight }))
  const s = store({ open: false, x: 0, y: 0, rows: rows(null), highlight: null as string | null })
  const menu = () => root?.querySelector<HTMLElement>('[data-slot="context-menu-content"]') ?? undefined
  // Items written as parts: the menu's item elements, in order.
  const fromPage = (): MenuEntry[] => [...(menu()?.querySelectorAll<HTMLButtonElement>('[data-slot="context-menu-item"]') ?? [])]
    .map((b) => ({ id: b.dataset.value ?? '', label: b.textContent?.trim() ?? '', disabled: b.disabled, danger: b.hasAttribute('data-danger') }))
  const all = () => (items.length ? items : fromPage())
  const usable = () => all().filter((i) => !i.separator && !i.disabled)
  const openAt = (clientX: number, clientY: number) => {
    s.set({ open: true, x: clientX, y: clientY, highlight: null, rows: rows(null) })
    // Once it is drawn: keep it on screen (flip left or up where it would overflow), then focus it.
    requestAnimationFrame(() => {
      const m = menu()
      if (!m) return
      const r = m.getBoundingClientRect()
      const x = clientX + r.width > innerWidth - 8 ? Math.max(8, clientX - r.width) : clientX
      const y = clientY + r.height > innerHeight - 8 ? Math.max(8, clientY - r.height) : clientY
      if (x !== clientX || y !== clientY) s.set({ x, y })
      m.focus()
    })
  }
  const close = (refocus = false) => {
    if (!s.getState().open) return
    s.set({ open: false, highlight: null, rows: rows(null) })
    if (refocus) root?.querySelector<HTMLElement>('[data-slot="context-menu-target"]')?.focus()
  }
  const move = (step: number) => {
    const list = usable()
    if (!list.length) return
    const at = list.findIndex((i) => i.id === s.getState().highlight)
    const next = list[(at + step + list.length) % list.length] ?? list[0]
    s.set({ highlight: next.id, rows: rows(next.id) })
  }
  const choose = (id: string) => {
    const item = all().find((i) => i.id === id)
    if (!item || item.separator || item.disabled) return
    close(true)
    opts.onSelect?.({ item })
  }
  const targetOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('[data-slot="context-menu-target"]') ?? null
  const onContext = (e: MouseEvent) => {
    if (!targetOf(e)) return
    e.preventDefault()
    openAt(e.clientX, e.clientY)
  }
  const onKey = (e: KeyboardEvent) => {
    const target = targetOf(e)
    if (target) {
      if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
        e.preventDefault()
        const r = target.getBoundingClientRect()
        openAt(r.left + r.width / 2, r.top + r.height / 2)
      }
      return
    }
    if (!s.getState().open) return
    if (e.key === 'ArrowDown') move(1)
    else if (e.key === 'ArrowUp') move(-1)
    else if (e.key === 'Enter' || e.key === ' ') {
      const id = s.getState().highlight
      if (id) choose(id)
    } else if (e.key === 'Escape' || e.key === 'Tab') close(e.key === 'Escape')
    else return
    e.preventDefault()
  }
  const onOutside = (e: PointerEvent) => {
    if (!s.getState().open) return
    const m = menu()
    if (m && !m.contains(e.target as Node)) close()
  }
  const onScroll = () => close()
  // Touch: a long press opens the menu.
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch' || !targetOf(e)) return
    clearTimeout(press)
    press = window.setTimeout(() => openAt(e.clientX, e.clientY), 500)
  }
  const cancelPress = () => clearTimeout(press)
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('contextmenu', onContext)
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('pointerdown', onDown)
      el?.addEventListener('pointerup', cancelPress)
      el?.addEventListener('pointercancel', cancelPress)
      document.addEventListener('pointerdown', onOutside, true)
      window.addEventListener('scroll', onScroll, true)
      window.addEventListener('blur', onScroll)
    },
    setOptions(next: { onSelect?: (e: { item: MenuEntry }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: MenuEntry[] | undefined) {
      items = next ?? []
      s.set({ rows: rows(s.getState().highlight) })
    },
    hover(id: string) {
      const item = all().find((i) => i.id === id)
      if (!item || item.separator || item.disabled || s.getState().highlight === id) return
      s.set({ highlight: id, rows: rows(id) })
    },
    select: choose,
    close: () => close(),
    destroy() {
      clearTimeout(press)
      root?.removeEventListener('contextmenu', onContext)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointerup', cancelPress)
      root?.removeEventListener('pointercancel', cancelPress)
      document.removeEventListener('pointerdown', onOutside, true)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('blur', onScroll)
    },
  }
}
