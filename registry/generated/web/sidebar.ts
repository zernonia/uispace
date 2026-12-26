// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.
// <us-sidebar>: set `groups`, `value`, `collapsed`, `collapseBelow` as properties, listen for "valuechange", "collapsedchange" (the event's detail).
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SidebarElement extends HTMLElement {

  #controller = createSidebar({
    groups: undefined,
    value: undefined,
    collapsed: undefined,
    collapseBelow: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onCollapsedChange: (detail) => this.dispatchEvent(new CustomEvent('collapsedchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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

  #collapseBelow?: number
  get collapseBelow(): number | undefined { return this.#collapseBelow }
  set collapseBelow(value: number | undefined) {
    this.#collapseBelow = value
    this.#controller.setCollapseBelow(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('aside')
    n0.setAttribute('data-slot', "sidebar")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "sidebar-head")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "sidebar-brand")
    const n3 = document.createElement('i')
    n3.setAttribute('aria-hidden', "true")
    n2.append(n3)
    const n4 = document.createElement('b')
    const n5 = document.createTextNode("Northwind")
    n4.append(n5)
    n2.append(n4)
    n1.append(n2)
    const n6 = document.createElement('button')
    n6.setAttribute('type', "button")
    n6.setAttribute('data-slot', "sidebar-toggle")
    n6.addEventListener('click', () => controller.toggle())
    n1.append(n6)
    n0.append(n1)
    const n7 = document.createElement('nav')
    n7.setAttribute('data-slot', "sidebar-nav")
    n7.setAttribute('aria-label', "Main")
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "sidebar-pill")
    n8.setAttribute('aria-hidden', "true")
    n7.append(n8)
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (group: any) => group.id, (group: any) => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "sidebar-group")
      const n11 = document.createElement('p')
      n11.setAttribute('data-slot', "sidebar-label")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('ul')
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (row: any) => row.id, (row: any) => {
        const n15 = document.createElement('li')
        n15.setAttribute('data-slot', "sidebar-item")
        const n16 = document.createElement('button')
        n16.setAttribute('type', "button")
        n16.setAttribute('data-slot', "sidebar-link")
        n16.addEventListener('click', () => controller.select(row.id))
        const n17 = document.createElement('span')
        n17.setAttribute('data-slot', "sidebar-icon")
        n17.setAttribute('aria-hidden', "true")
        const n18 = document.createTextNode('')
        n17.append(n18)
        n16.append(n17)
        const n19 = document.createElement('span')
        n19.setAttribute('data-slot', "sidebar-text")
        const n20 = document.createTextNode('')
        n19.append(n20)
        n16.append(n19)
        const n21 = document.createComment('if')
        const n21show = toggle(n21, () => {
          const n22 = document.createElement('span')
          n22.setAttribute('data-slot', "sidebar-badge")
          const n23 = document.createTextNode('')
          n22.append(n23)
          return { nodes: [n22], update: () => {
            n23.data = text(row.badge)
          } }
        }, undefined)
        n16.append(n21)
        const n24 = document.createComment('if')
        const n24show = toggle(n24, () => {
          const n25 = document.createElement('span')
          n25.setAttribute('data-slot', "sidebar-caret")
          n25.setAttribute('aria-hidden', "true")
          return { nodes: [n25], update: () => {
          } }
        }, undefined)
        n16.append(n24)
        n15.append(n16)
        const n26 = document.createComment('if')
        const n26show = toggle(n26, () => {
          const n27 = document.createElement('div')
          n27.setAttribute('data-slot', "sidebar-sub")
          const n28 = document.createElement('ul')
          const n29 = document.createComment('each')
          const n29list = keyed(n29, (child: any) => child.id, (child: any) => {
            const n30 = document.createElement('li')
            const n31 = document.createElement('button')
            n31.setAttribute('type', "button")
            n31.setAttribute('data-slot', "sidebar-sublink")
            n31.addEventListener('click', () => controller.select(child.id))
            const n32 = document.createTextNode('')
            n31.append(n32)
            n30.append(n31)
            const update = (next: any) => {
              child = next
              attr(n31, 'aria-current', child.active ? 'page' : undefined)
              attr(n31, 'tabindex', row.open ? 0 : -1)
              n32.data = text(child.label)
            }
            update(child)
            return { node: n30, update }
          })
          n28.append(n29)
          n27.append(n28)
          return { nodes: [n27], update: () => {
            n29list(row.children)
          } }
        }, undefined)
        n15.append(n26)
        const update = (next: any) => {
          row = next
          attr(n15, 'data-open', row.open ? '' : undefined)
          attr(n16, 'title', row.label)
          attr(n16, 'aria-current', row.active && !row.hasChildren ? 'page' : undefined)
          attr(n16, 'aria-expanded', row.hasChildren ? (row.open ? 'true' : 'false') : undefined)
          attr(n16, 'data-active', row.active ? '' : undefined)
          n18.data = text(row.icon)
          n20.data = text(row.label)
          n21show(Boolean(row.badge))
          n24show(Boolean(row.hasChildren))
          n26show(Boolean(row.hasChildren))
        }
        update(row)
        return { node: n15, update }
      })
      n13.append(n14)
      n10.append(n13)
      const update = (next: any) => {
        group = next
        n12.data = text(group.label)
        n14list(group.rows)
      }
      update(group)
      return { node: n10, update }
    })
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-collapsed', state.collapsed ? '' : undefined)
      attr(n0, 'data-narrow', state.narrow)
      attr(n0, 'class', (this.className || undefined))
      attr(n6, 'aria-label', state.toggleLabel)
      attr(n6, 'aria-expanded', state.expanded ? 'true' : 'false')
      n9list(state.groups)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSidebar(tag = 'us-sidebar') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarElement)
}
