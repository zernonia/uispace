// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.
// <us-product-card>: set `name`, `price`, `compareAt`, `currency`, `colors`, `sizes`, `rating`, `reviews`, `badge` as properties, listen for "add" (the event's detail).
import { createProductCard, type ProductColor } from '@uispace/core/product-card'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class ProductCardElement extends HTMLElement {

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('article')
    n0.setAttribute('data-slot', "product-card")
    n0.setAttribute('data-us', "")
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
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('img')
        n6.setAttribute('data-slot', "product-card-image")
        n6.setAttribute('alt', "")
        n6.setAttribute('draggable', "false")
        n6.setAttribute('decoding', "async")
        return { nodes: [n6], update: () => {
          attr(n6, 'src', c.image)
        } }
      }, undefined)
      n4.append(n5)
      const n7 = document.createElement('i')
      n4.append(n7)
      const update = (next: any) => {
        c = next
        n4.style.setProperty('--hue', text(c.hue))
        n5show(Boolean(c.image))
      }
      update(c)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "product-card-badge")
      const n10 = document.createTextNode('')
      n9.append(n10)
      return { nodes: [n9], update: () => {
        n10.data = text(state.badge)
      } }
    }, undefined)
    n1.append(n8)
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "product-card-save")
    n11.addEventListener('click', () => controller.save())
    n1.append(n11)
    n0.append(n1)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "product-card-body")
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "product-card-title")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      const n19 = document.createTextNode(" ")
      n17.append(n19)
      const n20 = document.createTextNode('')
      n17.append(n20)
      return { nodes: [n17], update: () => {
        n18.data = text(state.rating)
        n20.data = text(state.reviews)
      } }
    }, undefined)
    n13.append(n16)
    n12.append(n13)
    const n21 = document.createElement('p')
    n21.setAttribute('data-slot', "product-card-price")
    const n22 = document.createElement('b')
    const n23 = document.createTextNode('')
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createComment('if')
    const n24show = toggle(n24, () => {
      const n25 = document.createElement('s')
      const n26 = document.createTextNode('')
      n25.append(n26)
      const n27 = document.createElement('em')
      const n28 = document.createTextNode('')
      n27.append(n28)
      return { nodes: [n25, n27], update: () => {
        n26.data = text(state.was)
        n28.data = text(state.off)
      } }
    }, undefined)
    n21.append(n24)
    n12.append(n21)
    const n29 = document.createElement('ui-radio-group')
    n29.setAttribute('data-part', "product-card-colors")
    n29.setAttribute('data-variant', "swatches")
    n29.setAttribute('aria-label', "Colour")
    n29.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.pickColor($value) })
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (c: any) => c.id, (c: any) => {
      const n31 = document.createElement('ui-radio')
      const update = (next: any) => {
        c = next
        attr(n31, 'aria-label', c.name)
        n31.style.setProperty('--hue', text(c.hue))
        if ('value' in n31) { const n31$value = c.v; queueMicrotask(() => { if ((n31 as any).value !== n31$value) (n31 as any).value = n31$value }) } else attr(n31, 'value', c.v)
      }
      update(c)
      return { node: n31, update }
    })
    n29.append(n30)
    const n32 = document.createElement('small')
    const n33 = document.createTextNode('')
    n32.append(n33)
    n29.append(n32)
    n12.append(n29)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('ui-radio-group')
      n35.setAttribute('data-part', "product-card-sizes")
      n35.setAttribute('data-variant', "tiles")
      n35.setAttribute('aria-label', "Size")
      n35.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.pickSize($value) })
      const n36 = document.createComment('each')
      const n36list = keyed(n36, (s: any) => s.id, (s: any) => {
        const n37 = document.createElement('ui-radio')
        const n38 = document.createTextNode('')
        n37.append(n38)
        const update = (next: any) => {
          s = next
          n38.data = text(s.label)
          if ('value' in n37) { const n37$value = s.id; queueMicrotask(() => { if ((n37 as any).value !== n37$value) (n37 as any).value = n37$value }) } else attr(n37, 'value', s.id)
        }
        update(s)
        return { node: n37, update }
      })
      n35.append(n36)
      return { nodes: [n35], update: () => {
        attr(n35, 'data-warn', state.warn ? '' : undefined)
        n36list(state.sizes)
        if ('value' in n35) { const n35$value = state.sizePick; queueMicrotask(() => { if ((n35 as any).value !== n35$value) (n35 as any).value = n35$value }) } else attr(n35, 'value', state.sizePick)
      } }
    }, undefined)
    n12.append(n34)
    const n39 = document.createElement('button')
    n39.setAttribute('type', "button")
    n39.setAttribute('data-slot', "product-card-add")
    n39.addEventListener('click', () => controller.add())
    const n40 = document.createElement('span')
    n40.setAttribute('aria-live', "polite")
    const n41 = document.createTextNode('')
    n40.append(n41)
    n39.append(n40)
    n12.append(n39)
    n0.append(n12)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--hue', text(state.hue))
      n2.style.setProperty('--shift', text(state.shift))
      n3list(state.colors)
      n8show(Boolean(state.badge))
      attr(n11, 'aria-label', state.saveLabel)
      attr(n11, 'aria-pressed', state.saved ? 'true' : 'false')
      n15.data = text(state.name)
      n16show(Boolean(state.rating))
      n23.data = text(state.price)
      n24show(Boolean(state.was))
      n30list(state.colors)
      n33.data = text(state.colorName)
      if ('value' in n29) { const n29$value = state.colorPick; queueMicrotask(() => { if ((n29 as any).value !== n29$value) (n29 as any).value = n29$value }) } else attr(n29, 'value', state.colorPick)
      n34show(Boolean(state.hasSizes))
      attr(n39, 'data-added', state.added ? '' : undefined)
      attr(n39, 'data-warn', state.warn ? '' : undefined)
      n41.data = text(state.addLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-card', controller: controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineProductCard(tag = 'us-product-card') {
  if (!customElements.get(tag)) customElements.define(tag, ProductCardElement)
}
