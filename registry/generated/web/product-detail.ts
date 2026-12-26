// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.
// <us-product-detail>: set `name`, `price`, `compareAt`, `currency`, `description`, `colors`, `sizes`, `details`, `rating`, `reviews` as properties, listen for "add" (the event's detail).
import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class ProductDetailElement extends HTMLElement {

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
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "product-detail")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('img')
        n7.setAttribute('data-slot', "product-detail-image")
        n7.setAttribute('alt', "")
        n7.setAttribute('draggable', "false")
        n7.setAttribute('decoding', "async")
        return { nodes: [n7], update: () => {
          attr(n7, 'src', s.image)
        } }
      }, undefined)
      n5.append(n6)
      const n8 = document.createElement('i')
      n8.setAttribute('aria-hidden', "true")
      n5.append(n8)
      const update = (next: any) => {
        s = next
        attr(n5, 'data-view', s.s)
        attr(n5, 'aria-hidden', s.on ? undefined : 'true')
        n6show(Boolean(s.image))
      }
      update(s)
      return { node: n5, update }
    })
    n3.append(n4)
    n2.append(n3)
    n1.append(n2)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "product-detail-thumbs")
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (s: any) => s.id, (s: any) => {
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.addEventListener('click', () => controller.shot(s.i))
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('img')
        n13.setAttribute('data-slot', "product-detail-image")
        n13.setAttribute('alt', "")
        n13.setAttribute('draggable', "false")
        n13.setAttribute('decoding', "async")
        return { nodes: [n13], update: () => {
          attr(n13, 'src', s.image)
        } }
      }, undefined)
      n11.append(n12)
      const n14 = document.createElement('i')
      n14.setAttribute('aria-hidden', "true")
      n11.append(n14)
      const update = (next: any) => {
        s = next
        attr(n11, 'data-view', s.s)
        attr(n11, 'aria-current', s.on ? 'true' : undefined)
        attr(n11, 'aria-label', s.label)
        n12show(Boolean(s.image))
      }
      update(s)
      return { node: n11, update }
    })
    n9.append(n10)
    n1.append(n9)
    n0.append(n1)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "product-detail-info")
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "product-detail-top")
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('p')
      n18.setAttribute('data-slot', "product-detail-rating")
      const n19 = document.createElement('span')
      n19.setAttribute('aria-hidden', "true")
      n18.append(n19)
      const n20 = document.createTextNode('')
      n18.append(n20)
      return { nodes: [n18], update: () => {
        n19.style.setProperty('--fill', text(state.stars))
        n20.data = text(state.rating)
      } }
    }, undefined)
    n16.append(n17)
    const n21 = document.createElement('span')
    n21.setAttribute('data-slot', "product-detail-bag")
    n21.setAttribute('aria-live', "polite")
    const n22 = document.createElement('i')
    n22.setAttribute('aria-hidden', "true")
    n21.append(n22)
    const n23 = document.createElement('b')
    const n24 = document.createTextNode('')
    n23.append(n24)
    n21.append(n23)
    const n25 = document.createElement('span')
    n25.setAttribute('data-slot', "sr-only")
    const n26 = document.createTextNode(" in bag")
    n25.append(n26)
    n21.append(n25)
    n16.append(n21)
    n15.append(n16)
    const n27 = document.createElement('h2')
    const n28 = document.createTextNode('')
    n27.append(n28)
    n15.append(n27)
    const n29 = document.createElement('p')
    n29.setAttribute('data-slot', "product-detail-price")
    const n30 = document.createElement('b')
    const n31 = document.createTextNode('')
    n30.append(n31)
    n29.append(n30)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('s')
      const n34 = document.createTextNode('')
      n33.append(n34)
      return { nodes: [n33], update: () => {
        n34.data = text(state.compare)
      } }
    }, undefined)
    n29.append(n32)
    n15.append(n29)
    const n35 = document.createElement('p')
    n35.setAttribute('data-slot', "product-detail-text")
    const n36 = document.createTextNode('')
    n35.append(n36)
    n15.append(n35)
    const n37 = document.createElement('div')
    n37.setAttribute('data-slot', "product-detail-pick")
    const n38 = document.createElement('span')
    const n39 = document.createTextNode("Colour ")
    n38.append(n39)
    const n40 = document.createElement('b')
    const n41 = document.createTextNode('')
    n40.append(n41)
    n38.append(n40)
    n37.append(n38)
    const n42 = document.createElement('ui-radio-group')
    n42.setAttribute('data-part', "product-detail-colors")
    n42.setAttribute('data-variant', "swatches")
    n42.setAttribute('aria-label', "Colour")
    n42.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.color($value) })
    const n43 = document.createComment('each')
    const n43list = keyed(n43, (c: any) => c.name, (c: any) => {
      const n44 = document.createElement('ui-radio')
      const update = (next: any) => {
        c = next
        attr(n44, 'aria-label', c.label)
        n44.style.setProperty('--c', text(c.hue))
        if ('value' in n44) { const n44$value = c.v; queueMicrotask(() => { if ((n44 as any).value !== n44$value) (n44 as any).value = n44$value }) } else attr(n44, 'value', c.v)
      }
      update(c)
      return { node: n44, update }
    })
    n42.append(n43)
    n37.append(n42)
    n15.append(n37)
    const n45 = document.createElement('div')
    n45.setAttribute('data-slot', "product-detail-pick")
    const n46 = document.createElement('span')
    const n47 = document.createTextNode("Size")
    n46.append(n47)
    const n48 = document.createComment('if')
    const n48show = toggle(n48, () => {
      const n49 = document.createElement('em')
      n49.setAttribute('role', "alert")
      const n50 = document.createTextNode(" · choose a size")
      n49.append(n50)
      return { nodes: [n49], update: () => {
      } }
    }, undefined)
    n46.append(n48)
    n45.append(n46)
    const n51 = document.createElement('ui-radio-group')
    n51.setAttribute('data-part', "product-detail-sizes")
    n51.setAttribute('data-variant', "tiles")
    n51.setAttribute('aria-label', "Size")
    n51.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.size($value) })
    const n52 = document.createComment('each')
    const n52list = keyed(n52, (s: any) => s.id, (s: any) => {
      const n53 = document.createElement('ui-radio')
      const n54 = document.createTextNode('')
      n53.append(n54)
      const update = (next: any) => {
        s = next
        n54.data = text(s.s)
        if ('value' in n53) { const n53$value = s.s; queueMicrotask(() => { if ((n53 as any).value !== n53$value) (n53 as any).value = n53$value }) } else attr(n53, 'value', s.s)
      }
      update(s)
      return { node: n53, update }
    })
    n51.append(n52)
    n45.append(n51)
    n15.append(n45)
    const n55 = document.createElement('div')
    n55.setAttribute('data-slot', "product-detail-buy")
    const n56 = document.createElement('div')
    n56.setAttribute('data-slot', "product-detail-qty")
    const n57 = document.createElement('button')
    n57.setAttribute('type', "button")
    n57.setAttribute('aria-label', "Fewer")
    n57.addEventListener('click', () => controller.qty(-1))
    const n58 = document.createTextNode("−")
    n57.append(n58)
    n56.append(n57)
    const n59 = document.createElement('output')
    n59.setAttribute('aria-label', "Quantity")
    const n60 = document.createTextNode('')
    n59.append(n60)
    n56.append(n59)
    const n61 = document.createElement('button')
    n61.setAttribute('type', "button")
    n61.setAttribute('aria-label', "More")
    n61.addEventListener('click', () => controller.qty(1))
    const n62 = document.createTextNode("+")
    n61.append(n62)
    n56.append(n61)
    n55.append(n56)
    const n63 = document.createElement('button')
    n63.setAttribute('type', "button")
    n63.setAttribute('data-slot', "product-detail-add")
    n63.addEventListener('click', () => controller.add())
    const n64 = document.createTextNode("Add to bag")
    n63.append(n64)
    n55.append(n63)
    n15.append(n55)
    const n65 = document.createElement('div')
    n65.setAttribute('data-slot', "product-detail-details")
    const n66 = document.createComment('each')
    const n66list = keyed(n66, (d: any) => d.id, (d: any) => {
      const n67 = document.createElement('div')
      const n68 = document.createElement('button')
      n68.setAttribute('type', "button")
      n68.addEventListener('click', () => controller.detail(d.id))
      const n69 = document.createTextNode('')
      n68.append(n69)
      const n70 = document.createElement('i')
      n70.setAttribute('aria-hidden', "true")
      n68.append(n70)
      n67.append(n68)
      const n71 = document.createElement('div')
      n71.setAttribute('data-slot', "product-detail-more")
      const n72 = document.createElement('p')
      const n73 = document.createTextNode('')
      n72.append(n73)
      n71.append(n72)
      n67.append(n71)
      const update = (next: any) => {
        d = next
        attr(n67, 'data-open', d.open ? '' : undefined)
        attr(n68, 'aria-expanded', d.open ? 'true' : 'false')
        n69.data = text(d.title)
        n73.data = text(d.text)
      }
      update(d)
      return { node: n67, update }
    })
    n65.append(n66)
    n15.append(n65)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--hue', text(state.hue))
      n3.style.setProperty('--shift', text(state.shift))
      n4list(state.shots)
      n10list(state.shots)
      n17show(Boolean(state.rating))
      attr(n21, 'data-full', state.hasBag ? '' : undefined)
      n24.data = text(state.bag)
      n28.data = text(state.name)
      n31.data = text(state.price)
      n32show(Boolean(state.compare))
      n36.data = text(state.description)
      n41.data = text(state.colorName)
      n43list(state.colors)
      if ('value' in n42) { const n42$value = state.colorPick; queueMicrotask(() => { if ((n42 as any).value !== n42$value) (n42 as any).value = n42$value }) } else attr(n42, 'value', state.colorPick)
      n48show(Boolean(state.warn))
      attr(n51, 'data-warn', state.warn ? '' : undefined)
      n52list(state.sizes)
      if ('value' in n51) { const n51$value = state.sizePick; queueMicrotask(() => { if ((n51 as any).value !== n51$value) (n51 as any).value = n51$value }) } else attr(n51, 'value', state.sizePick)
      n57.toggleAttribute('disabled', Boolean(state.fewest))
      n60.data = text(state.qty)
      n66list(state.details)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-detail', controller: controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineProductDetail(tag = 'us-product-detail') {
  if (!customElements.get(tag)) customElements.define(tag, ProductDetailElement)
}
