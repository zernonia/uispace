// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
// <us-pricing-single>: set `plan`, `text`, `monthly`, `yearly`, `currency`, `features`, `minSeats`, `unit`, `cta` as properties, listen for "choose" (the event's detail).
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class PricingSingleElement extends HTMLElement {

  #controller = createPricingSingle({
    plan: undefined as unknown as string,
    text: undefined,
    monthly: undefined as unknown as number,
    yearly: undefined as unknown as number,
    currency: undefined,
    features: [] as string[],
    minSeats: undefined,
    unit: undefined,
    cta: undefined,
    onChoose: (detail) => this.dispatchEvent(new CustomEvent('choose', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #plan: string = undefined as unknown as string
  get plan(): string { return this.#plan }
  set plan(value: string) {
    this.#plan = value
    this.#controller.setPlan(value)
  }

  #text?: string
  get text(): string | undefined { return this.#text }
  set text(value: string | undefined) {
    this.#text = value
    this.#controller.setText(value)
  }

  #monthly: number = undefined as unknown as number
  get monthly(): number { return this.#monthly }
  set monthly(value: number) {
    this.#monthly = value
    this.#controller.setMonthly(value)
  }

  #yearly: number = undefined as unknown as number
  get yearly(): number { return this.#yearly }
  set yearly(value: number) {
    this.#yearly = value
    this.#controller.setYearly(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #features: string[] = [] as string[]
  get features(): string[] { return this.#features }
  set features(value: string[]) {
    this.#features = value
    this.#controller.setFeatures(value)
  }

  #minSeats?: number
  get minSeats(): number | undefined { return this.#minSeats }
  set minSeats(value: number | undefined) {
    this.#minSeats = value
    this.#controller.setMinSeats(value)
  }

  #unit?: string
  get unit(): string | undefined { return this.#unit }
  set unit(value: string | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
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
    n0.setAttribute('data-slot', "pricing-single")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "pricing-single-card")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "pricing-single-main")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    const n7 = document.createElement('ui-segmented-control')
    n7.setAttribute('data-part', "pricing-single-period")
    n7.setAttribute('aria-label', "Billing period")
    n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.period($value === 'yearly') })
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
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('em')
      const n15 = document.createTextNode('')
      n14.append(n15)
      return { nodes: [n14], update: () => {
        n15.data = text(state.save)
      } }
    }, undefined)
    n11.append(n13)
    n7.append(n11)
    n2.append(n7)
    const n16 = document.createElement('ul')
    n16.setAttribute('data-slot', "pricing-single-features")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (f: any) => f.id, (f: any) => {
      const n18 = document.createElement('li')
      const n19 = document.createTextNode('')
      n18.append(n19)
      const update = (next: any) => {
        f = next
        n18.style.setProperty('--i', text(f.i))
        n19.data = text(f.f)
      }
      update(f)
      return { node: n18, update }
    })
    n16.append(n17)
    n2.append(n16)
    n1.append(n2)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "pricing-single-side")
    const n21 = document.createElement('p')
    n21.setAttribute('data-slot', "pricing-single-per")
    const n22 = document.createElement('b')
    const n23 = document.createTextNode('')
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createElement('small')
    const n25 = document.createTextNode(" ")
    n24.append(n25)
    const n26 = document.createTextNode('')
    n24.append(n26)
    n21.append(n24)
    n20.append(n21)
    const n27 = document.createElement('div')
    n27.setAttribute('data-slot', "pricing-single-seats")
    const n28 = document.createElement('span')
    const n29 = document.createTextNode('')
    n28.append(n29)
    n27.append(n28)
    const n30 = document.createElement('div')
    const n31 = document.createElement('button')
    n31.setAttribute('type', "button")
    n31.addEventListener('click', () => controller.seats(-1))
    const n32 = document.createTextNode("−")
    n31.append(n32)
    n30.append(n31)
    const n33 = document.createElement('output')
    n33.setAttribute('aria-live', "polite")
    const n34 = document.createTextNode('')
    n33.append(n34)
    n30.append(n33)
    const n35 = document.createElement('button')
    n35.setAttribute('type', "button")
    n35.addEventListener('click', () => controller.seats(1))
    const n36 = document.createTextNode("+")
    n35.append(n36)
    n30.append(n35)
    n27.append(n30)
    n20.append(n27)
    const n37 = document.createElement('p')
    n37.setAttribute('data-slot', "pricing-single-total")
    const n38 = document.createElement('span')
    const n39 = document.createTextNode("Total")
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createElement('b')
    n40.setAttribute('aria-live', "polite")
    const n41 = document.createTextNode('')
    n40.append(n41)
    const n42 = document.createElement('small')
    const n43 = document.createTextNode(" / mo")
    n42.append(n43)
    n40.append(n42)
    n37.append(n40)
    n20.append(n37)
    const n44 = document.createElement('small')
    n44.setAttribute('data-slot', "pricing-single-billed")
    const n45 = document.createTextNode('')
    n44.append(n45)
    n20.append(n44)
    const n46 = document.createElement('button')
    n46.setAttribute('type', "button")
    n46.setAttribute('data-slot', "button")
    n46.setAttribute('data-variant', "solid")
    n46.addEventListener('click', () => controller.choose())
    const n47 = document.createTextNode('')
    n46.append(n47)
    n20.append(n46)
    n1.append(n20)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.plan)
      n6.data = text(state.text)
      n13show(Boolean(state.save))
      if ('value' in n7) { const n7$value = state.yearly ? 'yearly' : 'monthly'; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.yearly ? 'yearly' : 'monthly')
      n17list(state.features)
      n23.data = text(state.per)
      n26.data = text(state.perUnit)
      n29.data = text(state.unitLabel)
      attr(n31, 'aria-label', state.fewer)
      n31.toggleAttribute('disabled', Boolean(state.fewest))
      n34.data = text(state.seats)
      attr(n35, 'aria-label', state.more)
      n41.data = text(state.total)
      n45.data = text(state.billed)
      n47.data = text(state.cta)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePricingSingle(tag = 'us-pricing-single') {
  if (!customElements.get(tag)) customElements.define(tag, PricingSingleElement)
}
