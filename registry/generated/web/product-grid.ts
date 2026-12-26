// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.
// <us-product-grid>: set `heading`, `subheading`, `items`, `currency` as properties, listen for "add" (the event's detail).
import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class ProductGridElement extends HTMLElement {

  #controller = createProductGrid({
    heading: undefined as unknown as string,
    subheading: undefined,
    items: [] as ShopItem[],
    currency: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "product-grid")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
    const n7 = document.createElement('ui-radio-group')
    n7.setAttribute('data-part', "product-grid-sort")
    n7.setAttribute('data-variant', "chips")
    n7.setAttribute('aria-label', "Sort")
    n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.sort($value) })
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (s: any) => s.id, (s: any) => {
      const n9 = document.createElement('ui-radio')
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        s = next
        n10.data = text(s.label)
        if ('value' in n9) { const n9$value = s.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', s.id)
      }
      update(s)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "product-grid-bar")
    const n12 = document.createElement('ui-radio-group')
    n12.setAttribute('data-part', "product-grid-cats")
    n12.setAttribute('data-variant', "chips")
    n12.setAttribute('aria-label', "Category")
    n12.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.cat($value) })
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (c: any) => c.id, (c: any) => {
      const n14 = document.createElement('ui-radio')
      const n15 = document.createTextNode('')
      n14.append(n15)
      const update = (next: any) => {
        c = next
        n15.data = text(c.label)
        if ('value' in n14) { const n14$value = c.id; queueMicrotask(() => { if ((n14 as any).value !== n14$value) (n14 as any).value = n14$value }) } else attr(n14, 'value', c.id)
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
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('img')
        n23.setAttribute('data-slot', "product-grid-image")
        n23.setAttribute('alt', "")
        n23.setAttribute('draggable', "false")
        n23.setAttribute('decoding', "async")
        return { nodes: [n23], update: () => {
          attr(n23, 'src', x.image)
        } }
      }, undefined)
      n21.append(n22)
      const n24 = document.createElement('i')
      n24.setAttribute('aria-hidden', "true")
      n21.append(n24)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('span')
        n26.setAttribute('data-slot', "product-grid-badge")
        const n27 = document.createTextNode('')
        n26.append(n27)
        return { nodes: [n26], update: () => {
          n27.data = text(x.badge)
        } }
      }, undefined)
      n21.append(n25)
      const n28 = document.createElement('button')
      n28.setAttribute('type', "button")
      n28.setAttribute('data-slot', "product-grid-save")
      n28.addEventListener('click', () => controller.save(x.id))
      n21.append(n28)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "product-grid-add")
      n29.addEventListener('click', () => controller.add(x.id))
      const n30 = document.createTextNode('')
      n29.append(n30)
      n21.append(n29)
      n20.append(n21)
      const n31 = document.createElement('div')
      n31.setAttribute('data-slot', "product-grid-body")
      const n32 = document.createElement('span')
      const n33 = document.createElement('b')
      const n34 = document.createTextNode('')
      n33.append(n34)
      n32.append(n33)
      const n35 = document.createElement('small')
      const n36 = document.createTextNode('')
      n35.append(n36)
      const n37 = document.createComment('if')
      const n37show = toggle(n37, () => {
        const n38 = document.createElement('span')
        const n39 = document.createTextNode(" · ")
        n38.append(n39)
        const n40 = document.createTextNode('')
        n38.append(n40)
        return { nodes: [n38], update: () => {
          n40.data = text(x.stars)
        } }
      }, undefined)
      n35.append(n37)
      n32.append(n35)
      n31.append(n32)
      const n41 = document.createElement('b')
      const n42 = document.createTextNode('')
      n41.append(n42)
      n31.append(n41)
      n20.append(n31)
      const update = (next: any) => {
        x = next
        n20.style.setProperty('--i', text(x.i))
        n20.style.setProperty('--hue', text(x.hue))
        n22show(Boolean(x.image))
        n25show(Boolean(x.badge))
        attr(n28, 'aria-pressed', x.saved ? 'true' : 'false')
        attr(n28, 'aria-label', x.saveLabel)
        attr(n29, 'data-added', x.added ? '' : undefined)
        n30.data = text(x.addLabel)
        n34.data = text(x.name)
        n36.data = text(x.category)
        n37show(Boolean(x.stars))
        n42.data = text(x.money)
      }
      update(x)
      return { node: n20, update }
    })
    n18.append(n19)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n6.data = text(state.subheading)
      n8list(state.sorts)
      if ('value' in n7) { const n7$value = state.sortPick; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.sortPick)
      n13list(state.cats)
      if ('value' in n12) { const n12$value = state.catPick; queueMicrotask(() => { if ((n12 as any).value !== n12$value) (n12 as any).value = n12$value }) } else attr(n12, 'value', state.catPick)
      n17.data = text(state.count)
      n19list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-grid', controller: controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineProductGrid(tag = 'us-product-grid') {
  if (!customElements.get(tag)) customElements.define(tag, ProductGridElement)
}
