// Sidebar: an app's navigation in labelled groups, with an active pill that glides to the current
// page and items that unfold (or slide to a page of their own). It collapses to icons, whose names
// and sub-menus come out beside them, or slides away and peeks back when the pointer reaches the
// edge; its edge can be dragged; it filters as you type.
// Items come from `groups`, or (as parts) are written out: then `value`, `openIds` and `closed` in
// the state say which page is current, which sub-menus are open and which groups are folded.
// Inside a `[data-slot="sidebar-layout"]` it works with the page around it: buttons marked
// `[data-slot="sidebar-open"]` open and close it, and the page moves over.
// With `collapseBelow`, in a container narrower than that it is a bar with a menu button, or
// (`phone="drawer"`) a drawer over the page.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { ownEscape } from '../escape'
import { clamp } from '../physics'
import { store } from '../store'
import { timing } from '../motion'

export type SidebarStatus = 'online' | 'away' | 'busy' | 'offline'
export interface SidebarChild { id: string; label: string; href?: string; badge?: string }
export interface SidebarItem {
  id: string
  label: string
  /** An emoji or letters, the path of a 24 × 24 line icon (`M4 7h16…`), or a picture’s address. */
  icon?: string
  badge?: string
  /** A quiet note at the end of the row: a shortcut, a count. */
  hint?: string
  href?: string
  /** A coloured tile behind the icon: any CSS colour. */
  tint?: string
  status?: SidebarStatus
  /** Names a button that shows on hover, and reports `action`. */
  action?: string
  children?: SidebarChild[]
}
export interface SidebarGroup { id: string; label: string; items: SidebarItem[]; collapsible?: boolean; closed?: boolean }
/** A workspace, an account, or an entry in one of their menus. */
export interface SidebarChoice { id: string; label: string; detail?: string; icon?: string; tint?: string }
export interface SidebarUser { name: string; detail?: string; image?: string; menu?: SidebarChoice[] }
export interface SidebarIcon { path: string; src: string; text: string }
export interface SidebarRow {
  id: string; label: string; icon: string; badge: string; hint: string; href: string; tint: string; status: string; action: string
  active: boolean; open: boolean; hasChildren: boolean; children: { id: string; label: string; href: string; badge: string; active: boolean }[]
}
export type SidebarVariant = 'card' | 'plain' | 'floating' | 'inset'
/** What choosing a page reports. For a link, `preventDefault()` stops the browser so your router can take `href`. */
export interface SidebarChange { value: string; href?: string; preventDefault: () => void }

export interface SidebarOptions {
  groups?: SidebarGroup[]
  value?: string
  collapsed?: boolean
  collapse?: 'icons' | 'hidden' | 'none'
  variant?: SidebarVariant
  side?: 'left' | 'right'
  submenu?: 'unfold' | 'drill'
  resizable?: boolean
  width?: number
  minWidth?: number
  maxWidth?: number
  shortcut?: string
  collapseBelow?: number
  phone?: 'bar' | 'drawer'
  brand?: string
  logo?: string
  search?: string
  workspaces?: SidebarChoice[]
  workspace?: string
  user?: SidebarUser
  onValueChange?: (e: SidebarChange) => void
  onCollapsedChange?: (e: { collapsed: boolean }) => void
  onWidthChange?: (e: { width: number }) => void
  onWorkspaceChange?: (e: { value: string }) => void
  onAction?: (e: { value: string; from: 'item' | 'account' }) => void
}

const SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const
const slot = (name: string) => `[data-slot="sidebar-${name}"]`
const LINKS = `${slot('link')}, ${slot('sublink')}`
/** How far below its smallest width the edge is dragged before the sidebar collapses. */
const SNAP = 56
const say = (e: Element) => (e.querySelector(slot('text')) ?? e).textContent?.trim() ?? ''
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** How an icon is drawn: a line icon from its path, a picture from its address, or text. */
export function sidebarIcon(icon = ''): SidebarIcon {
  if (/^[Mm]\s*-?[\d.]/.test(icon)) return { path: icon, src: '', text: '' }
  if (/^(https?:|data:|blob:|\.{0,2}\/)/.test(icon)) return { path: '', src: icon, text: '' }
  return { path: '', src: '', text: icon }
}

