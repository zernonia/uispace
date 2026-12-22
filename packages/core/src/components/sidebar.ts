// Sidebar: an app's navigation in labelled groups, with nested items that unfold, an active
// pill that glides to the current page, and a collapse button that shrinks it to icons.
// Items come from `groups`, or (as parts) are written out: then `value` and `openIds` in the
// state say which page is current and which sub-menus are open.
// With `collapseBelow`, in a container narrower than that it is a bar with a menu button: the
// navigation drops under it, and choosing a page, Escape or a press outside puts it away.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface SidebarItem { id: string; label: string; icon?: string; badge?: string; children?: { id: string; label: string }[] }
export interface SidebarGroup { id: string; label: string; items: SidebarItem[] }
export interface SidebarRow { id: string; label: string; icon: string; badge: string; active: boolean; open: boolean; hasChildren: boolean; children: { id: string; label: string; active: boolean }[] }

const SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const

export function createSidebar(options: { groups?: SidebarGroup[]; value?: string; collapsed?: boolean; collapseBelow?: number; onValueChange?: (e: { value: string }) => void; onCollapsedChange?: (e: { collapsed: boolean }) => void }) {
  let opts = options
  let groups = options.groups ?? []
  let value = options.value ?? groups[0]?.items[0]?.id ?? ''
  let collapsed = !!options.collapsed
  let below = options.collapseBelow ?? 0
  // In the bar form: is it, and is its menu open?
  let narrow = false
  let menu = false
  const open = new Set<string>()
  let root: HTMLElement | undefined
  let placed = false
  // Open the parent of the current page.
  const parentOf = (id: string) => groups.flatMap((g) => g.items).find((i) => i.children?.some((c) => c.id === id))?.id
  const p = parentOf(value)
  if (p) open.add(p)
  const rail = () => collapsed && !narrow
  const build = () => ({
    collapsed: rail(),
    narrow: narrow ? (menu ? 'open' : 'closed') : undefined,
    expanded: narrow ? menu : !collapsed,
    value,
    openIds: rail() ? [] : [...open],
    toggleLabel: narrow ? (menu ? 'Close menu' : 'Open menu') : collapsed ? 'Expand sidebar' : 'Collapse sidebar',
    groups: groups.map((g) => ({
      id: g.id,
      label: g.label,
      rows: g.items.map((i) => ({ id: i.id, label: i.label, icon: i.icon ?? i.label[0], badge: i.badge ?? '', active: i.id === value || !!i.children?.some((c) => c.id === value), open: open.has(i.id) && !rail(), hasChildren: !!i.children?.length, children: (i.children ?? []).map((c) => ({ ...c, active: c.id === value })) })) as SidebarRow[],
    })),
  })
  const s = store(build())
  const pill = () => {
    const target = root?.querySelector<HTMLElement>('[data-slot="sidebar-sublink"][aria-current], [data-slot="sidebar-link"][aria-current]')
    const marker = root?.querySelector<HTMLElement>('[data-slot="sidebar-pill"]')
    const nav = root?.querySelector<HTMLElement>('[data-slot="sidebar-nav"]')
    if (!marker || !nav) return
    if (!target || !target.offsetParent) {
      marker.style.opacity = '0'
      return
    }
    const r = target.getBoundingClientRect()
    const n = nav.getBoundingClientRect()
    const to = { translateY: r.top - n.top + nav.scrollTop, height: r.height, width: r.width, translateX: r.left - n.left }
    marker.style.opacity = '1'
    if (!placed || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(marker.style, { transform: `translate(${to.translateX}px, ${to.translateY}px)`, height: `${to.height}px`, width: `${to.width}px` })
      placed = true
    } else animate(marker, { ...to, ...timing(SPRING, marker) })
  }
  const update = () => {
    s.set(build())
    requestAnimationFrame(pill)
    // Sub-lists unfold with a transition; follow them.
    setTimeout(pill, 260)
  }
  let observer: ResizeObserver | undefined
  let around: ResizeObserver | undefined
  let stop = () => {}
  // The width that counts is the nearest size container's (what CSS @container sees), else the page's.
  const container = () => {
    for (let a = root?.parentElement; a; a = a.parentElement) if (/size/.test(getComputedStyle(a).containerType)) return a
    return document.documentElement
  }
  const measure = () => {
    const next = below > 0 && !!box && box.clientWidth > 0 && box.clientWidth < below
    if (next === narrow) return
    narrow = next
    menu = false
    placed = false
    update()
  }
  let box: HTMLElement | undefined
  const watch = () => {
    around?.disconnect()
    if (!root || !below) return measure()
    box = container()
    around = new ResizeObserver(measure)
    around.observe(box)
    measure()
  }
  /** Puts the menu away; focus goes back to its button when it was inside. */
  const shut = () => {
    if (!narrow || !menu) return
    const inside = root?.querySelector('[data-slot="sidebar-nav"]')?.contains(document.activeElement)
    menu = false
    update()
    if (inside) root?.querySelector<HTMLElement>('[data-slot="sidebar-toggle"]')?.focus()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      requestAnimationFrame(pill)
      if (el) {
        observer = new ResizeObserver(() => requestAnimationFrame(pill))
        observer.observe(el)
        const key = (e: KeyboardEvent) => {
          if (e.key !== 'Escape' || !narrow || !menu) return
          e.preventDefault()
          shut()
        }
        const outside = (e: PointerEvent) => {
          if (!el.contains(e.target as Node)) shut()
        }
        el.addEventListener('keydown', key)
        document.addEventListener('pointerdown', outside)
        stop = () => {
          el.removeEventListener('keydown', key)
          document.removeEventListener('pointerdown', outside)
        }
        watch()
      }
    },
    setOptions(next: { onValueChange?: (e: { value: string }) => void; onCollapsedChange?: (e: { collapsed: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    setGroups(next: SidebarGroup[] | undefined) {
      groups = next ?? []
      update()
    },
    setValue(next: string | undefined) {
      if (!next || next === value) return
      value = next
      update()
    },
    setCollapsed(next: boolean | undefined) {
      if (!!next === collapsed) return
      collapsed = !!next
      update()
    },
    setCollapseBelow(next: number | undefined) {
      if ((next ?? 0) === below) return
      below = next ?? 0
      watch()
    },
    select(id: string) {
      const item = groups.flatMap((g) => g.items).find((i) => i.id === id)
      if (item?.children?.length) {
        if (rail()) {
          collapsed = false
          opts.onCollapsedChange?.({ collapsed })
          open.add(id)
        } else if (open.has(id)) open.delete(id)
        else open.add(id)
        return update()
      }
      if (id === value) return shut()
      value = id
      update()
      shut()
      opts.onValueChange?.({ value })
    },
    /** Opens or closes a sub-menu written as parts (expanding a collapsed sidebar first). */
    expand(id: string) {
      if (rail()) {
        collapsed = false
        opts.onCollapsedChange?.({ collapsed })
        open.add(id)
      } else if (open.has(id)) open.delete(id)
      else open.add(id)
      update()
    },
    toggle() {
      if (narrow) {
        menu = !menu
        return update()
      }
      collapsed = !collapsed
      update()
      opts.onCollapsedChange?.({ collapsed })
    },
    destroy() {
      observer?.disconnect()
      around?.disconnect()
      stop()
    },
  }
}
