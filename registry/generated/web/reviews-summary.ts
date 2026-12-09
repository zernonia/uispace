// Generated from registry/reviews-summary/reviews-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.
// <uv-reviews-summary>: set `heading`, `reviews` as properties, listen for "helpful" (the event's detail).
import { createReviewsSummary, type Review } from '@uiverse/core/blocks/reviews-summary'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class ReviewsSummaryElement extends HTMLElement {

  #given?: Node[]
  #controller = createReviewsSummary({
    heading: undefined,
    reviews: [] as Review[],
    onHelpful: (detail) => this.dispatchEvent(new CustomEvent('helpful', { detail })),
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "reviews-summary")
    n0.setAttribute('data-block', "")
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
      const n15 = document.createTextNode('')
      n14.append(n15)
      const n16 = document.createTextNode(" ★")
      n14.append(n16)
      n13.append(n14)
      const n17 = document.createElement('i')
      n17.setAttribute('aria-hidden', "true")
      n13.append(n17)
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n13.append(n18)
      n12.append(n13)
      const update = (next: any) => {
        b = next
        attr(n13, 'aria-pressed', b.on ? 'true' : 'false')
        attr(n13, 'aria-label', b.label)
        n13.style.setProperty('--pct', text(b.pct))
        n13.style.setProperty('--i', text(b.i))
        n15.data = text(b.s)
        n19.data = text(b.n)
      }
      update(b)
      return { node: n12, update }
    })
    n10.append(n11)
    n1.append(n10)
    n0.append(n1)
    const n20 = document.createElement('ul')
    n20.setAttribute('data-slot', "reviews-summary-list")
    n20.setAttribute('aria-live', "polite")
    const n21 = document.createComment('each')
    const n21list = keyed(n21, (r: any) => r.id, (r: any) => {
      const n22 = document.createElement('li')
      n22.setAttribute('data-slot', "reviews-summary-review")
      const n23 = document.createElement('p')
      n23.setAttribute('data-slot', "reviews-summary-head")
      const n24 = document.createElement('span')
      n24.setAttribute('data-slot', "reviews-summary-stars")
      n24.setAttribute('role', "img")
      n23.append(n24)
      const n25 = document.createElement('b')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n23.append(n25)
      n22.append(n23)
      const n27 = document.createElement('p')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n22.append(n27)
      const n29 = document.createElement('p')
      n29.setAttribute('data-slot', "reviews-summary-meta")
      const n30 = document.createElement('span')
      const n31 = document.createTextNode('')
      n30.append(n31)
      const n32 = document.createTextNode(" · ")
      n30.append(n32)
      const n33 = document.createTextNode('')
      n30.append(n33)
      const n34 = document.createComment('if')
      const n34show = toggle(n34, () => {
        const n35 = document.createElement('em')
        const n36 = document.createTextNode("Verified")
        n35.append(n36)
        return { nodes: [n35], update: () => {
        } }
      }, undefined)
      n30.append(n34)
      n29.append(n30)
      const n37 = document.createElement('button')
      n37.setAttribute('type', "button")
      n37.addEventListener('click', () => controller.helpful(r.id))
      const n38 = document.createTextNode('')
      n37.append(n38)
      n29.append(n37)
      n22.append(n29)
      const update = (next: any) => {
        r = next
        n22.style.setProperty('--i', text(r.i))
        attr(n24, 'aria-label', r.starsLabel)
        n24.style.setProperty('--fill', text(r.stars))
        n26.data = text(r.title)
        n28.data = text(r.text)
        n31.data = text(r.author)
        n33.data = text(r.date)
        n34show(Boolean(r.verified))
        attr(n37, 'aria-pressed', r.helped ? 'true' : 'false')
        n38.data = text(r.count)
      }
      update(r)
      return { node: n22, update }
    })
    n20.append(n21)
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n3.data = text(state.heading)
      n6.data = text(state.avg)
      attr(n7, 'aria-label', state.starsLabel)
      n7.style.setProperty('--fill', text(state.fill))
      n9.data = text(state.total)
      n11list(state.bars)
      n21list(state.reviews)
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

export function defineReviewsSummary(tag = 'uv-reviews-summary') {
  if (!customElements.get(tag)) customElements.define(tag, ReviewsSummaryElement)
}
