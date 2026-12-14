// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
// <us-pricing-toggle>: set `title`, `subtitle`, `plans`, `yearly`, `currency` as properties, listen for "select" (the event's detail).
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class PricingToggleElement extends HTMLElement {

  #given?: Node[]
  #controller = createPricingToggle({
    title: undefined as unknown as string,
    subtitle: undefined,
    plans: [] as Plan[],
    yearly: undefined,
    currency: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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

  #plans: Plan[] = [] as Plan[]
  get plans(): Plan[] { return this.#plans }
  set plans(value: Plan[]) {
    this.#plans = value
    this.#controller.setPlans(value)
  }

  #yearly?: boolean
  get yearly(): boolean | undefined { return this.#yearly }
  set yearly(value: boolean | undefined) {
    this.#yearly = value
    this.#controller.setYearly(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "pricing-toggle")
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
    n6.setAttribute('data-slot', "pricing-toggle-switch")
    n6.setAttribute('role', "radiogroup")
    n6.setAttribute('aria-label', "Billing period")
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "pricing-toggle-pill")
    n7.setAttribute('aria-hidden', "true")
    n6.append(n7)
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('role', "radio")
    n8.addEventListener('click', () => controller.toggle(false))
    const n9 = document.createTextNode("Monthly")
    n8.append(n9)
    n6.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('role', "radio")
    n10.addEventListener('click', () => controller.toggle(true))
    const n11 = document.createTextNode("Yearly")
    n10.append(n11)
    const n12 = document.createElement('i')
    const n13 = document.createTextNode("−20%")
    n12.append(n13)
    n10.append(n12)
    n6.append(n10)
    n0.append(n6)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "pricing-toggle-plans")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (c: any) => c.id, (c: any) => {
      const n16 = document.createElement('article')
      n16.setAttribute('data-slot', "pricing-toggle-plan")
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('span')
        n18.setAttribute('data-slot', "pricing-toggle-flag")
        const n19 = document.createTextNode("Most popular")
        n18.append(n19)
        return { nodes: [n18], update: () => {
        } }
      }, undefined)
      n16.append(n17)
      const n20 = document.createElement('h3')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n16.append(n20)
      const n22 = document.createElement('p')
      n22.setAttribute('data-slot', "pricing-toggle-blurb")
      const n23 = document.createTextNode('')
      n22.append(n23)
      n16.append(n22)
      const n24 = document.createElement('p')
      n24.setAttribute('data-slot', "pricing-toggle-price")
      const n25 = document.createElement('strong')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      const n27 = document.createElement('span')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n24.append(n27)
      n16.append(n24)
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "button")
      n29.addEventListener('click', () => controller.choose(c.id))
      const n30 = document.createTextNode('')
      n29.append(n30)
      n16.append(n29)
      const n31 = document.createElement('ul')
      const n32 = document.createComment('each')
      const n32list = keyed(n32, (f: any) => f.id, (f: any) => {
        const n33 = document.createElement('li')
        const n34 = document.createTextNode('')
        n33.append(n34)
        const update = (next: any) => {
          f = next
          n34.data = text(f.text)
        }
        update(f)
        return { node: n33, update }
      })
      n31.append(n32)
      n16.append(n31)
      const update = (next: any) => {
        c = next
        attr(n16, 'data-featured', c.featured ? '' : undefined)
        n17show(Boolean(c.featured))
        n21.data = text(c.name)
        n23.data = text(c.blurb)
        n26.data = text(c.price)
        n28.data = text(c.per)
        attr(n29, 'data-variant', c.featured ? 'solid' : 'outline')
        n30.data = text(c.cta)
        n32list(c.features)
      }
      update(c)
      return { node: n16, update }
    })
    n14.append(n15)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      attr(n6, 'data-yearly', state.yearly ? '' : undefined)
      attr(n8, 'aria-checked', state.yearly ? 'false' : 'true')
      attr(n10, 'aria-checked', state.yearly ? 'true' : 'false')
      n15list(state.cards)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function definePricingToggle(tag = 'us-pricing-toggle') {
  if (!customElements.get(tag)) customElements.define(tag, PricingToggleElement)
}
