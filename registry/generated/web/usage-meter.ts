// Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
// Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.
// <us-usage-meter>: set `items`, `plan`, `resets` as properties, listen for "upgrade" (the event's detail).
import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class UsageMeterElement extends HTMLElement {

  #controller = createUsageMeter({
    items: [] as Usage[],
    plan: undefined,
    resets: undefined,
    onUpgrade: (detail) => this.dispatchEvent(new CustomEvent('upgrade', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Usage[] = [] as Usage[]
  get items(): Usage[] { return this.#items }
  set items(value: Usage[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #plan?: string
  get plan(): string | undefined { return this.#plan }
  set plan(value: string | undefined) {
    this.#plan = value
    this.#controller.setPlan(value)
  }

  #resets?: string
  get resets(): string | undefined { return this.#resets }
  set resets(value: string | undefined) {
    this.#resets = value
    this.#controller.setResets(value)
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
    n0.setAttribute('data-slot', "usage-meter")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "usage-meter-head")
    const n2 = document.createElement('div')
    const n3 = document.createElement('h3')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('small')
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.resets)
      } }
    }, undefined)
    n2.append(n5)
    n1.append(n2)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('data-slot', "button")
      n9.setAttribute('data-variant', "solid")
      n9.setAttribute('data-size', "sm")
      n9.addEventListener('click', () => controller.upgrade())
      const n10 = document.createTextNode("Upgrade")
      n9.append(n10)
      return { nodes: [n9], update: () => {
      } }
    }, undefined)
    n1.append(n8)
    n0.append(n1)
    const n11 = document.createElement('ul')
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (u: any) => u.id, (u: any) => {
      const n13 = document.createElement('li')
      n13.setAttribute('data-slot', "usage-meter-item")
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "usage-meter-row")
      const n15 = document.createElement('b')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      const n17 = document.createElement('span')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n14.append(n17)
      n13.append(n14)
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "usage-meter-track")
      n19.setAttribute('role', "meter")
      n19.setAttribute('aria-valuemin', "0")
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "usage-meter-fill")
      n19.append(n20)
      n13.append(n19)
      const n21 = document.createElement('small')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n13.append(n21)
      const update = (next: any) => {
        u = next
        attr(n13, 'data-level', u.level)
        n13.style.setProperty('--pct', text(u.pct))
        n13.style.setProperty('--i', text(u.i))
        n16.data = text(u.label)
        n18.data = text(u.text)
        attr(n19, 'aria-valuemax', u.limit)
        attr(n19, 'aria-valuenow', u.used)
        attr(n19, 'aria-label', u.label)
        n22.data = text(u.left)
      }
      update(u)
      return { node: n13, update }
    })
    n11.append(n12)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.plan)
      n5show(Boolean(state.resets))
      n8show(Boolean(state.warn))
      n12list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'usage-meter', controller: controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineUsageMeter(tag = 'us-usage-meter') {
  if (!customElements.get(tag)) customElements.define(tag, UsageMeterElement)
}
