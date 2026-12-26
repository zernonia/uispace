// Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.
// <us-features-compare>: set `heading`, `subheading`, `us`, `them`, `rows` as properties, listen for  (the event's detail).
import { createFeaturesCompare, type CompareRow } from '@uispace/core/blocks/features-compare'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesCompareElement extends HTMLElement {

  #controller = createFeaturesCompare({
    heading: undefined as unknown as string,
    subheading: undefined,
    us: undefined,
    them: undefined,
    rows: [] as CompareRow[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #us?: string
  get us(): string | undefined { return this.#us }
  set us(value: string | undefined) {
    this.#us = value
    this.#controller.setUs(value)
  }

  #them?: string
  get them(): string | undefined { return this.#them }
  set them(value: string | undefined) {
    this.#them = value
    this.#controller.setThem(value)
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
    n0.setAttribute('data-slot', "features-compare")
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
    n6.setAttribute('data-slot', "features-compare-card")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "features-compare-bar")
    const n8 = document.createElement('label')
    n8.setAttribute('data-slot', "features-compare-switch")
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('role', "switch")
    n9.setAttribute('aria-label', "Only differences")
    n9.addEventListener('click', () => controller.toggle())
    const n10 = document.createElement('i')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createTextNode("Only differences")
    n8.append(n11)
    n7.append(n8)
    n6.append(n7)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "features-compare-head")
    const n13 = document.createElement('span')
    const n14 = document.createTextNode("Feature")
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('b')
    n15.setAttribute('data-slot', "features-compare-us")
    const n16 = document.createTextNode('')
    n15.append(n16)
    n12.append(n15)
    const n17 = document.createElement('b')
    const n18 = document.createTextNode('')
    n17.append(n18)
    n12.append(n17)
    n6.append(n12)
    const n19 = document.createElement('ul')
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (r: any) => r.id, (r: any) => {
      const n21 = document.createElement('li')
      n21.setAttribute('data-slot', "features-compare-row")
      const n22 = document.createElement('span')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createElement('span')
      n24.setAttribute('data-slot', "features-compare-mark")
      n24.setAttribute('role', "img")
      const n25 = document.createTextNode('')
      n24.append(n25)
      n21.append(n24)
      const n26 = document.createElement('span')
      n26.setAttribute('data-slot', "features-compare-mark")
      n26.setAttribute('role', "img")
      const n27 = document.createTextNode('')
      n26.append(n27)
      n21.append(n26)
      const update = (next: any) => {
        r = next
        n21.style.setProperty('--i', text(r.i))
        n23.data = text(r.label)
        attr(n24, 'data-yes', r.us.yes ? '' : undefined)
        attr(n24, 'data-no', r.us.no ? '' : undefined)
        attr(n24, 'aria-label', r.us.label)
        n25.data = text(r.us.text)
        attr(n26, 'data-yes', r.them.yes ? '' : undefined)
        attr(n26, 'data-no', r.them.no ? '' : undefined)
        attr(n26, 'aria-label', r.them.label)
        n27.data = text(r.them.text)
      }
      update(r)
      return { node: n21, update }
    })
    n19.append(n20)
    n6.append(n19)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('p')
      n29.setAttribute('data-slot', "features-compare-note")
      const n30 = document.createTextNode('')
      n29.append(n30)
      const n31 = document.createTextNode(" rows are the same for both.")
      n29.append(n31)
      return { nodes: [n29], update: () => {
        n30.data = text(state.hidden)
      } }
    }, undefined)
    n6.append(n28)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      attr(n9, 'aria-checked', state.diff ? 'true' : 'false')
      n16.data = text(state.us)
      n18.data = text(state.them)
      n20list(state.rows)
      n28show(Boolean(state.hidden))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-compare', controller: controller, agent: {'actions':{'toggle':'Show only the rows that differ, or every row again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesCompare(tag = 'us-features-compare') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesCompareElement)
}
