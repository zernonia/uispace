// Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.
// <us-pricing-compare>: set `title`, `plans`, `rows` as properties, listen for  (the event's detail).
import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PricingCompareElement extends HTMLElement {

  #controller = createPricingCompare({
    title: undefined as unknown as string,
    plans: [] as string[],
    rows: [] as CompareRow[],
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

  #plans: string[] = [] as string[]
  get plans(): string[] { return this.#plans }
  set plans(value: string[]) {
    this.#plans = value
    this.#controller.setPlans(value)
  }

  #rows: CompareRow[] = [] as CompareRow[]
  get rows(): CompareRow[] { return this.#rows }
  set rows(value: CompareRow[]) {
    this.#rows = value
    this.#controller.setRows(value)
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
    n0.setAttribute('data-slot', "pricing-compare")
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
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "pricing-compare-scroll")
    n4.setAttribute('tabindex', "0")
    n4.setAttribute('role', "region")
    const n5 = document.createElement('table')
    n5.setAttribute('data-slot', "pricing-compare-table")
    const n6 = document.createElement('thead')
    const n7 = document.createElement('tr')
    const n8 = document.createElement('th')
    n8.setAttribute('scope', "col")
    const n9 = document.createElement('span')
    n9.setAttribute('data-slot', "sr-only")
    const n10 = document.createTextNode("Feature")
    n9.append(n10)
    n8.append(n9)
    n7.append(n8)
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (h: any) => h.id, (h: any) => {
      const n12 = document.createElement('th')
      n12.setAttribute('scope', "col")
      const n13 = document.createTextNode('')
      n12.append(n13)
      const update = (next: any) => {
        h = next
        attr(n12, 'data-featured', h.featured ? '' : undefined)
        attr(n12, 'data-hot', h.hot ? '' : undefined)
        attr(n12, 'data-col', h.index)
        n13.data = text(h.name)
      }
      update(h)
      return { node: n12, update }
    })
    n7.append(n11)
    n6.append(n7)
    n5.append(n6)
    const n14 = document.createElement('tbody')
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (r: any) => r.id, (r: any) => {
      const n16 = document.createElement('tr')
      const n17 = document.createElement('th')
      n17.setAttribute('scope', "row")
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createComment('each')
      const n19list = keyed(n19, (c: any) => c.id, (c: any) => {
        const n20 = document.createElement('td')
        const n21 = document.createComment('if')
        const n21show = toggle(n21, () => {
          const n22 = document.createElement('span')
          n22.setAttribute('data-slot', "pricing-compare-yes")
          n22.setAttribute('role', "img")
          n22.setAttribute('aria-label', "Included")
          return { nodes: [n22], update: () => {
          } }
        }, undefined)
        n20.append(n21)
        const n23 = document.createComment('if')
        const n23show = toggle(n23, () => {
          const n24 = document.createElement('span')
          n24.setAttribute('data-slot', "pricing-compare-no")
          n24.setAttribute('role', "img")
          n24.setAttribute('aria-label', "Not included")
          return { nodes: [n24], update: () => {
          } }
        }, undefined)
        n20.append(n23)
        const n25 = document.createComment('if')
        const n25show = toggle(n25, () => {
          const n26 = document.createElement('span')
          const n27 = document.createTextNode('')
          n26.append(n27)
          return { nodes: [n26], update: () => {
            n27.data = text(c.text)
          } }
        }, undefined)
        n20.append(n25)
        const update = (next: any) => {
          c = next
          attr(n20, 'data-featured', c.featured ? '' : undefined)
          attr(n20, 'data-hot', c.hot ? '' : undefined)
          attr(n20, 'data-col', c.index)
          n21show(Boolean(c.yes))
          n23show(Boolean(c.no))
          n25show(Boolean(c.text))
        }
        update(c)
        return { node: n20, update }
      })
      n16.append(n19)
      const update = (next: any) => {
        r = next
        n18.data = text(r.feature)
        n19list(r.cells)
      }
      update(r)
      return { node: n16, update }
    })
    n14.append(n15)
    n5.append(n14)
    n4.append(n5)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      attr(n4, 'aria-label', state.title)
      n11list(state.heads)
      n15list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-compare', controller: controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePricingCompare(tag = 'us-pricing-compare') {
  if (!customElements.get(tag)) customElements.define(tag, PricingCompareElement)
}
