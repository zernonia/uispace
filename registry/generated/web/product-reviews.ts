// Generated from registry/product-reviews/product-reviews.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.
// <us-product-reviews>: set `heading`, `subheading`, `reviews` as properties, listen for "filter" (the event's detail).
import { createProductReviews, type ReviewItem } from '@uispace/core/blocks/product-reviews'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineRatingSummary } from './rating-summary'

export class ProductReviewsElement extends HTMLElement {

  #controller = createProductReviews({
    heading: undefined,
    subheading: undefined,
    reviews: [] as ReviewItem[],
    onFilter: (detail) => this.dispatchEvent(new CustomEvent('filter', { detail })),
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

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #reviews: ReviewItem[] = [] as ReviewItem[]
  get reviews(): ReviewItem[] { return this.#reviews }
  set reviews(value: ReviewItem[]) {
    this.#reviews = value
    this.#controller.setReviews(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRatingSummary()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "product-reviews")
    n0.setAttribute('data-block', "")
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
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "product-reviews-grid")
    const n8 = document.createElement('us-rating-summary') as any
    n8.addEventListener('filter', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.filter($event.stars) })
    n7.append(n8)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "product-reviews-list")
    const n10 = document.createElement('p')
    n10.setAttribute('data-slot', "block-note")
    n10.setAttribute('aria-live', "polite")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('ul')
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (r: any) => r.id, (r: any) => {
      const n14 = document.createElement('li')
      n14.setAttribute('data-slot', "product-reviews-item")
      const n15 = document.createElement('header')
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "social-post-avatar")
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('img')
        n18.setAttribute('alt', "")
        n18.setAttribute('decoding', "async")
        return { nodes: [n18], update: () => {
          attr(n18, 'src', r.avatar)
        } }
      }, undefined)
      n16.append(n17)
      const n19 = document.createTextNode('')
      n16.append(n19)
      n15.append(n16)
      const n20 = document.createElement('div')
      const n21 = document.createElement('b')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n20.append(n21)
      const n23 = document.createElement('small')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n20.append(n23)
      n15.append(n20)
      const n25 = document.createElement('span')
      n25.setAttribute('data-slot', "product-reviews-stars")
      n25.setAttribute('role', "img")
      const n26 = document.createTextNode('')
      n25.append(n26)
      n15.append(n25)
      n14.append(n15)
      const n27 = document.createElement('h3')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n14.append(n27)
      const n29 = document.createElement('p')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n14.append(n29)
      const update = (next: any) => {
        r = next
        n17show(Boolean(r.avatar))
        n19.data = text(r.initials)
        n22.data = text(r.name)
        n24.data = text(r.date)
        attr(n25, 'aria-label', r.starsLabel)
        n26.data = text(r.stars)
        n28.data = text(r.title)
        n30.data = text(r.text)
      }
      update(r)
      return { node: n14, update }
    })
    n12.append(n13)
    n9.append(n12)
    const n31 = document.createComment('if')
    const n31show = toggle(n31, () => {
      const n32 = document.createElement('p')
      n32.setAttribute('data-slot', "block-note")
      const n33 = document.createTextNode("No reviews with that rating yet.")
      n32.append(n33)
      return { nodes: [n32], update: () => {
      } }
    }, undefined)
    n9.append(n31)
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.counts !== (state.counts)) n8.counts = state.counts
      n11.data = text(state.filterText)
      n13list(state.shown)
      n31show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'product-reviews', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5); null shows every review.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineProductReviews(tag = 'us-product-reviews') {
  if (!customElements.get(tag)) customElements.define(tag, ProductReviewsElement)
}
