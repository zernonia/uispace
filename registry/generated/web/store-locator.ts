// Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
// Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.
// <us-store-locator>: set `heading`, `subheading`, `stores`, `query`, `selected` as properties, listen for "select" (the event's detail).
import { createStoreLocator, type StoreLocation } from '@uispace/maps/blocks/store-locator'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineInputGroup } from './input-group'
import { defineTileMap } from './tile-map'

export class StoreLocatorElement extends HTMLElement {

  #controller = createStoreLocator({
    heading: undefined,
    subheading: undefined,
    stores: [] as StoreLocation[],
    query: undefined,
    selected: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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

  #stores: StoreLocation[] = [] as StoreLocation[]
  get stores(): StoreLocation[] { return this.#stores }
  set stores(value: StoreLocation[]) {
    this.#stores = value
    this.#controller.setStores(value)
  }

  #query?: string
  get query(): string | undefined { return this.#query }
  set query(value: string | undefined) {
    this.#query = value
    this.#controller.setQuery(value)
  }

  #selected?: string
  get selected(): string | undefined { return this.#selected }
  set selected(value: string | undefined) {
    this.#selected = value
    this.#controller.setSelected(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineInputGroup()
    defineTileMap()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "store-locator")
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
    n7.setAttribute('data-slot', "store-locator-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "store-locator-side")
    const n9 = document.createElement('us-input-group') as any
    n9.placeholder = "Search by name or street"
    n9.type = "search"
    n9.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.search($event.value) })
    n8.append(n9)
    const n10 = document.createElement('p')
    n10.setAttribute('data-slot', "block-note")
    n10.setAttribute('role', "status")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    const n12 = document.createElement('ul')
    n12.setAttribute('data-slot', "store-locator-list")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (s: any) => s.id, (s: any) => {
      const n14 = document.createElement('li')
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.addEventListener('click', () => controller.select(s.id))
      const n16 = document.createElement('span')
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('small')
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text(s.tags)
        } }
      }, undefined)
      n16.append(n21)
      n15.append(n16)
      const n24 = document.createElement('span')
      n24.setAttribute('data-slot', "store-locator-hours")
      const n25 = document.createElement('b')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      const n27 = document.createElement('small')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n24.append(n27)
      n15.append(n24)
      n14.append(n15)
      const update = (next: any) => {
        s = next
        attr(n15, 'aria-pressed', s.on ? 'true' : 'false')
        n18.data = text(s.name)
        n20.data = text(s.address)
        n21show(Boolean(s.tags))
        attr(n24, 'data-open', s.open ? '' : undefined)
        n26.data = text(s.openText)
        n28.data = text(s.hours)
      }
      update(s)
      return { node: n14, update }
    })
    n12.append(n13)
    n8.append(n12)
    const n29 = document.createComment('if')
    const n29show = toggle(n29, () => {
      const n30 = document.createElement('p')
      n30.setAttribute('data-slot', "store-locator-empty")
      const n31 = document.createTextNode("No store matches. Try a street or a neighbourhood.")
      n30.append(n31)
      return { nodes: [n30], update: () => {
      } }
    }, undefined)
    n8.append(n29)
    n7.append(n8)
    const n32 = document.createElement('us-tile-map') as any
    n32.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.select($event.id) })
    n7.append(n32)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.value !== (state.query)) n9.value = state.query
      n11.data = text(state.count)
      n13list(state.rows)
      n29show(Boolean(state.empty))
      if (n32.markers !== (state.markers)) n32.markers = state.markers
      if (n32.selected !== (state.selected)) n32.selected = state.selected
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'store-locator', controller: controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStoreLocator(tag = 'us-store-locator') {
  if (!customElements.get(tag)) customElements.define(tag, StoreLocatorElement)
}
