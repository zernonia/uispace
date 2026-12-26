// Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.
// <us-testimonials-marquee>: set `title`, `items` as properties, listen for  (the event's detail).
import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TestimonialsMarqueeElement extends HTMLElement {

  #controller = createTestimonialsMarquee({
    title: undefined as unknown as string,
    items: [] as Testimonial[],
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

  #items: Testimonial[] = [] as Testimonial[]
  get items(): Testimonial[] { return this.#items }
  set items(value: Testimonial[]) {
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
    n0.setAttribute('data-slot', "testimonials-marquee")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    n0.append(n1)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (row: any) => row.id, (row: any) => {
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "testimonials-marquee-row")
      const n6 = document.createElement('ul')
      n6.setAttribute('data-slot', "testimonials-marquee-track")
      const n7 = document.createComment('each')
      const n7list = keyed(n7, (t: any) => t.key, (t: any) => {
        const n8 = document.createElement('li')
        n8.setAttribute('data-slot', "testimonials-marquee-card")
        const n9 = document.createElement('blockquote')
        const n10 = document.createTextNode('')
        n9.append(n10)
        n8.append(n9)
        const n11 = document.createElement('footer')
        const n12 = document.createElement('span')
        n12.setAttribute('data-slot', "testimonials-marquee-avatar")
        n12.setAttribute('aria-hidden', "true")
        const n13 = document.createComment('if')
        const n13show = toggle(n13, () => {
          const n14 = document.createElement('img')
          n14.setAttribute('data-slot', "testimonials-marquee-image")
          n14.setAttribute('alt', "")
          n14.setAttribute('draggable', "false")
          n14.setAttribute('decoding', "async")
          return { nodes: [n14], update: () => {
            attr(n14, 'src', t.avatar)
          } }
        }, undefined)
        n12.append(n13)
        const n15 = document.createTextNode('')
        n12.append(n15)
        n11.append(n12)
        const n16 = document.createElement('span')
        const n17 = document.createElement('b')
        const n18 = document.createTextNode('')
        n17.append(n18)
        n16.append(n17)
        const n19 = document.createElement('small')
        const n20 = document.createTextNode('')
        n19.append(n20)
        n16.append(n19)
        n11.append(n16)
        n8.append(n11)
        const update = (next: any) => {
          t = next
          attr(n8, 'aria-hidden', t.copy ? 'true' : undefined)
          n10.data = text(t.quote)
          n13show(Boolean(t.avatar))
          n15.data = text(t.initials)
          n18.data = text(t.name)
          n20.data = text(t.role)
        }
        update(t)
        return { node: n8, update }
      })
      n6.append(n7)
      n5.append(n6)
      const update = (next: any) => {
        row = next
        attr(n5, 'data-row', row.id)
        n7list(row.cards)
      }
      update(row)
      return { node: n5, update }
    })
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n4list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTestimonialsMarquee(tag = 'us-testimonials-marquee') {
  if (!customElements.get(tag)) customElements.define(tag, TestimonialsMarqueeElement)
}
