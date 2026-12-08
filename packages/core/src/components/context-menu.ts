// Context menu: right-click (or long-press, or Shift+F10 / the menu key) on an area opens a
// menu at the pointer. Arrow keys move, Enter picks, Escape or clicking away closes.
import { store } from '../store'

export interface MenuEntry { id: string; label?: string; shortcut?: string; danger?: boolean; separator?: boolean; disabled?: boolean }
export interface MenuRow extends MenuEntry { highlighted: boolean }

export function createContextMenu(options: { items: MenuEntry[]; onSelect?: (e: { item: MenuEntry }) => void }) {
  let opts = options
  let items = options.items ?? []
  let root: HTMLElement | undefined
  let press = 0
  const rows = (highlight: string | null): MenuRow[] => items.map((i) => ({ ...i, highlighted: i.id === highlight }))
  const s = store({ open: false, x: 0, y: 0, rows: rows(null), highlight: null as string | null })
  const usable = () => items.filter((i) => !i.separator && !i.disabled)
  const focusMenu = () => requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-slot="context-menu-content"]')?.focus())
  const openAt = (clientX: number, clientY: number) => {
    // Keep the menu on screen: flip left/up when it would overflow.
    const w = 220
    const h = items.length * 34 + 12
    const x = clientX + w > innerWidth - 8 ? Math.max(8, clientX - w) : clientX
    const y = clientY + h > innerHeight - 8 ? Math.max(8, clientY - h) : clientY
    s.set({ open: true, x, y, highlight: null, rows: rows(null) })
    focusMenu()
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
    const item = items.find((i) => i.id === id)
    if (!item || item.separator || item.disabled) return
    close(true)
    opts.onSelect?.({ item })
  }
  const onContext = (e: MouseEvent) => {
    e.preventDefault()
    openAt(e.clientX, e.clientY)
  }
  const onTargetKey = (e: KeyboardEvent) => {
    if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
      e.preventDefault()
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
      openAt(r.left + r.width / 2, r.top + r.height / 2)
    }
  }
  const onMenuKey = (e: KeyboardEvent) => {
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
    const menu = root?.querySelector('[data-slot="context-menu-content"]')
    if (menu && !menu.contains(e.target as Node)) close()
  }
  const onScroll = () => close()
  // Touch: a long press opens the menu.
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return
    clearTimeout(press)
    press = window.setTimeout(() => openAt(e.clientX, e.clientY), 500)
  }
  const cancelPress = () => clearTimeout(press)
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      const target = el?.querySelector<HTMLElement>('[data-slot="context-menu-target"]')
      target?.addEventListener('contextmenu', onContext)
      target?.addEventListener('keydown', onTargetKey)
      target?.addEventListener('pointerdown', onDown)
      target?.addEventListener('pointerup', cancelPress)
      target?.addEventListener('pointercancel', cancelPress)
      el?.addEventListener('keydown', onMenuKey)
      document.addEventListener('pointerdown', onOutside, true)
      window.addEventListener('scroll', onScroll, true)
      window.addEventListener('blur', onScroll)
    },
    setOptions(next: { onSelect?: (e: { item: MenuEntry }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: MenuEntry[]) {
      items = next ?? []
      s.set({ rows: rows(s.getState().highlight) })
    },
    hover(id: string) {
      const item = items.find((i) => i.id === id)
      if (!item || item.separator || item.disabled || s.getState().highlight === id) return
      s.set({ highlight: id, rows: rows(id) })
    },
    select: choose,
    close: () => close(),
    destroy() {
      clearTimeout(press)
      root?.removeEventListener('keydown', onMenuKey)
      document.removeEventListener('pointerdown', onOutside, true)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('blur', onScroll)
    },
  }
}
