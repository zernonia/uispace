// Generated from registry/integrations-grid/integrations-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".
// <us-integrations-grid>: set `title`, `subtitle`, `items` as properties, listen for "connect" (the event's detail).
import { createIntegrationsGrid, type Integration } from '@uispace/core/blocks/integrations-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class IntegrationsGridElement extends HTMLElement {

  #controller = createIntegrationsGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Integration[],
    onConnect: (detail) => this.dispatchEvent(new CustomEvent('connect', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: Integration[] = [] as Integration[]
  get items(): Integration[] { return this.#items }
  set items(value: Integration[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "integrations-grid")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "integrations-grid-toolbar")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "integrations-grid-field")
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n8.setAttribute('viewBox', "0 0 24 24")
    n8.setAttribute('fill', "none")
    n8.setAttribute('stroke', "currentColor")
    n8.setAttribute('stroke-width', "2")
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n9.setAttribute('cx', "11")
    n9.setAttribute('cy', "11")
    n9.setAttribute('r', "7")
    n8.append(n9)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n10.setAttribute('d', "m20 20-3.5-3.5")
    n8.append(n10)
    n7.append(n8)
    const n11 = document.createElement('input')
    n11.setAttribute('type', "search")
    n11.setAttribute('data-slot', "integrations-grid-search")
    n11.setAttribute('aria-label', "Search integrations")
    n11.setAttribute('placeholder', "Search integrations")
    n11.setAttribute('autocomplete', "off")
    n7.append(n11)
    n6.append(n7)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "integrations-grid-chips")
    n12.setAttribute('role', "group")
    n12.setAttribute('aria-label', "Categories")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (c: any) => c.id, (c: any) => {
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "integrations-grid-chip")
      n14.addEventListener('click', () => controller.filter(c.id))
      const n15 = document.createTextNode('')
      n14.append(n15)
      const update = (next: any) => {
        c = next
        attr(n14, 'aria-pressed', c.on ? 'true' : 'false')
        n15.data = text(c.label)
      }
      update(c)
      return { node: n14, update }
    })
    n12.append(n13)
    n6.append(n12)
    n0.append(n6)
    const n16 = document.createElement('ul')
    n16.setAttribute('data-slot', "integrations-grid-list")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (i: any) => i.id, (i: any) => {
      const n18 = document.createElement('li')
      n18.setAttribute('data-slot', "integrations-grid-card")
      const n19 = document.createElement('span')
      n19.setAttribute('data-slot', "integrations-grid-logo")
      n19.setAttribute('aria-hidden', "true")
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "integrations-grid-copy")
      const n22 = document.createElement('h3')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createElement('p')
      n24.setAttribute('data-slot', "integrations-grid-category")
      const n25 = document.createTextNode('')
      n24.append(n25)
      n21.append(n24)
      const n26 = document.createElement('p')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n21.append(n26)
      n18.append(n21)
      const n28 = document.createElement('button')
      n28.setAttribute('type', "button")
      n28.setAttribute('data-slot', "integrations-grid-connect")
      n28.addEventListener('click', () => controller.toggle(i.id))
      const n29 = document.createElement('span')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n28.append(n29)
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "sr-only")
      const n32 = document.createTextNode('')
      n31.append(n32)
      n28.append(n31)
      n18.append(n28)
      const update = (next: any) => {
        i = next
        n18.style.setProperty('--i', text(i.index))
        n18.style.setProperty('--hue', text(i.hue))
        n20.data = text(i.initial)
        n23.data = text(i.name)
        n25.data = text(i.category)
        n27.data = text(i.text)
        attr(n28, 'aria-pressed', i.connected ? 'true' : 'false')
        n30.data = text(i.connected ? 'Connected' : 'Connect')
        n32.data = text(' ' + i.name)
      }
      update(i)
      return { node: n18, update }
    })
    n16.append(n17)
    n0.append(n16)
    const n33 = document.createComment('if')
    const n33show = toggle(n33, () => {
      const n34 = document.createElement('p')
      n34.setAttribute('data-slot', "integrations-grid-empty")
      const n35 = document.createTextNode("No integrations match “")
      n34.append(n35)
      const n36 = document.createTextNode('')
      n34.append(n36)
      const n37 = document.createTextNode("”.")
      n34.append(n37)
      return { nodes: [n34], update: () => {
        n36.data = text(state.query)
      } }
    }, undefined)
    n0.append(n33)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n13list(state.chips)
      n17list(state.cards)
      n33show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'integrations-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','toggle':'Connect or disconnect an integration: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineIntegrationsGrid(tag = 'us-integrations-grid') {
  if (!customElements.get(tag)) customElements.define(tag, IntegrationsGridElement)
}
