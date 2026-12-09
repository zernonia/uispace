// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
// <uv-product-card>: set `name`, `price`, `compareAt`, `currency`, `colors`, `sizes`, `rating`, `reviews`, `badge` as properties, listen for "add" (the event's detail).
import { createProductCard, type ProductColor } from '@uiverse/core/product-card'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class ProductCardElement extends HTMLElement {

  #given?: Node[]
  #controller = createProductCard({
    name: undefined as unknown as string,
    price: undefined as unknown as number,
    compareAt: undefined,
    currency: undefined,
    colors: [] as ProductColor[],
    sizes: undefined,
    rating: undefined,
    reviews: undefined,
    badge: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
  })
  #unsubscribe?: () => void

  #name: string = undefined as unknown as string
  get name(): string { return this.#name }
  set name(value: string) {
    this.#name = value
    this.#controller.setName(value)
  }

  #price: number = undefined as unknown as number
  get price(): number { return this.#price }
  set price(value: number) {
    this.#price = value
    this.#controller.setPrice(value)
  }

  #compareAt?: number
  get compareAt(): number | undefined { return this.#compareAt }
  set compareAt(value: number | undefined) {
    this.#compareAt = value
    this.#controller.setCompareAt(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #colors: ProductColor[] = [] as ProductColor[]
  get colors(): ProductColor[] { return this.#colors }
  set colors(value: ProductColor[]) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #sizes?: string[]
  get sizes(): string[] | undefined { return this.#sizes }
  set sizes(value: string[] | undefined) {
    this.#sizes = value
    this.#controller.setSizes(value)
  }

  #rating?: number
  get rating(): number | undefined { return this.#rating }
  set rating(value: number | undefined) {
    this.#rating = value
    this.#controller.setRating(value)
  }

  #reviews?: number
  get reviews(): number | undefined { return this.#reviews }
  set reviews(value: number | undefined) {
    this.#reviews = value
    this.#controller.setReviews(value)
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('article')
    n0.setAttribute('data-slot', "product-card")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "product-card-media")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "product-card-strip")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (c: any) => c.id, (c: any) => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "product-card-shot")
      const n5 = document.createElement('i')
      n4.append(n5)
      const update = (next: any) => {
        c = next
        n4.style.setProperty('--hue', text(c.hue))
      }
      update(c)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "product-card-badge")
      const n8 = document.createTextNode('')
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8.data = text(state.badge)
      } }
    }, undefined)
    n1.append(n6)
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "product-card-save")
    n9.addEventListener('click', () => controller.save())
    n1.append(n9)
    n0.append(n1)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "product-card-body")
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "product-card-title")
    const n12 = document.createElement('h3')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n11.append(n12)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('small')
      const n16 = document.createTextNode('')
      n15.append(n16)
      const n17 = document.createTextNode(" ")
      n15.append(n17)
      const n18 = document.createTextNode('')
      n15.append(n18)
      return { nodes: [n15], update: () => {
        n16.data = text(state.rating)
        n18.data = text(state.reviews)
      } }
    }, undefined)
    n11.append(n14)
    n10.append(n11)
    const n19 = document.createElement('p')
    n19.setAttribute('data-slot', "product-card-price")
    const n20 = document.createElement('b')
    const n21 = document.createTextNode('')
    n20.append(n21)
    n19.append(n20)
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('s')
      const n24 = document.createTextNode('')
      n23.append(n24)
      const n25 = document.createElement('em')
      const n26 = document.createTextNode('')
      n25.append(n26)
      return { nodes: [n23, n25], update: () => {
        n24.data = text(state.was)
        n26.data = text(state.off)
      } }
    }, undefined)
    n19.append(n22)
    n10.append(n19)
    const n27 = document.createElement('div')
    n27.setAttribute('data-slot', "product-card-colors")
    n27.setAttribute('role', "radiogroup")
    n27.setAttribute('aria-label', "Colour")
    const n28 = document.createComment('each')
    const n28list = keyed(n28, (c: any) => c.id, (c: any) => {
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('role', "radio")
      n29.addEventListener('click', () => controller.pickColor(c.i))
      const update = (next: any) => {
        c = next
        attr(n29, 'aria-checked', c.on ? 'true' : 'false')
        attr(n29, 'aria-label', c.name)
        n29.style.setProperty('--hue', text(c.hue))
      }
      update(c)
      return { node: n29, update }
    })
    n27.append(n28)
    const n30 = document.createElement('small')
    const n31 = document.createTextNode('')
    n30.append(n31)
    n27.append(n30)
    n10.append(n27)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "product-card-sizes")
      n33.setAttribute('role', "radiogroup")
      n33.setAttribute('aria-label', "Size")
      const n34 = document.createComment('each')
      const n34list = keyed(n34, (s: any) => s.id, (s: any) => {
        const n35 = document.createElement('button')
        n35.setAttribute('type', "button")
        n35.setAttribute('role', "radio")
        n35.addEventListener('click', () => controller.pickSize(s.id))
        const n36 = document.createTextNode('')
        n35.append(n36)
        const update = (next: any) => {
          s = next
          attr(n35, 'aria-checked', s.on ? 'true' : 'false')
          n36.data = text(s.label)
        }
        update(s)
        return { node: n35, update }
      })
      n33.append(n34)
      return { nodes: [n33], update: () => {
        attr(n33, 'data-warn', state.warn ? '' : undefined)
        n34list(state.sizes)
      } }
    }, undefined)
    n10.append(n32)
    const n37 = document.createElement('button')
    n37.setAttribute('type', "button")
    n37.setAttribute('data-slot', "product-card-add")
    n37.addEventListener('click', () => controller.add())
    const n38 = document.createElement('span')
    n38.setAttribute('aria-live', "polite")
    const n39 = document.createTextNode('')
    n38.append(n39)
    n37.append(n38)
    n10.append(n37)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      n0.style.setProperty('--hue', text(state.hue))
      n2.style.setProperty('--shift', text(state.shift))
      n3list(state.colors)
      n6show(Boolean(state.badge))
      attr(n9, 'aria-label', state.saveLabel)
      attr(n9, 'aria-pressed', state.saved ? 'true' : 'false')
      n13.data = text(state.name)
      n14show(Boolean(state.rating))
      n21.data = text(state.price)
      n22show(Boolean(state.was))
      n28list(state.colors)
      n31.data = text(state.colorName)
      n32show(Boolean(state.hasSizes))
      attr(n37, 'data-added', state.added ? '' : undefined)
      attr(n37, 'data-warn', state.warn ? '' : undefined)
      n39.data = text(state.addLabel)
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

export function defineProductCard(tag = 'uv-product-card') {
  if (!customElements.get(tag)) customElements.define(tag, ProductCardElement)
}
