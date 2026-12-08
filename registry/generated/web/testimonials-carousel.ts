// Generated from registry/testimonials-carousel/testimonials-carousel.spec.mjs: edit the spec, then run `pnpm generate`.
// One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.
// <uv-testimonials-carousel>: set `heading`, `items`, `interval` as properties, listen for  (the event's detail).
import { createTestimonialsCarousel, type Quote } from '@uiverse/core/blocks/testimonials-carousel'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class TestimonialsCarouselElement extends HTMLElement {

  #given?: Node[]
  #controller = createTestimonialsCarousel({
    heading: undefined,
    items: [] as Quote[],
    interval: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "testimonials-carousel")
    n0.setAttribute('data-block', "")
    n0.setAttribute('aria-roledescription', "carousel")
    n0.setAttribute('aria-label', "Testimonials")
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
      const n7 = document.createElement('figure')
      n7.setAttribute('data-slot', "testimonials-carousel-slide")
      n7.setAttribute('role', "group")
      n7.setAttribute('aria-roledescription', "slide")
      const n8 = document.createElement('blockquote')
      const n9 = document.createElement('p')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      n7.append(n8)
      const n11 = document.createElement('figcaption')
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "testimonials-carousel-avatar")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('span')
      const n15 = document.createElement('strong')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      const n17 = document.createElement('span')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n14.append(n17)
      n11.append(n14)
      n7.append(n11)
      const update = (next: any) => {
        q = next
        attr(n7, 'aria-label', q.label)
        attr(n7, 'data-active', q.active ? '' : undefined)
        n10.data = text(q.quote)
        n13.data = text(q.initials)
        n16.data = text(q.name)
        n18.data = text(q.role)
      }
      update(q)
      return { node: n7, update }
    })
    n5.append(n6)
    n0.append(n5)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "testimonials-carousel-controls")
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "testimonials-carousel-arrow")
    n20.setAttribute('aria-label', "Previous quote")
    n20.addEventListener('click', () => controller.prev())
    const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n21.setAttribute('viewBox', "0 0 24 24")
    n21.setAttribute('fill', "none")
    n21.setAttribute('stroke', "currentColor")
    n21.setAttribute('stroke-width', "2")
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n22.setAttribute('d', "m15 18-6-6 6-6")
    n21.append(n22)
    n20.append(n21)
    n19.append(n20)
    const n23 = document.createElement('div')
    n23.setAttribute('data-slot', "testimonials-carousel-dots")
    const n24 = document.createComment('each')
    const n24list = keyed(n24, (q: any) => q.id, (q: any) => {
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "testimonials-carousel-dot")
      n25.addEventListener('click', () => controller.show(q.n))
      const update = (next: any) => {
        q = next
        attr(n25, 'aria-label', q.dot)
        attr(n25, 'aria-current', q.active ? 'true' : undefined)
      }
      update(q)
      return { node: n25, update }
    })
    n23.append(n24)
    n19.append(n23)
    const n26 = document.createElement('button')
    n26.setAttribute('type', "button")
    n26.setAttribute('data-slot', "testimonials-carousel-arrow")
    n26.setAttribute('aria-label', "Next quote")
    n26.addEventListener('click', () => controller.next())
    const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n27.setAttribute('viewBox', "0 0 24 24")
    n27.setAttribute('fill', "none")
    n27.setAttribute('stroke', "currentColor")
    n27.setAttribute('stroke-width', "2")
    n27.setAttribute('aria-hidden', "true")
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n28.setAttribute('d', "m9 18 6-6-6-6")
    n27.append(n28)
    n26.append(n27)
    n19.append(n26)
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-direction', state.direction)
      n1show(Boolean(state.heading))
      attr(n5, 'aria-live', state.live)
      n6list(state.items)
      n24list(state.items)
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

export function defineTestimonialsCarousel(tag = 'uv-testimonials-carousel') {
  if (!customElements.get(tag)) customElements.define(tag, TestimonialsCarouselElement)
}