export function createSidebar(options: SidebarOptions) {
  let opts = options
  let groups = options.groups ?? []
  let value = options.value ?? groups[0]?.items[0]?.id ?? ''
  let collapsed = !!options.collapsed
  let workspace = options.workspace ?? options.workspaces?.[0]?.id ?? ''
  let width = options.width ?? 0
  let peek = false
  let query = ''
  // The rail's flyout: the item whose sub-menu is out beside it.
  let fly = ''
  // On a small screen: is it one, and is the menu open?
  let narrow = false
  let menu = false
  const open = new Set<string>()
  let closed: Record<string, boolean> = {}
  let root: HTMLElement | undefined
  let layout: HTMLElement | null = null
  let placed = false
  let pressed: MouseEvent | undefined
  let stopDrag: (() => void) | undefined
  let releaseEscape: (() => void) | undefined
  let flyTimer: ReturnType<typeof setTimeout> | undefined
  let stillTimer: ReturnType<typeof setTimeout> | undefined
  let peekTimer: ReturnType<typeof setTimeout> | undefined
  const $ = (sel: string) => root?.querySelector<HTMLElement>(sel) ?? null
  const $$ = (sel: string) => [...(root?.querySelectorAll<HTMLElement>(sel) ?? [])]
  // Open the parent of the current page.
  const parentOf = (id: string) => groups.flatMap((g) => g.items).find((i) => i.children?.some((c) => c.id === id))?.id
  const first = parentOf(value)
  if (first) open.add(first)

  const mode = () => opts.collapse ?? 'icons'
  const drawer = () => narrow && opts.phone === 'drawer'
  const rail = () => collapsed && mode() === 'icons' && !narrow
  const hidden = () => collapsed && mode() === 'hidden' && !narrow
  const least = () => opts.minWidth ?? 200
  const most = () => opts.maxWidth ?? 420
  const place = () => opts.workspaces?.find((w) => w.id === workspace) ?? opts.workspaces?.[0]
  const row = (i: SidebarItem): SidebarRow => ({
    id: i.id, label: i.label, icon: i.icon ?? i.label[0], badge: i.badge ?? '', hint: i.hint ?? '', href: i.href ?? '', tint: i.tint ?? '', status: i.status ?? '', action: i.action ?? '',
    active: i.id === value || !!i.children?.some((c) => c.id === value),
    open: rail() ? fly === i.id : open.has(i.id) || (!!query && !!i.children?.length),
    hasChildren: !!i.children?.length,
    children: (i.children ?? []).map((c) => ({ id: c.id, label: c.label, href: c.href ?? '', badge: c.badge ?? '', active: c.id === value })),
  })
  const build = () => ({
    collapsed: rail(),
    hidden: hidden() ? (peek ? 'peek' : 'away') : undefined,
    narrow: narrow && !drawer() ? (menu ? 'open' : 'closed') : undefined,
    drawer: drawer() ? (menu ? 'open' : 'closed') : undefined,
    expanded: narrow ? menu : !collapsed,
    variant: opts.variant ?? 'card',
    side: opts.side ?? 'left',
    submenu: opts.submenu ?? 'unfold',
    resizable: !!opts.resizable,
    width: Math.round(width || root?.offsetWidth || 0),
    minWidth: least(),
    maxWidth: most(),
    value,
    openIds: rail() ? (fly ? [fly] : []) : query ? [...new Set([...open, ...$$(`${slot('item')}[data-value]`).map((e) => e.dataset.value!)])] : [...open],
    closed: query ? {} : closed,
    query,
    toggleLabel: narrow ? (menu ? 'Close menu' : 'Open menu') : mode() === 'hidden' ? (collapsed ? 'Show sidebar' : 'Hide sidebar') : collapsed ? 'Expand sidebar' : 'Collapse sidebar',
    canToggle: mode() !== 'none' || narrow,
    brand: opts.brand ?? '',
    logo: opts.logo ?? '',
    search: opts.search ?? '',
    workspaces: opts.workspaces ?? [],
    workspace,
    place: place()?.label ?? '',
    placeDetail: place()?.detail ?? '',
    placeIcon: place()?.icon ?? place()?.label[0] ?? '',
    placeTint: place()?.tint ?? '',
    userName: opts.user?.name ?? '',
    userDetail: opts.user?.detail ?? '',
    userImage: opts.user?.image ?? '',
    userMenu: opts.user?.menu ?? [],
    groups: groups.map((g) => ({ id: g.id, label: g.label, collapsible: !!g.collapsible, closed: !query && (closed[g.id] ?? !!g.closed), rows: g.items.map(row) })),
  })
  const s = store(build())

  // ------------------------------------------------------------------ the pill
  const pill = () => {
    const marker = $(slot('pill')), nav = $(slot('nav'))
    if (!marker || !nav) return
    let target = $(`:is(${LINKS})[aria-current]`)
    // As icons, or folded away, a sub-page is marked on its parent.
    if (target?.matches(slot('sublink')) && (rail() || !target.closest(`${slot('item')}[data-open]`))) target = target.closest(slot('item'))?.querySelector<HTMLElement>(slot('link')) ?? target
    if (!target || !target.offsetParent || target.closest('[data-out], [data-closed]') || (opts.submenu === 'drill' && $(`${slot('item')}[data-open]`)?.contains(target) === false && !rail() && !!open.size)) {
      marker.style.opacity = '0'
      placed = false
      return
    }
    const r = target.getBoundingClientRect(), n = nav.getBoundingClientRect()
    const to = { translateY: r.top - n.top + nav.scrollTop, height: r.height, width: r.width, translateX: r.left - n.left }
    marker.style.opacity = '1'
    if (!placed || root?.hasAttribute('data-resizing') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(marker.style, { transform: `translate(${to.translateX}px, ${to.translateY}px)`, height: `${to.height}px`, width: `${to.width}px` })
      placed = true
    } else animate(marker, { ...to, ...timing(SPRING, marker) })
  }
  /** The buttons in the page that open and close it say what they will do. */
  const openers = () => [...(layout?.querySelectorAll<HTMLElement>(slot('open')) ?? [])].filter((b) => (b.dataset.for ?? 'left') === (opts.side ?? 'left'))
  const update = () => {
    if (!hidden()) peek = false
    if (!rail()) dropFly()
    s.set(build())
    const { expanded, toggleLabel } = s.getState()
    for (const b of openers()) {
      b.setAttribute('aria-expanded', String(expanded))
      if (!b.textContent?.trim()) b.setAttribute('aria-label', toggleLabel)
    }
    requestAnimationFrame(pill)
    // Sub-lists unfold with a transition; follow them.
    setTimeout(pill, 260)
  }

  // ------------------------------------------------------------------ collapsing, hiding, peeking
  const setCollapsed = (next: boolean) => {
    if (next === collapsed) return
    // Out of sight it can't keep the focus: that goes to the button that brings it back.
    const inside = next && mode() === 'hidden' && root?.contains(document.activeElement)
    collapsed = next
    peek = false
    update()
    if (inside) openers()[0]?.focus({ preventScroll: true })
    opts.onCollapsedChange?.({ collapsed })
  }
  const setPeek = (next: boolean, after = 0) => {
    clearTimeout(peekTimer)
    if (next === peek) return
    peekTimer = setTimeout(() => { if (hidden() && peek !== next) { peek = next; update() } }, after)
  }
  const popupOpen = () => !!root?.querySelector('[aria-haspopup][aria-expanded="true"]')
  // Away from it, the pointer at the edge of the page brings it back for a look.
  const onNear = (e: PointerEvent) => {
    if (!hidden() || e.pointerType === 'touch' || e.buttons || !layout || !root) return
    const l = layout.getBoundingClientRect(), right = opts.side === 'right'
    if (e.clientY < l.top || e.clientY > l.bottom) return setPeek(false, 160)
    const edge = right ? l.right - e.clientX : e.clientX - l.left
    const over = (e.target as Element).closest?.(slot('open'))
    if (!peek) {
      if (edge >= 0 && edge < 10) setPeek(true, 60)
      else if (over && openers().includes(over as HTMLElement)) { if (!peekTimer) setPeek(true, 220) }
      else { clearTimeout(peekTimer); peekTimer = undefined }
      return
    }
    if (edge > root.offsetWidth + 28 && !over && !popupOpen()) setPeek(false, 160)
    else if (peek) { clearTimeout(peekTimer); peekTimer = undefined }
  }

  // ------------------------------------------------------------------ the rail's names and flyouts
  const tip = () => $(slot('tip'))
  const beside = (el: HTMLElement, at: HTMLElement) => {
    const r = at.getBoundingClientRect(), right = opts.side === 'right'
    el.style.top = `${el.matches(slot('tip')) ? r.top + r.height / 2 : clamp(r.top - 6, 8, Math.max(8, innerHeight - el.offsetHeight - 8))}px`
    el.style.left = right ? 'auto' : `${r.right + 10}px`
    el.style.right = right ? `${document.documentElement.clientWidth - r.left + 10}px` : 'auto'
  }
  const hideTip = () => { const t = tip(); if (t?.matches(':popover-open')) t.hidePopover() }
  function dropFly() {
    clearTimeout(flyTimer)
    hideTip()
    for (const sub of $$(`${slot('sub')}[popover]`)) {
      if (sub.matches(':popover-open')) sub.hidePopover()
      sub.removeAttribute('popover')
      for (const k of ['top', 'left', 'right']) sub.style.removeProperty(k)
    }
    fly = ''
  }
  const flyFrom = (link: HTMLElement) => {
    clearTimeout(flyTimer)
    const li = link.closest<HTMLElement>(slot('item')), sub = li?.querySelector<HTMLElement>(slot('sub')), id = li?.dataset.value
    if (sub && id) {
      if (fly === id && sub.matches(':popover-open')) return
      dropFly()
      fly = id
      sub.setAttribute('popover', 'manual')
      sub.dataset.label = say(link)
      s.set(build())
      sub.showPopover()
      beside(sub, link)
      return
    }
    if (fly) { dropFly(); s.set(build()) }
    const t = tip()
    if (!t) return
    t.textContent = link.dataset.tip || say(link)
    if (!t.matches(':popover-open')) t.showPopover()
    beside(t, link)
  }
  const flyLater = () => {
    clearTimeout(flyTimer)
    flyTimer = setTimeout(() => { if (rail()) { dropFly(); s.set(build()) } }, 160)
  }
  const HANDLES = `${slot('link')}, ${slot('toggle')}, [data-part="sidebar-switch"], ${slot('search')}`
  const onOver = (e: PointerEvent) => {
    if (!rail() || e.pointerType === 'touch') return
    const t = e.target as HTMLElement
    if (t.closest(slot('sub'))) return clearTimeout(flyTimer)
    const h = t.closest<HTMLElement>(HANDLES)
    if (h) flyFrom(h)
    else flyLater()
  }
  const onFocus = (e: FocusEvent) => {
    const t = e.target as HTMLElement
    if (rail() && t.matches(HANDLES) && t.matches(':focus-visible')) flyFrom(t)
  }
  const onBlur = (e: FocusEvent) => {
    const to = e.relatedTarget as Node | null
    if (rail() && !(to && root?.contains(to))) flyLater()
  }

  // ------------------------------------------------------------------ the filter
  // Rows are marked in the page rather than in the state, so written-out items filter the same way.
  const field = () => $(`${slot('search')} input`) as HTMLInputElement | null
  const sift = () => {
    if (!root) return
    const q = plain(query.trim())
    const hit = (e: Element) => !q || plain(say(e)).includes(q)
    let any = false
    for (const g of $$(slot('group'))) {
      let here = false
      for (const li of g.querySelectorAll<HTMLElement>(slot('item'))) {
        const own = hit(li.querySelector(slot('link'))!)
        let below = false
        for (const c of li.querySelectorAll<HTMLElement>(slot('sublink'))) {
          const ok = own || hit(c)
          below ||= ok
          c.closest('li')?.toggleAttribute('data-out', !ok)
        }
        li.toggleAttribute('data-out', !own && !below)
        here ||= own || below
      }
      g.toggleAttribute('data-out', !here)
      any ||= here
    }
    root.toggleAttribute('data-filtering', !!q)
    root.toggleAttribute('data-none', !!q && !any)
  }
  const filter = (next: string) => {
    if (next === query) return
    query = next
    update()
    sift()
  }

  // ------------------------------------------------------------------ choosing and the keyboard
  const go = (id: string) => {
    const e = pressed
    pressed = undefined
    const a = (e?.target as Element | null)?.closest?.('a')
    // Opened in a new tab or window: this page stays where it is.
    if (a && e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button)) return
    if (rail()) { dropFly(); s.set(build()) }
    if (query) { const f = field(); if (f) f.value = ''; filter('') }
    if (id !== value) {
      value = id
      update()
      opts.onValueChange?.({ value, ...(a ? { href: a.getAttribute('href') ?? '' } : {}), preventDefault: () => e?.preventDefault() })
    }
    shut()
  }
  const unfold = (id: string) => {
    if (rail()) {
      // As icons a press brings the sub-menu out beside it, and goes into it.
      const link = $$(slot('item')).find((l) => l.dataset.value === id)?.querySelector<HTMLElement>(slot('link'))
      // A sidebar copied before 0.7 doesn't name its rows in the DOM: it opens instead.
      if (!link) {
        open.add(id)
        return setCollapsed(false)
      }
      flyFrom(link)
      link.closest(slot('item'))?.querySelector<HTMLElement>(slot('sublink'))?.focus({ preventScroll: true })
      return
    }
    const drill = opts.submenu === 'drill', was = open.has(id)
    if (drill) open.clear()
    if (was) open.delete(id)
    else open.add(id)
    update()
    if (drill) {
      const li = $$(slot('item')).find((l) => l.dataset.value === id)
      requestAnimationFrame(() => {
        const nav = $(slot('nav'))
        if (nav && !was) nav.scrollTop = 0
        if (li?.contains(document.activeElement) || document.activeElement === document.body) li?.querySelector<HTMLElement>(was ? slot('link') : slot('back'))?.focus({ preventScroll: true })
      })
    }
  }
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement
    if (e.key === 'Escape') {
      if (rail() && (fly || tip()?.matches(':popover-open'))) {
        const link = $$(slot('item')).find((l) => l.dataset.value === fly)?.querySelector<HTMLElement>(slot('link'))
        const inside = !!t.closest(slot('sub'))
        dropFly(); s.set(build())
        if (inside) { link?.focus({ preventScroll: true }); hideTip() }
      } else if (t === field() && query) { field()!.value = ''; filter('') }
      else if (narrow && menu) shut()
      else if (peek) setPeek(false)
      else return
      e.preventDefault()
      e.stopPropagation()
      return
    }
    const rows = () => $$(`${slot('search')} input, ${slot('back')}, ${slot('label')}:is(button), ${LINKS}`).filter((l) => l.offsetParent !== null || l.closest('[popover]:popover-open')).filter((l) => getComputedStyle(l).visibility !== 'hidden' && !l.closest('[inert]'))
    if (t === field() && e.key === 'Enter' && query) {
      const hit = rows().find((l) => l.matches(`${slot('sublink')}, ${slot('link')}:not([aria-expanded])`))
      e.preventDefault()
      return hit?.click()
    }
    const inList = t.matches(`${LINKS}, ${slot('back')}, ${slot('label')}`)
    if (!inList && t !== field()) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const all = rows().filter((l) => !fly || !!l.closest(slot('sub')) === !!t.closest(slot('sub')))
      const to = all[all.indexOf(t) + (e.key === 'ArrowDown' ? 1 : -1)]
      e.preventDefault()
      return to?.focus()
    }
    if (!inList) return
    const id = t.closest<HTMLElement>(slot('item'))?.dataset.value, out = e.key === 'ArrowRight', back = e.key === 'ArrowLeft'
    if (out && t.getAttribute('aria-expanded') === 'false' && id) { e.preventDefault(); unfold(id) }
    else if (out && fly && t.matches(slot('link'))) { e.preventDefault(); unfold(id!) }
    else if (back && id && open.has(id) && !rail()) { e.preventDefault(); const li = t.closest(slot('item')); unfold(id); li?.querySelector<HTMLElement>(slot('link'))?.focus() }
    else if (back && fly && t.matches(slot('sublink'))) { e.preventDefault(); t.closest(slot('item'))?.querySelector<HTMLElement>(slot('link'))?.focus() }
  }
  const isShortcut = (e: KeyboardEvent) => {
    const keys = opts.shortcut?.toLowerCase().split('+').map((k) => k.trim())
    if (!keys?.length || e.isComposing) return false
    const mac = /mac|iphone|ipad/i.test(navigator.platform)
    const want = (k: string) => keys.includes(k)
    return e.key.toLowerCase() === keys.at(-1) && e.metaKey === (want('meta') || (want('mod') && mac)) && e.ctrlKey === (want('ctrl') || (want('mod') && !mac)) && e.shiftKey === want('shift') && e.altKey === want('alt')
  }
  const onShortcut = (e: KeyboardEvent) => {
    if (!isShortcut(e) || e.defaultPrevented) return
    e.preventDefault()
    toggle()
  }

  // ------------------------------------------------------------------ the edge
  const paintWidth = () => {
    if (width) root?.style.setProperty('--sidebar-width', `${width}px`)
    else root?.style.removeProperty('--sidebar-width')
  }
  const resize = (next: number, report = true) => {
    const to = Math.round(clamp(next, least(), most()))
    if (to === width) return
    width = to
    paintWidth()
    update()
    if (report) opts.onWidthChange?.({ width })
  }
  const onEdge = (e: PointerEvent) => {
    const edge = (e.target as Element).closest<HTMLElement>(slot('rail'))
    if (!edge || !root || e.button || narrow) return
    const was = { width, collapsed }, start = root.offsetWidth
    const side = (opts.side === 'right' ? -1 : 1)
    stopDrag = bindDrag(edge, e, {
      onStart: () => root?.setAttribute('data-resizing', ''),
      onMove: (m) => {
        const raw = start + (m.x - e.clientX) * side
        const small = mode() !== 'none' && raw < least() - SNAP
        // Past its smallest it gives a little, then folds; past its largest it only gives.
        const soft = (over: number) => 18 * (1 - Math.exp(-over / 60))
        width = Math.round(raw < least() ? least() - soft(least() - raw) : raw > most() ? most() + soft(raw - most()) : raw)
        if (small !== collapsed) {
          root?.toggleAttribute('data-resizing', false)
          setCollapsed(small)
        } else if (!small && !root?.hasAttribute('data-resizing') && Math.abs(root!.offsetWidth - width) < 24) root?.setAttribute('data-resizing', '')
        paintWidth()
        pill()
      },
      onEnd: (_, canceled) => {
        root?.removeAttribute('data-resizing')
        width = canceled || collapsed ? was.width : Math.round(clamp(width, least(), most()))
        paintWidth()
        update()
        if (!canceled && !collapsed && width !== was.width) opts.onWidthChange?.({ width })
      },
    })
  }
  const onEdgeKey = (e: KeyboardEvent) => {
    if (!(e.target as Element).matches(slot('rail')) || !root) return
    const now = width || root.offsetWidth, more = opts.side === 'right' ? 'ArrowLeft' : 'ArrowRight', less = opts.side === 'right' ? 'ArrowRight' : 'ArrowLeft'
    const to = { [more]: now + 16, [less]: now - 16, Home: least(), End: most() }[e.key]
    if (e.key === 'Enter') toggle()
    else if (to === undefined || collapsed) return
    else resize(to)
    e.preventDefault()
  }
  const onDouble = (e: MouseEvent) => {
    if (!(e.target as Element).closest(slot('rail'))) return
    width = opts.width ?? 0
    paintWidth()
    update()
    opts.onWidthChange?.({ width: Math.round(width || root?.offsetWidth || 0) })
  }

  // ------------------------------------------------------------------ small screens
  let observer: ResizeObserver | undefined
  let around: ResizeObserver | undefined
  let stop = () => {}
  let box: HTMLElement | undefined
  // The width that counts is the nearest size container's (what CSS @container sees), else the page's.
  const container = () => {
    for (let a = root?.parentElement; a; a = a.parentElement) if (/size/.test(getComputedStyle(a).containerType)) return a
    return document.documentElement
  }
  const measure = () => {
    const below = opts.collapseBelow ?? 0
    const next = below > 0 && !!box && box.clientWidth > 0 && box.clientWidth < below
    if (next === narrow) return
    narrow = next
    menu = false
    placed = false
    // One form becomes the other at once: a menu must not fade out over the page it wasn't open on.
    root?.setAttribute('data-still', '')
    clearTimeout(stillTimer)
    stillTimer = setTimeout(() => root?.removeAttribute('data-still'), 120)
    update()
  }
  const watch = () => {
    around?.disconnect()
    if (!root || !opts.collapseBelow) return measure()
    box = container()
    around = new ResizeObserver(measure)
    around.observe(box)
    measure()
  }
  /** Puts the menu away; focus goes back to its button when it was inside. */
  function shut() {
    if (!narrow || !menu) return
    const inside = $(slot('nav'))?.contains(document.activeElement) || (drawer() && root?.contains(document.activeElement))
    menu = false
    update()
    if (inside) (drawer() ? openers()[0] : $(slot('toggle')))?.focus()
  }
  function toggle() {
    if (narrow) {
      menu = !menu
      update()
      if (menu && drawer()) requestAnimationFrame(() => ($(`${LINKS}`) ?? root)?.focus({ preventScroll: true }))
      return
    }
    if (mode() !== 'none') setCollapsed(!collapsed)
  }

  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      layout = el.closest(slot('layout'))
      paintWidth()
      requestAnimationFrame(pill)
      tip()?.setAttribute('popover', 'manual')
      observer = new ResizeObserver(() => requestAnimationFrame(pill))
      observer.observe(el)
      const nav = $(slot('nav'))
      if (nav) observer.observe(nav)
      const settled = (e: TransitionEvent) => { if ((e.target as Element).closest?.(slot('nav'))) pill() }
      const outside = (e: PointerEvent) => {
        const t = e.target as Element
        if (el.contains(t) || openers().some((b) => b.contains(t)) || t.closest?.('[data-slot="menu-content"]')) return
        if (rail() && fly) { dropFly(); s.set(build()) }
        shut()
      }
      const press = (e: MouseEvent) => {
        const t = e.target as Element
        // Which press chose the page: links need its keys, and a way to stop it.
        pressed = e
        queueMicrotask(() => setTimeout(() => { if (pressed === e) pressed = undefined }))
        if (rail() && t.closest(slot('search'))) { setCollapsed(false); requestAnimationFrame(() => field()?.focus()) }
      }
      const opener = (e: MouseEvent) => {
        const b = (e.target as Element).closest?.<HTMLElement>(slot('open'))
        if (b && openers().includes(b)) toggle()
      }
      const typed = (e: Event) => { if (e.target === field()) filter((e.target as HTMLInputElement).value) }
      const left = () => { if (peek && !popupOpen()) setPeek(false, 200) }
      const railLeft = () => { if (rail()) flyLater() }
      const onScroll = () => { if (rail() && (fly || tip()?.matches(':popover-open'))) { dropFly(); s.set(build()) } }
      const on: [EventTarget, string, (e: never) => void, boolean?][] = [
        [el, 'keydown', onKey], [el, 'keydown', onEdgeKey], [el, 'click', press, true], [el, 'input', typed], [el, 'transitionend', settled],
        [el, 'pointerover', onOver], [el, 'pointerleave', railLeft], [el, 'focusin', onFocus], [el, 'focusout', onBlur], [el, 'scroll', onScroll, true],
        [el, 'pointerdown', onEdge], [el, 'dblclick', onDouble],
        [document, 'pointerdown', outside], [document, 'keydown', onShortcut],
        ...(layout ? [[layout, 'click', opener], [document, 'pointermove', onNear], [layout, 'pointerleave', left]] as [EventTarget, string, (e: never) => void][] : []),
      ]
      for (const [t, k, f, c] of on) t.addEventListener(k, f as EventListener, c)
      stop = () => { for (const [t, k, f, c] of on) t.removeEventListener(k, f as EventListener, c) }
      releaseEscape = ownEscape()
      watch()
      update()
    },
    setOptions(next: Partial<SidebarOptions>) {
      opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange, onCollapsedChange: next.onCollapsedChange ?? opts.onCollapsedChange, onWidthChange: next.onWidthChange ?? opts.onWidthChange, onWorkspaceChange: next.onWorkspaceChange ?? opts.onWorkspaceChange, onAction: next.onAction ?? opts.onAction }
    },
    setGroups(next?: SidebarGroup[]) {
      const early = !groups.length
      groups = next ?? []
      if (early && !value) value = groups[0]?.items[0]?.id ?? ''
      const p = early && parentOf(value)
      if (p) open.add(p)
      update()
      if (query) requestAnimationFrame(sift)
    },
    setValue(next?: string) {
      if (!next || next === value) return
      value = next
      const p = parentOf(value)
      if (p && !rail()) { if (opts.submenu === 'drill') open.clear(); open.add(p) }
      update()
    },
    setCollapsed(next?: boolean) {
      if (!!next === collapsed) return
      collapsed = !!next
      update()
    },
    setCollapse(collapse?: SidebarOptions['collapse']) { opts = { ...opts, collapse }; update() },
    setVariant(variant?: SidebarVariant) { opts = { ...opts, variant }; update() },
    setSide(side?: 'left' | 'right') { opts = { ...opts, side }; update() },
    setSubmenu(submenu?: 'unfold' | 'drill') { opts = { ...opts, submenu }; update() },
    setResizable(resizable?: boolean) { opts = { ...opts, resizable }; update() },
    setWidth(next?: number) {
      opts = { ...opts, width: next }
      if ((next ?? 0) === width) return
      width = next ?? 0
      paintWidth()
      update()
    },
    setMinWidth(minWidth?: number) { opts = { ...opts, minWidth }; update() },
    setMaxWidth(maxWidth?: number) { opts = { ...opts, maxWidth }; update() },
    setShortcut(shortcut?: string) { opts = { ...opts, shortcut } },
    setCollapseBelow(collapseBelow?: number) {
      if ((collapseBelow ?? 0) === (opts.collapseBelow ?? 0)) return
      opts = { ...opts, collapseBelow }
      watch()
    },
    setPhone(phone?: 'bar' | 'drawer') { opts = { ...opts, phone }; update() },
    setBrand(brand?: string) { opts = { ...opts, brand }; update() },
    setLogo(logo?: string) { opts = { ...opts, logo }; update() },
    setSearch(search?: string) { opts = { ...opts, search }; update() },
    setWorkspaces(workspaces?: SidebarChoice[]) {
      opts = { ...opts, workspaces }
      workspace ||= workspaces?.[0]?.id ?? ''
      update()
    },
    setWorkspace(next?: string) { if (next && next !== workspace) { workspace = next; update() } },
    setUser(user?: SidebarUser) { opts = { ...opts, user }; update() },
    /** Goes to a page, or opens and closes the sub-menu of an item that has one. */
    select(id: string) {
      const item = groups.flatMap((g) => g.items).find((i) => i.id === id)
      if (item?.children?.length) return unfold(id)
      go(id)
    },
    /** Opens or closes a sub-menu; as icons, brings it out beside its item. */
    expand(id: string) { unfold(id) },
    /** Folds a group away, or opens it. */
    fold(id: string, now = false) { closed = { ...closed, [id]: !now }; update() },
    /** Collapses the sidebar, or brings it back; on a small screen, its menu. */
    toggle,
    /** Moves to another workspace. */
    move(id: string) {
      if (!id || id === workspace) return
      workspace = id
      update()
      opts.onWorkspaceChange?.({ value: id })
    },
    /** Reports an item’s own button, or an entry of the account menu. */
    act(id: string, from: 'item' | 'account' = 'item') { opts.onAction?.({ value: id, from }) },
    /** Shows only the items whose name holds these words. */
    filter(words: string) {
      const f = field()
      if (f) f.value = words
      filter(words)
    },
    /** How an icon is drawn (for the template). */
    icon: sidebarIcon,
    destroy() {
      observer?.disconnect()
      around?.disconnect()
      stopDrag?.()
      clearTimeout(flyTimer)
      clearTimeout(peekTimer)
      clearTimeout(stillTimer)
      stop()
      releaseEscape?.()
    },
  }
}
