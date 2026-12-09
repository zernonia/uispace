// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
// <uv-product-grid>: set `heading`, `subheading`, `items`, `currency` as properties, listen for "add" (the event's detail).
import { createProductGrid, type ShopItem } from '@uiverse/core/blocks/product-grid'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class ProductGridElement extends HTMLElement {

  #given?: Node[]
  #controller = createProductGrid({
    heading: undefined as unknown as string,
    subheading: undefined,
    items: [] as ShopItem[],
    currency: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
  })
  #unsubscribe?: () => void

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #items: ShopItem[] = [] as ShopItem[]
  get items(): ShopItem[] { return this.#items }
  set items(value: ShopItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "product-grid")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "product-grid-head")
    const n2 = document.createElement('div')
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "product-grid-sort")
    n7.setAttribute('role', "radiogroup")
    n7.setAttribute('aria-label', "Sort")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (s: any) => s.id, (s: any) => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('role', "radio")
      n9.addEventListener('click', () => controller.sort(s.id))
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        s = next
        attr(n9, 'aria-checked', s.on ? 'true' : 'false')
        n10.data = text(s.label)
      }
      update(s)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "product-grid-bar")
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "product-grid-cats")
    n12.setAttribute('role', "radiogroup")
    n12.setAttribute('aria-label', "Category")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (c: any) => c.id, (c: any) => {
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('role', "radio")
      n14.addEventListener('click', () => controller.cat(c.id))
      const n15 = document.createTextNode('')
      n14.append(n15)
      const update = (next: any) => {
        c = next
        attr(n14, 'aria-checked', c.on ? 'true' : 'false')
        n15.data = text(c.label)
      }
      update(c)
      return { node: n14, update }
    })
    n12.append(n13)
    n11.append(n12)
    const n16 = document.createElement('small')
    n16.setAttribute('aria-live', "polite")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n11.append(n16)
    n0.append(n11)
    const n18 = document.createElement('ul')
    n18.setAttribute('data-slot', "product-grid-list")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (x: any) => x.key, (x: any) => {
      const n20 = document.createElement('li')
      n20.setAttribute('data-slot', "product-grid-card")
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "product-grid-media")
      const n22 = document.createElement('i')
      n22.setAttribute('aria-hidden', "true")
      n21.append(n22)
      const n23 = document.createComment('if')
      const n23show = toggle(n23, () => {
        const n24 = document.createElement('span')
        n24.setAttribute('data-slot', "product-grid-badge")
        const n25 = document.createTextNode('')
        n24.append(n25)
        return { nodes: [n24], update: () => {
          n25.data = text(x.badge)
        } }
      }, undefined)
      n21.append(n23)
      const n26 = document.createElement('button')
      n26.setAttribute('type', "button")
      n26.setAttribute('data-slot', "product-grid-save")
      n26.addEventListener('click', () => controller.save(x.id))
      n21.append(n26)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "product-grid-add")
      n27.addEventListener('click', () => controller.add(x.id))
      const n28 = document.createTextNode('')
      n27.append(n28)
      n21.append(n27)
      n20.append(n21)
      const n29 = document.createElement('div')
      n29.setAttribute('data-slot', "product-grid-body")
      const n30 = document.createElement('span')
      const n31 = document.createElement('b')
      const n32 = document.createTextNode('')
      n31.append(n32)
      n30.append(n31)
      const n33 = document.createElement('small')
      const n34 = document.createTextNode('')
      n33.append(n34)
      const n35 = document.createComment('if')
      const n35show = toggle(n35, () => {
        const n36 = document.createElement('span')
        const n37 = document.createTextNode(" · ")
        n36.append(n37)
        const n38 = document.createTextNode('')
        n36.append(n38)
        return { nodes: [n36], update: () => {
          n38.data = text(x.stars)
        } }
      }, undefined)
      n33.append(n35)
      n30.append(n33)
      n29.append(n30)
      const n39 = document.createElement('b')
      const n40 = document.createTextNode('')
      n39.append(n40)
      n29.append(n39)
      n20.append(n29)
      const update = (next: any) => {
        x = next
        n20.style.setProperty('--i', text(x.i))
        n20.style.setProperty('--hue', text(x.hue))
        n23show(Boolean(x.badge))
        attr(n26, 'aria-pressed', x.saved ? 'true' : 'false')
        attr(n26, 'aria-label', x.saveLabel)
        attr(n27, 'data-added', x.added ? '' : undefined)
        n28.data = text(x.addLabel)
        n32.data = text(x.name)
        n34.data = text(x.category)
        n35show(Boolean(x.stars))
        n40.data = text(x.money)
      }
      update(x)
      return { node: n20, update }
    })
    n18.append(n19)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n4.data = text(state.heading)
      n6.data = text(state.subheading)
      n8list(state.sorts)
      n13list(state.cats)
      n17.data = text(state.count)
      n19list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineProductGrid(tag = 'uv-product-grid') {
  if (!customElements.get(tag)) customElements.define(tag, ProductGridElement)
}
