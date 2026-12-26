// Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Usage-based pricing: drag the slider to your volume and the price counts to match.
// <us-pricing-slider>: set `title`, `subtitle`, `unit`, `stops`, `index`, `currency`, `cta`, `features` as properties, listen for "select" (the event's detail).
import { createPricingSlider, type PriceStop } from '@uispace/core/blocks/pricing-slider'
import { attr, keyed, text } from '@uispace/web/render'

export class PricingSliderElement extends HTMLElement {

  #controller = createPricingSlider({
    title: undefined as unknown as string,
    subtitle: undefined,
    unit: undefined as unknown as string,
    stops: [] as PriceStop[],
    index: undefined,
    currency: undefined,
    cta: undefined,
    features: undefined,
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

  #unit: string = undefined as unknown as string
  get unit(): string { return this.#unit }
  set unit(value: string) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  #stops: PriceStop[] = [] as PriceStop[]
  get stops(): PriceStop[] { return this.#stops }
  set stops(value: PriceStop[]) {
    this.#stops = value
    this.#controller.setStops(value)
  }

  #index?: number
  get index(): number | undefined { return this.#index }
  set index(value: number | undefined) {
    this.#index = value
    this.#controller.setIndex(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
  }

  #features?: string[]
  get features(): string[] | undefined { return this.#features }
  set features(value: string[] | undefined) {
    this.#features = value
    this.#controller.setFeatures(value)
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
    n0.setAttribute('data-slot', "pricing-slider")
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
    n6.setAttribute('data-slot', "pricing-slider-card")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "pricing-slider-top")
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "pricing-slider-amount")
    const n9 = document.createElement('strong')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('span')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n8.append(n11)
    n7.append(n8)
    const n13 = document.createElement('p')
    n13.setAttribute('data-slot', "pricing-slider-price")
    n13.setAttribute('aria-live', "polite")
    const n14 = document.createElement('strong')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('span')
    const n17 = document.createTextNode("/ month")
    n16.append(n17)
    n13.append(n16)
    n7.append(n13)
    n6.append(n7)
    const n18 = document.createElement('input')
    n18.setAttribute('type', "range")
    n18.setAttribute('data-slot', "pricing-slider-range")
    n18.setAttribute('min', "0")
    n18.setAttribute('step', "1")
    n6.append(n18)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "pricing-slider-ticks")
    n19.setAttribute('aria-hidden', "true")
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (t: any) => t.id, (t: any) => {
      const n21 = document.createElement('span')
      const n22 = document.createTextNode('')
      n21.append(n22)
      const update = (next: any) => {
        t = next
        attr(n21, 'data-on', t.on ? '' : undefined)
        n22.data = text(t.label)
      }
      update(t)
      return { node: n21, update }
    })
    n19.append(n20)
    n6.append(n19)
    const n23 = document.createElement('ul')
    n23.setAttribute('data-slot', "pricing-slider-features")
    const n24 = document.createComment('each')
    const n24list = keyed(n24, (f: any) => f.id, (f: any) => {
      const n25 = document.createElement('li')
      const n26 = document.createTextNode('')
      n25.append(n26)
      const update = (next: any) => {
        f = next
        n26.data = text(f.text)
      }
      update(f)
      return { node: n25, update }
    })
    n23.append(n24)
    n6.append(n23)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "button")
    n27.setAttribute('data-variant', "solid")
    n27.addEventListener('click', () => controller.choose())
    const n28 = document.createTextNode('')
    n27.append(n28)
    n6.append(n27)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n10.data = text(state.amount)
      n12.data = text(state.unit)
      n15.data = text(state.price)
      attr(n18, 'max', state.max)
      attr(n18, 'aria-label', state.unit)
      attr(n18, 'aria-valuetext', state.valueText)
      n18.style.setProperty('--fill', text(state.fill))
      n20list(state.ticks)
      n24list(state.features)
      n28.data = text(state.cta)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-slider', controller: controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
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

export function definePricingSlider(tag = 'us-pricing-slider') {
  if (!customElements.get(tag)) customElements.define(tag, PricingSliderElement)
}
