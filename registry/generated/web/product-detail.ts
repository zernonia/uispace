// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
// <uv-product-detail>: set `name`, `price`, `compareAt`, `currency`, `description`, `colors`, `sizes`, `details`, `rating`, `reviews` as properties, listen for "add" (the event's detail).
import { createProductDetail, type ProductInfo, type ProductShade } from '@uiverse/core/blocks/product-detail'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class ProductDetailElement extends HTMLElement {

  #given?: Node[]
  #controller = createProductDetail({
    name: undefined as unknown as string,
    price: undefined as unknown as number,
    compareAt: undefined,
    currency: undefined,
    description: undefined as unknown as string,
    colors: [] as ProductShade[],
    sizes: [] as string[],
    details: undefined,
    rating: undefined,
    reviews: undefined,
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

  #description: string = undefined as unknown as string
  get description(): string { return this.#description }
  set description(value: string) {
    this.#description = value
    this.#controller.setDescription(value)
  }

  #colors: ProductShade[] = [] as ProductShade[]
  get colors(): ProductShade[] { return this.#colors }
  set colors(value: ProductShade[]) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #sizes: string[] = [] as string[]
  get sizes(): string[] { return this.#sizes }
  set sizes(value: string[]) {
    this.#sizes = value
    this.#controller.setSizes(value)
  }

  #details?: ProductInfo[]
  get details(): ProductInfo[] | undefined { return this.#details }
  set details(value: ProductInfo[] | undefined) {
    this.#details = value
    this.#controller.setDetails(value)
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "product-detail")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "product-detail-gallery")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "product-detail-stage")
    n2.setAttribute('role', "group")
    n2.setAttribute('aria-roledescription', "carousel")
    n2.setAttribute('aria-label', "Product photos")
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "product-detail-strip")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (s: any) => s.id, (s: any) => {
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "product-detail-shot")
      const n6 = document.createElement('i')
      n6.setAttribute('aria-hidden', "true")
      n5.append(n6)
      const update = (next: any) => {
        s = next
        attr(n5, 'data-view', s.s)
        attr(n5, 'aria-hidden', s.on ? undefined : 'true')
      }
      update(s)
      return { node: n5, update }
    })
    n3.append(n4)
    n2.append(n3)
    n1.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "product-detail-thumbs")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (s: any) => s.id, (s: any) => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.addEventListener('click', () => controller.shot(s.i))
      const n10 = document.createElement('i')
      n10.setAttribute('aria-hidden', "true")
      n9.append(n10)
      const update = (next: any) => {
        s = next
        attr(n9, 'data-view', s.s)
        attr(n9, 'aria-current', s.on ? 'true' : undefined)
        attr(n9, 'aria-label', s.label)
      }
      update(s)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "product-detail-info")
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "product-detail-top")
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "product-detail-rating")
      const n15 = document.createElement('span')
      n15.setAttribute('aria-hidden', "true")
      n14.append(n15)
      const n16 = document.createTextNode('')
      n14.append(n16)
      return { nodes: [n14], update: () => {
        n15.style.setProperty('--fill', text(state.stars))
        n16.data = text(state.rating)
      } }
    }, undefined)
    n12.append(n13)
    const n17 = document.createElement('span')
    n17.setAttribute('data-slot', "product-detail-bag")
    n17.setAttribute('aria-live', "polite")
    const n18 = document.createElement('i')
    n18.setAttribute('aria-hidden', "true")
    n17.append(n18)
    const n19 = document.createElement('b')
    const n20 = document.createTextNode('')
    n19.append(n20)
    n17.append(n19)
    const n21 = document.createElement('span')
    n21.setAttribute('data-slot', "sr-only")
    const n22 = document.createTextNode(" in bag")
    n21.append(n22)
    n17.append(n21)
    n12.append(n17)
    n11.append(n12)
    const n23 = document.createElement('h2')
    const n24 = document.createTextNode('')
    n23.append(n24)
    n11.append(n23)
    const n25 = document.createElement('p')
    n25.setAttribute('data-slot', "product-detail-price")
    const n26 = document.createElement('b')
    const n27 = document.createTextNode('')
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('s')
      const n30 = document.createTextNode('')
      n29.append(n30)
      return { nodes: [n29], update: () => {
        n30.data = text(state.compare)
      } }
    }, undefined)
    n25.append(n28)
    n11.append(n25)
    const n31 = document.createElement('p')
    n31.setAttribute('data-slot', "product-detail-text")
    const n32 = document.createTextNode('')
    n31.append(n32)
    n11.append(n31)
    const n33 = document.createElement('div')
    n33.setAttribute('data-slot', "product-detail-pick")
    const n34 = document.createElement('span')
    const n35 = document.createTextNode("Colour ")
    n34.append(n35)
    const n36 = document.createElement('b')
    const n37 = document.createTextNode('')
    n36.append(n37)
    n34.append(n36)
    n33.append(n34)
    const n38 = document.createElement('div')
    n38.setAttribute('data-slot', "product-detail-colors")
    n38.setAttribute('role', "radiogroup")
    n38.setAttribute('aria-label', "Colour")
    const n39 = document.createComment('each')
    const n39list = keyed(n39, (c: any) => c.name, (c: any) => {
      const n40 = document.createElement('button')
      n40.setAttribute('type', "button")
      n40.setAttribute('role', "radio")
      n40.addEventListener('click', () => controller.color(c.i))
      const update = (next: any) => {
        c = next
        attr(n40, 'aria-checked', c.on ? 'true' : 'false')
        attr(n40, 'aria-label', c.label)
        n40.style.setProperty('--c', text(c.hue))
      }
      update(c)
      return { node: n40, update }
    })
    n38.append(n39)
    n33.append(n38)
    n11.append(n33)
    const n41 = document.createElement('div')
    n41.setAttribute('data-slot', "product-detail-pick")
    const n42 = document.createElement('span')
    const n43 = document.createTextNode("Size")
    n42.append(n43)
    const n44 = document.createComment('if')
    const n44show = toggle(n44, () => {
      const n45 = document.createElement('em')
      n45.setAttribute('role', "alert")
      const n46 = document.createTextNode(" · choose a size")
      n45.append(n46)
      return { nodes: [n45], update: () => {
      } }
    }, undefined)
    n42.append(n44)
    n41.append(n42)
    const n47 = document.createElement('div')
    n47.setAttribute('data-slot', "product-detail-sizes")
    n47.setAttribute('role', "radiogroup")
    n47.setAttribute('aria-label', "Size")
    const n48 = document.createComment('each')
    const n48list = keyed(n48, (s: any) => s.id, (s: any) => {
      const n49 = document.createElement('button')
      n49.setAttribute('type', "button")
      n49.setAttribute('role', "radio")
      n49.addEventListener('click', () => controller.size(s.s))
      const n50 = document.createTextNode('')
      n49.append(n50)
      const update = (next: any) => {
        s = next
        attr(n49, 'aria-checked', s.on ? 'true' : 'false')
        n50.data = text(s.s)
      }
      update(s)
      return { node: n49, update }
    })
    n47.append(n48)
    n41.append(n47)
    n11.append(n41)
    const n51 = document.createElement('div')
    n51.setAttribute('data-slot', "product-detail-buy")
    const n52 = document.createElement('div')
    n52.setAttribute('data-slot', "product-detail-qty")
    const n53 = document.createElement('button')
    n53.setAttribute('type', "button")
    n53.setAttribute('aria-label', "Fewer")
    n53.addEventListener('click', () => controller.qty(-1))
    const n54 = document.createTextNode("−")
    n53.append(n54)
    n52.append(n53)
    const n55 = document.createElement('output')
    n55.setAttribute('aria-label', "Quantity")
    const n56 = document.createTextNode('')
    n55.append(n56)
    n52.append(n55)
    const n57 = document.createElement('button')
    n57.setAttribute('type', "button")
    n57.setAttribute('aria-label', "More")
    n57.addEventListener('click', () => controller.qty(1))
    const n58 = document.createTextNode("+")
    n57.append(n58)
    n52.append(n57)
    n51.append(n52)
    const n59 = document.createElement('button')
    n59.setAttribute('type', "button")
    n59.setAttribute('data-slot', "product-detail-add")
    n59.addEventListener('click', () => controller.add())
    const n60 = document.createTextNode("Add to bag")
    n59.append(n60)
    n51.append(n59)
    n11.append(n51)
    const n61 = document.createElement('div')
    n61.setAttribute('data-slot', "product-detail-details")
    const n62 = document.createComment('each')
    const n62list = keyed(n62, (d: any) => d.id, (d: any) => {
      const n63 = document.createElement('div')
      const n64 = document.createElement('button')
      n64.setAttribute('type', "button")
      n64.addEventListener('click', () => controller.detail(d.id))
      const n65 = document.createTextNode('')
      n64.append(n65)
      const n66 = document.createElement('i')
      n66.setAttribute('aria-hidden', "true")
      n64.append(n66)
      n63.append(n64)
      const n67 = document.createElement('div')
      n67.setAttribute('data-slot', "product-detail-more")
      const n68 = document.createElement('p')
      const n69 = document.createTextNode('')
      n68.append(n69)
      n67.append(n68)
      n63.append(n67)
      const update = (next: any) => {
        d = next
        attr(n63, 'data-open', d.open ? '' : undefined)
        attr(n64, 'aria-expanded', d.open ? 'true' : 'false')
        n65.data = text(d.title)
        n69.data = text(d.text)
      }
      update(d)
      return { node: n63, update }
    })
    n61.append(n62)
    n11.append(n61)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n0.style.setProperty('--hue', text(state.hue))
      n3.style.setProperty('--shift', text(state.shift))
      n4list(state.shots)
      n8list(state.shots)
      n13show(Boolean(state.rating))
      attr(n17, 'data-full', state.hasBag ? '' : undefined)
      n20.data = text(state.bag)
      n24.data = text(state.name)
      n27.data = text(state.price)
      n28show(Boolean(state.compare))
      n32.data = text(state.description)
      n37.data = text(state.colorName)
      n39list(state.colors)
      n44show(Boolean(state.warn))
      attr(n47, 'data-warn', state.warn ? '' : undefined)
      n48list(state.sizes)
      n53.toggleAttribute('disabled', Boolean(state.fewest))
      n56.data = text(state.qty)
      n62list(state.details)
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

export function defineProductDetail(tag = 'uv-product-detail') {
  if (!customElements.get(tag)) customElements.define(tag, ProductDetailElement)
}
