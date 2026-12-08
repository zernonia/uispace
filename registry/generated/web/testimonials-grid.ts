// Generated from registry/testimonials-grid/testimonials-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.
// <uv-testimonials-grid>: set `title`, `subtitle`, `items`, `limit` as properties, listen for  (the event's detail).
import { createTestimonialsGrid, type Review } from '@uiverse/core/blocks/testimonials-grid'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class TestimonialsGridElement extends HTMLElement {

  #given?: Node[]
  #controller = createTestimonialsGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Review[],
    limit: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "testimonials-grid")
    n0.setAttribute('data-block', "")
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
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('span')
      const n21 = document.createElement('strong')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n20.append(n21)
      const n23 = document.createElement('span')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n20.append(n23)
      n17.append(n20)
      n8.append(n17)
      const update = (next: any) => {
        c = next
        n8.style.setProperty('--i', text(c.index))
        n11.data = text(c.stars)
        n13.data = text(c.rated)
        n16.data = text(c.quote)
        n19.data = text(c.initials)
        n22.data = text(c.name)
        n24.data = text(c.role)
      }
      update(c)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n25 = document.createComment('if')
    const n25show = toggle(n25, () => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "testimonials-grid-more")
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "button")
      n27.setAttribute('data-variant', "outline")
      n27.addEventListener('click', () => controller.showAll())
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      return { nodes: [n26], update: () => {
        n28.data = text(state.rest)
      } }
    }, undefined)
    n0.append(n25)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.cards)
      n25show(Boolean(state.more))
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

export function defineTestimonialsGrid(tag = 'uv-testimonials-grid') {
  if (!customElements.get(tag)) customElements.define(tag, TestimonialsGridElement)
}
