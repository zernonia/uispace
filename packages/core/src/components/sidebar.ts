// Sidebar: an app's navigation in labelled groups, with nested items that unfold, an active
// pill that glides to the current page, and a collapse button that shrinks it to icons.
// Items come from `groups`, or (as parts) are written out: then `value` and `openIds` in the
// state say which page is current and which sub-menus are open.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface SidebarItem { id: string; label: string; icon?: string; badge?: string; children?: { id: string; label: string }[] }
export interface SidebarGroup { id: string; label: string; items: SidebarItem[] }
export interface SidebarRow { id: string; label: string; icon: string; badge: string; active: boolean; open: boolean; hasChildren: boolean; children: { id: string; label: string; active: boolean }[] }

const SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const

export function createSidebar(options: { groups?: SidebarGroup[]; value?: string; collapsed?: boolean; onValueChange?: (e: { value: string }) => void; onCollapsedChange?: (e: { collapsed: boolean }) => void }) {
  let opts = options
  let groups = options.groups ?? []
  let value = options.value ?? groups[0]?.items[0]?.id ?? ''
  let collapsed = !!options.collapsed
  const open = new Set<string>()
  let root: HTMLElement | undefined
  let placed = false
  // Open the parent of the current page.
  const parentOf = (id: string) => groups.flatMap((g) => g.items).find((i) => i.children?.some((c) => c.id === id))?.id
  const p = parentOf(value)
  if (p) open.add(p)
  const build = () => ({
    collapsed,
    value,
    openIds: collapsed ? [] : [...open],
    toggleLabel: collapsed ? 'Expand sidebar' : 'Collapse sidebar',
    groups: groups.map((g) => ({
      id: g.id,
      label: g.label,
      rows: g.items.map((i) => ({ id: i.id, label: i.label, icon: i.icon ?? i.label[0], badge: i.badge ?? '', active: i.id === value || !!i.children?.some((c) => c.id === value), open: open.has(i.id) && !collapsed, hasChildren: !!i.children?.length, children: (i.children ?? []).map((c) => ({ ...c, active: c.id === value })) })) as SidebarRow[],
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
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      requestAnimationFrame(pill)
      if (el) {
        observer = new ResizeObserver(() => requestAnimationFrame(pill))
        observer.observe(el)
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
    select(id: string) {
      const item = groups.flatMap((g) => g.items).find((i) => i.id === id)
      if (item?.children?.length) {
        if (collapsed) {
          collapsed = false
          opts.onCollapsedChange?.({ collapsed })
          open.add(id)
        } else if (open.has(id)) open.delete(id)
        else open.add(id)
        return update()
      }
      if (id === value) return
      value = id
      update()
      opts.onValueChange?.({ value })
    },
    /** Opens or closes a sub-menu written as parts (expanding a collapsed sidebar first). */
    expand(id: string) {
      if (collapsed) {
        collapsed = false
        opts.onCollapsedChange?.({ collapsed })
        open.add(id)
      } else if (open.has(id)) open.delete(id)
      else open.add(id)
      update()
    },
    toggle() {
      collapsed = !collapsed
      update()
      opts.onCollapsedChange?.({ collapsed })
    },
    destroy() {
      observer?.disconnect()
    },
  }
}
