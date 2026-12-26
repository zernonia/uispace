// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
// <us-reviews-summary>: set `heading`, `reviews` as properties, listen for "helpful" (the event's detail).
import { createReviewsSummary, type Review } from '@uispace/core/blocks/reviews-summary'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ReviewsSummaryElement extends HTMLElement {

  #controller = createReviewsSummary({
    heading: undefined,
    reviews: [] as Review[],
    onHelpful: (detail) => this.dispatchEvent(new CustomEvent('helpful', { detail })),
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

  #reviews: Review[] = [] as Review[]
  get reviews(): Review[] { return this.#reviews }
  set reviews(value: Review[]) {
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
    n0.setAttribute('data-slot', "reviews-summary")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('aside')
    n1.setAttribute('data-slot', "reviews-summary-side")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    n4.setAttribute('data-slot', "reviews-summary-avg")
    const n5 = document.createElement('b')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "reviews-summary-stars")
    n7.setAttribute('role', "img")
    n4.append(n7)
    const n8 = document.createElement('small')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n4.append(n8)
    n1.append(n4)
    const n10 = document.createElement('ul')
    n10.setAttribute('data-slot', "reviews-summary-bars")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (b: any) => b.id, (b: any) => {
      const n12 = document.createElement('li')
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.addEventListener('click', () => controller.filter(b.s))
      const n14 = document.createElement('span')
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createTextNode('')
      n14.append(n15)
      const n16 = document.createTextNode(" ★")
      n14.append(n16)
      n13.append(n14)
      const n17 = document.createElement('i')
      n17.setAttribute('aria-hidden', "true")
      n13.append(n17)
      const n18 = document.createElement('small')
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n13.append(n18)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "sr-only")
      const n21 = document.createTextNode('')
      n20.append(n21)
      n13.append(n20)
      n12.append(n13)
      const update = (next: any) => {
        b = next
        attr(n13, 'aria-pressed', b.on ? 'true' : 'false')
        n13.style.setProperty('--pct', text(b.pct))
        n13.style.setProperty('--i', text(b.i))
        n15.data = text(b.s)
        n19.data = text(b.n)
        n21.data = text(b.label)
      }
      update(b)
      return { node: n12, update }
    })
    n10.append(n11)
    n1.append(n10)
    n0.append(n1)
    const n22 = document.createElement('ul')
    n22.setAttribute('data-slot', "reviews-summary-list")
    n22.setAttribute('aria-live', "polite")
    const n23 = document.createComment('each')
    const n23list = keyed(n23, (r: any) => r.id, (r: any) => {
      const n24 = document.createElement('li')
      n24.setAttribute('data-slot', "reviews-summary-review")
      const n25 = document.createElement('p')
      n25.setAttribute('data-slot', "reviews-summary-head")
      const n26 = document.createElement('span')
      n26.setAttribute('data-slot', "reviews-summary-stars")
      n26.setAttribute('role', "img")
      n25.append(n26)
      const n27 = document.createElement('b')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n25.append(n27)
      n24.append(n25)
      const n29 = document.createElement('p')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n24.append(n29)
      const n31 = document.createElement('p')
      n31.setAttribute('data-slot', "reviews-summary-meta")
      const n32 = document.createElement('span')
      const n33 = document.createTextNode('')
      n32.append(n33)
      const n34 = document.createTextNode(" · ")
      n32.append(n34)
      const n35 = document.createTextNode('')
      n32.append(n35)
      const n36 = document.createComment('if')
      const n36show = toggle(n36, () => {
        const n37 = document.createElement('em')
        const n38 = document.createTextNode("Verified")
        n37.append(n38)
        return { nodes: [n37], update: () => {
        } }
      }, undefined)
      n32.append(n36)
      n31.append(n32)
      const n39 = document.createElement('button')
      n39.setAttribute('type', "button")
      n39.addEventListener('click', () => controller.helpful(r.id))
      const n40 = document.createTextNode('')
      n39.append(n40)
      n31.append(n39)
      n24.append(n31)
      const update = (next: any) => {
        r = next
        n24.style.setProperty('--i', text(r.i))
        attr(n26, 'aria-label', r.starsLabel)
        n26.style.setProperty('--fill', text(r.stars))
        n28.data = text(r.title)
        n30.data = text(r.text)
        n33.data = text(r.author)
        n35.data = text(r.date)
        n36show(Boolean(r.verified))
        attr(n39, 'aria-pressed', r.helped ? 'true' : 'false')
        n40.data = text(r.count)
      }
      update(r)
      return { node: n24, update }
    })
    n22.append(n23)
    n0.append(n22)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n6.data = text(state.avg)
      attr(n7, 'aria-label', state.starsLabel)
      n7.style.setProperty('--fill', text(state.fill))
      n9.data = text(state.total)
      n11list(state.bars)
      n23list(state.reviews)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'reviews-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.','helpful':'Mark a review helpful: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineReviewsSummary(tag = 'us-reviews-summary') {
  if (!customElements.get(tag)) customElements.define(tag, ReviewsSummaryElement)
}
