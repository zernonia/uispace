// Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
// One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.
// <us-testimonials-carousel>: set `heading`, `items`, `interval` as properties, listen for  (the event's detail).
import { createTestimonialsCarousel, type Quote } from '@uispace/core/blocks/testimonials-carousel'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TestimonialsCarouselElement extends HTMLElement {

  #controller = createTestimonialsCarousel({
    heading: undefined,
    items: [] as Quote[],
    interval: undefined,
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

  #items: Quote[] = [] as Quote[]
  get items(): Quote[] { return this.#items }
  set items(value: Quote[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "testimonials-carousel")
    n0.setAttribute('data-block', "")
    n0.setAttribute('aria-roledescription', "carousel")
    n0.setAttribute('aria-label', "Testimonials")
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
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "testimonials-carousel-stage")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (q: any) => q.id, (q: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "testimonials-carousel-slide")
      n7.setAttribute('role', "group")
      n7.setAttribute('aria-roledescription', "slide")
      const n8 = document.createElement('blockquote')
      const n9 = document.createElement('p')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      n7.append(n8)
      const n11 = document.createElement('div')
      n11.setAttribute('data-slot', "testimonials-carousel-author")
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "testimonials-carousel-avatar")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createComment('if')
      const n13show = toggle(n13, () => {
        const n14 = document.createElement('img')
        n14.setAttribute('data-slot', "testimonials-carousel-image")
        n14.setAttribute('alt', "")
        n14.setAttribute('draggable', "false")
        n14.setAttribute('decoding', "async")
        return { nodes: [n14], update: () => {
          attr(n14, 'src', q.avatar)
        } }
      }, undefined)
      n12.append(n13)
      const n15 = document.createTextNode('')
      n12.append(n15)
      n11.append(n12)
      const n16 = document.createElement('span')
      const n17 = document.createElement('strong')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('span')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      n11.append(n16)
      n7.append(n11)
      const update = (next: any) => {
        q = next
        attr(n7, 'aria-label', q.label)
        attr(n7, 'data-active', q.active ? '' : undefined)
        n10.data = text(q.quote)
        n13show(Boolean(q.avatar))
        n15.data = text(q.initials)
        n18.data = text(q.name)
        n20.data = text(q.role)
      }
      update(q)
      return { node: n7, update }
    })
    n5.append(n6)
    n0.append(n5)
    const n21 = document.createElement('div')
    n21.setAttribute('data-slot', "testimonials-carousel-controls")
    const n22 = document.createElement('button')
    n22.setAttribute('type', "button")
    n22.setAttribute('data-slot', "testimonials-carousel-arrow")
    n22.setAttribute('aria-label', "Previous quote")
    n22.addEventListener('click', () => controller.prev())
    const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n23.setAttribute('viewBox', "0 0 24 24")
    n23.setAttribute('fill', "none")
    n23.setAttribute('stroke', "currentColor")
    n23.setAttribute('stroke-width', "2")
    n23.setAttribute('aria-hidden', "true")
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n24.setAttribute('d', "m15 18-6-6 6-6")
    n23.append(n24)
    n22.append(n23)
    n21.append(n22)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "testimonials-carousel-dots")
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (q: any) => q.id, (q: any) => {
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "testimonials-carousel-dot")
      n27.addEventListener('click', () => controller.show(q.n))
      const update = (next: any) => {
        q = next
        attr(n27, 'aria-label', q.dot)
        attr(n27, 'aria-current', q.active ? 'true' : undefined)
      }
      update(q)
      return { node: n27, update }
    })
    n25.append(n26)
    n21.append(n25)
    const n28 = document.createElement('button')
    n28.setAttribute('type', "button")
    n28.setAttribute('data-slot', "testimonials-carousel-arrow")
    n28.setAttribute('aria-label', "Next quote")
    n28.addEventListener('click', () => controller.next())
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n29.setAttribute('viewBox', "0 0 24 24")
    n29.setAttribute('fill', "none")
    n29.setAttribute('stroke', "currentColor")
    n29.setAttribute('stroke-width', "2")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n30.setAttribute('d', "m9 18 6-6-6-6")
    n29.append(n30)
    n28.append(n29)
    n21.append(n28)
    n0.append(n21)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-direction', state.direction)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n5, 'aria-live', state.live)
      n6list(state.items)
      n26list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-carousel', controller: controller, agent: {'actions':{'next':'Show the next quote.','prev':'Show the quote before.','show':'Show one quote by its index.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTestimonialsCarousel(tag = 'us-testimonials-carousel') {
  if (!customElements.get(tag)) customElements.define(tag, TestimonialsCarouselElement)
}
