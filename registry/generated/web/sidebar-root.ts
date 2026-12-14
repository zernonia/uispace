// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
// <us-sidebar-root>: set `groups`, `value`, `collapsed` as properties, listen for "valuechange", "collapsedchange" (the event's detail); children fill the content.
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class SidebarRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createSidebar({
    groups: undefined,
    value: undefined,
    collapsed: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onCollapsedChange: (detail) => this.dispatchEvent(new CustomEvent('collapsedchange', { detail })),
  })
  #unsubscribe?: () => void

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

  #collapsed?: boolean
  get collapsed(): boolean | undefined { return this.#collapsed }
  set collapsed(value: boolean | undefined) {
    this.#collapsed = value
    this.#controller.setCollapsed(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('aside')
    n0.setAttribute('data-slot', "sidebar")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-collapsed', state.collapsed ? '' : undefined)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineSidebarRoot(tag = 'us-sidebar-root') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarRootElement)
}
