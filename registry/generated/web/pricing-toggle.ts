// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
// <us-pricing-toggle>: set `title`, `subtitle`, `plans`, `yearly`, `currency` as properties, listen for "select" (the event's detail).
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class PricingToggleElement extends HTMLElement {

  #controller = createPricingToggle({
    title: undefined as unknown as string,
    subtitle: undefined,
    plans: [] as Plan[],
    yearly: undefined,
    currency: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "pricing-toggle")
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
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('ui-segmented-control')
      n7.setAttribute('data-part', "pricing-toggle-switch")
      n7.setAttribute('aria-label', "Billing period")
      n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.toggle($value === 'yearly') })
      const n8 = document.createElement('ui-segmented-control-indicator')
      n7.append(n8)
      const n9 = document.createElement('ui-segmented-control-item')
      n9.setAttribute('value', "monthly")
      const n10 = document.createTextNode("Monthly")
      n9.append(n10)
      n7.append(n9)
      const n11 = document.createElement('ui-segmented-control-item')
      n11.setAttribute('value', "yearly")
      const n12 = document.createTextNode("Yearly")
      n11.append(n12)
      const n13 = document.createElement('i')
      const n14 = document.createTextNode("−20%")
      n13.append(n14)
      n11.append(n13)
      n7.append(n11)
      return { nodes: [n7], update: () => {
        attr(n7, 'data-yearly', state.yearly ? '' : undefined)
        if ('value' in n7) { const n7$value = state.yearly ? 'yearly' : 'monthly'; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.yearly ? 'yearly' : 'monthly')
      } }
    }, undefined)
    n0.append(n6)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "pricing-toggle-plans")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (c: any) => c.id, (c: any) => {
      const n17 = document.createElement('article')
      n17.setAttribute('data-slot', "pricing-toggle-plan")
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('span')
        n19.setAttribute('data-slot', "pricing-toggle-flag")
        const n20 = document.createTextNode("Most popular")
        n19.append(n20)
        return { nodes: [n19], update: () => {
        } }
      }, undefined)
      n17.append(n18)
      const n21 = document.createElement('h3')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n17.append(n21)
      const n23 = document.createElement('p')
      n23.setAttribute('data-slot', "pricing-toggle-blurb")
      const n24 = document.createTextNode('')
      n23.append(n24)
      n17.append(n23)
      const n25 = document.createElement('p')
      n25.setAttribute('data-slot', "pricing-toggle-price")
      const n26 = document.createElement('strong')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createElement('span')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n25.append(n28)
      n17.append(n25)
      const n30 = document.createElement('button')
      n30.setAttribute('type', "button")
      n30.setAttribute('data-slot', "button")
      n30.addEventListener('click', () => controller.choose(c.id))
      const n31 = document.createTextNode('')
      n30.append(n31)
      n17.append(n30)
      const n32 = document.createElement('ul')
      const n33 = document.createComment('each')
      const n33list = keyed(n33, (f: any) => f.id, (f: any) => {
        const n34 = document.createElement('li')
        const n35 = document.createTextNode('')
        n34.append(n35)
        const update = (next: any) => {
          f = next
          n35.data = text(f.text)
        }
        update(f)
        return { node: n34, update }
      })
      n32.append(n33)
      n17.append(n32)
      const update = (next: any) => {
        c = next
        attr(n17, 'data-featured', c.featured ? '' : undefined)
        n18show(Boolean(c.featured))
        n22.data = text(c.name)
        n24.data = text(c.blurb)
        n27.data = text(c.price)
        n29.data = text(c.per)
        attr(n30, 'data-variant', c.featured ? 'solid' : 'outline')
        n31.data = text(c.cta)
        n33list(c.features)
      }
      update(c)
      return { node: n17, update }
    })
    n15.append(n16)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n6show(Boolean(state.periods))
      n16list(state.cards)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePricingToggle(tag = 'us-pricing-toggle') {
  if (!customElements.get(tag)) customElements.define(tag, PricingToggleElement)
}
