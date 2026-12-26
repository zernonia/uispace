// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
// <us-testimonials-grid>: set `title`, `subtitle`, `items`, `limit` as properties, listen for  (the event's detail).
import { createTestimonialsGrid, type Review } from '@uispace/core/blocks/testimonials-grid'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class TestimonialsGridElement extends HTMLElement {

  #controller = createTestimonialsGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Review[],
    limit: undefined,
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

  #items: Review[] = [] as Review[]
  get items(): Review[] { return this.#items }
  set items(value: Review[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #limit?: number
  get limit(): number | undefined { return this.#limit }
  set limit(value: number | undefined) {
    this.#limit = value
    this.#controller.setLimit(value)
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
    n0.setAttribute('data-slot', "testimonials-grid")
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
    n6.setAttribute('data-slot', "testimonials-grid-wall")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (c: any) => c.id, (c: any) => {
      const n8 = document.createElement('figure')
      n8.setAttribute('data-slot', "testimonials-grid-card")
      const n9 = document.createElement('p')
      n9.setAttribute('data-slot', "testimonials-grid-stars")
      const n10 = document.createElement('span')
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "sr-only")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      n8.append(n9)
      const n14 = document.createElement('blockquote')
      const n15 = document.createElement('p')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      n8.append(n14)
      const n17 = document.createElement('figcaption')
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "testimonials-grid-avatar")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('img')
        n20.setAttribute('data-slot', "testimonials-grid-image")
        n20.setAttribute('alt', "")
        n20.setAttribute('draggable', "false")
        n20.setAttribute('decoding', "async")
        return { nodes: [n20], update: () => {
          attr(n20, 'src', c.avatar)
        } }
      }, undefined)
      n18.append(n19)
      const n21 = document.createTextNode('')
      n18.append(n21)
      n17.append(n18)
      const n22 = document.createElement('span')
      const n23 = document.createElement('strong')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('span')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n22.append(n25)
      n17.append(n22)
      n8.append(n17)
      const update = (next: any) => {
        c = next
        n8.style.setProperty('--i', text(c.index))
        n11.data = text(c.stars)
        n13.data = text(c.rated)
        n16.data = text(c.quote)
        n19show(Boolean(c.avatar))
        n21.data = text(c.initials)
        n24.data = text(c.name)
        n26.data = text(c.role)
      }
      update(c)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n27 = document.createComment('if')
    const n27show = toggle(n27, () => {
      const n28 = document.createElement('div')
      n28.setAttribute('data-slot', "testimonials-grid-more")
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "button")
      n29.setAttribute('data-variant', "outline")
      n29.addEventListener('click', () => controller.showAll())
      const n30 = document.createTextNode('')
      n29.append(n30)
      n28.append(n29)
      return { nodes: [n28], update: () => {
        n30.data = text(state.rest)
      } }
    }, undefined)
    n0.append(n27)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.cards)
      n27show(Boolean(state.more))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'testimonials-grid', controller: controller, agent: {'actions':{'showAll':'Show the rest of the reviews.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTestimonialsGrid(tag = 'us-testimonials-grid') {
  if (!customElements.get(tag)) customElements.define(tag, TestimonialsGridElement)
}
