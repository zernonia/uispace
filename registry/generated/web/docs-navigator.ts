// Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
// Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.
// <us-docs-navigator>: set `heading`, `subheading`, `groups`, `pages`, `page` as properties, listen for "navigate" (the event's detail).
import { createDocsNavigator, type DocPage, type SidebarGroup } from '@uispace/core/blocks/docs-navigator'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineSidebar } from './sidebar'
import { defineBreadcrumb } from './breadcrumb'
import { defineRelativeTime } from './relative-time'

export class DocsNavigatorElement extends HTMLElement {

  #controller = createDocsNavigator({
    heading: undefined,
    subheading: undefined,
    groups: [] as SidebarGroup[],
    pages: [] as DocPage[],
    page: undefined,
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #groups: SidebarGroup[] = [] as SidebarGroup[]
  get groups(): SidebarGroup[] { return this.#groups }
  set groups(value: SidebarGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  #pages: DocPage[] = [] as DocPage[]
  get pages(): DocPage[] { return this.#pages }
  set pages(value: DocPage[]) {
    this.#pages = value
    this.#controller.setPages(value)
  }

  #page?: string
  get page(): string | undefined { return this.#page }
  set page(value: string | undefined) {
    this.#page = value
    this.#controller.setPage(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineSidebar()
    defineBreadcrumb()
    defineRelativeTime()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "docs-navigator")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "docs-navigator-grid")
    const n8 = document.createElement('us-sidebar') as any
    n8.collapse = "none"
    n8.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.go($event.value) })
    n7.append(n8)
    const n9 = document.createElement('article')
    n9.setAttribute('data-slot', "docs-navigator-page")
    n9.setAttribute('aria-live', "polite")
    const n10 = document.createElement('us-breadcrumb') as any
    n9.append(n10)
    const n11 = document.createElement('h3')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n9.append(n11)
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (t: any) => t.id, (t: any) => {
      const n14 = document.createElement('p')
      const n15 = document.createTextNode('')
      n14.append(n15)
      const update = (next: any) => {
        t = next
        n15.data = text(t.t)
      }
      update(t)
      return { node: n14, update }
    })
    n9.append(n13)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode("Updated ")
    n16.append(n17)
    const n18 = document.createElement('us-relative-time') as any
    n16.append(n18)
    n9.append(n16)
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.groups !== (state.groups)) n8.groups = state.groups
      if (n8.value !== (state.value)) n8.value = state.value
      if (n10.items !== (state.crumbs)) n10.items = state.crumbs
      n12.data = text(state.title)
      n13list(state.text)
      if (n18.date !== (state.updated)) n18.date = state.updated
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'docs-navigator', controller: controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDocsNavigator(tag = 'us-docs-navigator') {
  if (!customElements.get(tag)) customElements.define(tag, DocsNavigatorElement)
}
