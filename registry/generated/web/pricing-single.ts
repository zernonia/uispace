// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
// <us-pricing-single>: set `plan`, `text`, `monthly`, `yearly`, `currency`, `features`, `minSeats` as properties, listen for "choose" (the event's detail).
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class PricingSingleElement extends HTMLElement {

  #given?: Node[]
  #controller = createPricingSingle({
    plan: undefined as unknown as string,
    text: undefined,
    monthly: undefined as unknown as number,
    yearly: undefined as unknown as number,
    currency: undefined,
    features: [] as string[],
    minSeats: undefined,
    onChoose: (detail) => this.dispatchEvent(new CustomEvent('choose', { detail })),
  })
  #unsubscribe?: () => void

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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "pricing-single")
    n0.setAttribute('data-block', "")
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
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "pricing-single-period")
    n7.setAttribute('role', "radiogroup")
    n7.setAttribute('aria-label', "Billing period")
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('role', "radio")
    n8.addEventListener('click', () => controller.period(false))
    const n9 = document.createTextNode("Monthly")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('role', "radio")
    n10.addEventListener('click', () => controller.period(true))
    const n11 = document.createTextNode("Yearly")
    n10.append(n11)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('em')
      const n14 = document.createTextNode('')
      n13.append(n14)
      return { nodes: [n13], update: () => {
        n14.data = text(state.save)
      } }
    }, undefined)
    n10.append(n12)
    n7.append(n10)
    n2.append(n7)
    const n15 = document.createElement('ul')
    n15.setAttribute('data-slot', "pricing-single-features")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (f: any) => f.id, (f: any) => {
      const n17 = document.createElement('li')
      const n18 = document.createTextNode('')
      n17.append(n18)
      const update = (next: any) => {
        f = next
        n17.style.setProperty('--i', text(f.i))
        n18.data = text(f.f)
      }
      update(f)
      return { node: n17, update }
    })
    n15.append(n16)
    n2.append(n15)
    n1.append(n2)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "pricing-single-side")
    const n20 = document.createElement('p')
    n20.setAttribute('data-slot', "pricing-single-per")
    const n21 = document.createElement('b')
    const n22 = document.createTextNode('')
    n21.append(n22)
    n20.append(n21)
    const n23 = document.createElement('small')
    const n24 = document.createTextNode(" per seat / month")
    n23.append(n24)
    n20.append(n23)
    n19.append(n20)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "pricing-single-seats")
    const n26 = document.createElement('span')
    const n27 = document.createTextNode("Seats")
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createElement('div')
    const n29 = document.createElement('button')
    n29.setAttribute('type', "button")
    n29.setAttribute('aria-label', "Fewer seats")
    n29.addEventListener('click', () => controller.seats(-1))
    const n30 = document.createTextNode("−")
    n29.append(n30)
    n28.append(n29)
    const n31 = document.createElement('output')
    n31.setAttribute('aria-live', "polite")
    const n32 = document.createTextNode('')
    n31.append(n32)
    n28.append(n31)
    const n33 = document.createElement('button')
    n33.setAttribute('type', "button")
    n33.setAttribute('aria-label', "More seats")
    n33.addEventListener('click', () => controller.seats(1))
    const n34 = document.createTextNode("+")
    n33.append(n34)
    n28.append(n33)
    n25.append(n28)
    n19.append(n25)
    const n35 = document.createElement('p')
    n35.setAttribute('data-slot', "pricing-single-total")
    const n36 = document.createElement('span')
    const n37 = document.createTextNode("Total")
    n36.append(n37)
    n35.append(n36)
    const n38 = document.createElement('b')
    n38.setAttribute('aria-live', "polite")
    const n39 = document.createTextNode('')
    n38.append(n39)
    const n40 = document.createElement('small')
    const n41 = document.createTextNode(" / mo")
    n40.append(n41)
    n38.append(n40)
    n35.append(n38)
    n19.append(n35)
    const n42 = document.createElement('small')
    n42.setAttribute('data-slot', "pricing-single-billed")
    const n43 = document.createTextNode('')
    n42.append(n43)
    n19.append(n42)
    const n44 = document.createElement('button')
    n44.setAttribute('type', "button")
    n44.setAttribute('data-slot', "button")
    n44.setAttribute('data-variant', "solid")
    n44.addEventListener('click', () => controller.choose())
    const n45 = document.createTextNode("Start free trial")
    n44.append(n45)
    n19.append(n44)
    n1.append(n19)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n4.data = text(state.plan)
      n6.data = text(state.text)
      attr(n8, 'aria-checked', state.yearly ? 'false' : 'true')
      attr(n10, 'aria-checked', state.yearly ? 'true' : 'false')
      n12show(Boolean(state.save))
      n16list(state.features)
      n22.data = text(state.per)
      n29.toggleAttribute('disabled', Boolean(state.fewest))
      n32.data = text(state.seats)
      n39.data = text(state.total)
      n43.data = text(state.billed)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function definePricingSingle(tag = 'us-pricing-single') {
  if (!customElements.get(tag)) customElements.define(tag, PricingSingleElement)
}
