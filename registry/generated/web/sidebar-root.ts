// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
// <us-sidebar-root>: set `groups`, `value`, `variant`, `side`, `collapsed`, `collapse`, `submenu`, `resizable`, `width`, `minWidth`, `maxWidth`, `shortcut`, `brand`, `logo`, `search`, `workspaces`, `workspace`, `user`, `collapseBelow`, `phone` as properties, listen for "valuechange", "collapsedchange", "widthchange", "workspacechange", "action" (the event's detail); children fill the content.
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant } from '@uispace/core/sidebar'
import { attr, slotted } from '@uispace/web/render'

export class SidebarRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createSidebar({
    groups: undefined,
    value: undefined,
    variant: undefined,
    side: undefined,
    collapsed: undefined,
    collapse: undefined,
    submenu: undefined,
    resizable: undefined,
    width: undefined,
    minWidth: undefined,
    maxWidth: undefined,
    shortcut: undefined,
    brand: undefined,
    logo: undefined,
    search: undefined,
    workspaces: undefined,
    workspace: undefined,
    user: undefined,
    collapseBelow: undefined,
    phone: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onCollapsedChange: (detail) => this.dispatchEvent(new CustomEvent('collapsedchange', { detail })),
    onWidthChange: (detail) => this.dispatchEvent(new CustomEvent('widthchange', { detail })),
    onWorkspaceChange: (detail) => this.dispatchEvent(new CustomEvent('workspacechange', { detail })),
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

  #groups?: SidebarGroup[]
  get groups(): SidebarGroup[] | undefined { return this.#groups }
  set groups(value: SidebarGroup[] | undefined) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #variant?: SidebarVariant
  get variant(): SidebarVariant | undefined { return this.#variant }
  set variant(value: SidebarVariant | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  #side?: 'left' | 'right'
  get side(): 'left' | 'right' | undefined { return this.#side }
  set side(value: 'left' | 'right' | undefined) {
    this.#side = value
    this.#controller.setSide(value)
  }

  #collapsed?: boolean
  get collapsed(): boolean | undefined { return this.#collapsed }
  set collapsed(value: boolean | undefined) {
    this.#collapsed = value
    this.#controller.setCollapsed(value)
  }

  #collapse?: 'icons' | 'hidden' | 'none'
  get collapse(): 'icons' | 'hidden' | 'none' | undefined { return this.#collapse }
  set collapse(value: 'icons' | 'hidden' | 'none' | undefined) {
    this.#collapse = value
    this.#controller.setCollapse(value)
  }

  #submenu?: 'unfold' | 'drill'
  get submenu(): 'unfold' | 'drill' | undefined { return this.#submenu }
  set submenu(value: 'unfold' | 'drill' | undefined) {
    this.#submenu = value
    this.#controller.setSubmenu(value)
  }

  #resizable?: boolean
  get resizable(): boolean | undefined { return this.#resizable }
  set resizable(value: boolean | undefined) {
    this.#resizable = value
    this.#controller.setResizable(value)
  }

  #width?: number
  get width(): number | undefined { return this.#width }
  set width(value: number | undefined) {
    this.#width = value
    this.#controller.setWidth(value)
  }

  #minWidth?: number
  get minWidth(): number | undefined { return this.#minWidth }
  set minWidth(value: number | undefined) {
    this.#minWidth = value
    this.#controller.setMinWidth(value)
  }

  #maxWidth?: number
  get maxWidth(): number | undefined { return this.#maxWidth }
  set maxWidth(value: number | undefined) {
    this.#maxWidth = value
    this.#controller.setMaxWidth(value)
  }

  #shortcut?: string
  get shortcut(): string | undefined { return this.#shortcut }
  set shortcut(value: string | undefined) {
    this.#shortcut = value
    this.#controller.setShortcut(value)
  }

  #brand?: string
  get brand(): string | undefined { return this.#brand }
  set brand(value: string | undefined) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #logo?: string
  get logo(): string | undefined { return this.#logo }
  set logo(value: string | undefined) {
    this.#logo = value
    this.#controller.setLogo(value)
  }

  #search?: string
  get search(): string | undefined { return this.#search }
  set search(value: string | undefined) {
    this.#search = value
    this.#controller.setSearch(value)
  }

  #workspaces?: SidebarChoice[]
  get workspaces(): SidebarChoice[] | undefined { return this.#workspaces }
  set workspaces(value: SidebarChoice[] | undefined) {
    this.#workspaces = value
    this.#controller.setWorkspaces(value)
  }

  #workspace?: string
  get workspace(): string | undefined { return this.#workspace }
  set workspace(value: string | undefined) {
    this.#workspace = value
    this.#controller.setWorkspace(value)
  }

  #user?: SidebarUser
  get user(): SidebarUser | undefined { return this.#user }
  set user(value: SidebarUser | undefined) {
    this.#user = value
    this.#controller.setUser(value)
  }

  #collapseBelow?: number
  get collapseBelow(): number | undefined { return this.#collapseBelow }
  set collapseBelow(value: number | undefined) {
    this.#collapseBelow = value
    this.#controller.setCollapseBelow(value)
  }

  #phone?: 'bar' | 'drawer'
  get phone(): 'bar' | 'drawer' | undefined { return this.#phone }
  set phone(value: 'bar' | 'drawer' | undefined) {
    this.#phone = value
    this.#controller.setPhone(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('aside')
    n0.setAttribute('data-slot', "sidebar")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "sidebar-tip")
    n2.setAttribute('aria-hidden', "true")
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-variant', state.variant)
      attr(n0, 'data-side', state.side)
      attr(n0, 'data-submenu', state.submenu)
      attr(n0, 'data-collapsed', state.collapsed ? '' : undefined)
      attr(n0, 'data-hidden', state.hidden)
      attr(n0, 'data-narrow', state.narrow)
      attr(n0, 'data-drawer', state.drawer)
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSidebarRoot(tag = 'us-sidebar-root') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarRootElement)
}
