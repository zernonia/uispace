// Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
// <us-rating-summary>: set `counts`, `label` as properties, listen for "filter" (the event's detail).
import { createRatingSummary } from '@uispace/core/rating-summary'
import { attr, keyed, text } from '@uispace/web/render'

export class RatingSummaryElement extends HTMLElement {

  #controller = createRatingSummary({
    counts: [] as number[],
    label: undefined,
    onFilter: (detail) => this.dispatchEvent(new CustomEvent('filter', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #counts: number[] = [] as number[]
  get counts(): number[] { return this.#counts }
  set counts(value: number[]) {
    this.#counts = value
    this.#controller.setCounts(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "rating-summary")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "rating-summary-score")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "rating-summary-stars")
    n4.setAttribute('role', "img")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (s: any) => s.id, (s: any) => {
      const n6 = document.createElement('i')
      const update = (next: any) => {
        s = next
        n6.style.setProperty('--fill', text(s.fill))
      }
      update(s)
      return { node: n6, update }
    })
    n4.append(n5)
    n1.append(n4)
    const n7 = document.createElement('small')
    const n8 = document.createTextNode('')
    n7.append(n8)
    n1.append(n7)
    n0.append(n1)
    const n9 = document.createElement('ul')
    n9.setAttribute('data-slot', "rating-summary-bars")
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (r: any) => r.stars, (r: any) => {
      const n11 = document.createElement('li')
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "rating-summary-row")
      n12.addEventListener('click', () => controller.filter(r.stars))
      const n13 = document.createElement('span')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "rating-summary-track")
      n15.setAttribute('aria-hidden', "true")
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "rating-summary-fill")
      n15.append(n16)
      n12.append(n15)
      const n17 = document.createElement('span')
      n17.setAttribute('data-slot', "rating-summary-count")
      const n18 = document.createTextNode('')
      n17.append(n18)
      n12.append(n17)
      n11.append(n12)
      const update = (next: any) => {
        r = next
        n11.style.setProperty('--i', text(r.i))
        attr(n12, 'aria-pressed', r.on ? 'true' : 'false')
        n14.data = text(r.label)
        n16.style.setProperty('--pct', text(r.pct))
        n18.data = text(r.share)
      }
      update(r)
      return { node: n11, update }
    })
    n9.append(n10)
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.average)
      attr(n4, 'aria-label', state.aria)
      n5list(state.stars)
      n8.data = text(state.total)
      n10list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'rating-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRatingSummary(tag = 'us-rating-summary') {
  if (!customElements.get(tag)) customElements.define(tag, RatingSummaryElement)
}
