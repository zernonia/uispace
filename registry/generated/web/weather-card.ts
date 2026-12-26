// Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.
// <us-weather-card>: set `city`, `temp`, `sky`, `high`, `low`, `hours`, `unit` as properties, listen for  (the event's detail).
import { createWeatherCard, type Sky, type WeatherHour } from '@uispace/core/weather-card'
import { attr, keyed, text } from '@uispace/web/render'

export class WeatherCardElement extends HTMLElement {

  #controller = createWeatherCard({
    city: undefined as unknown as string,
    temp: undefined as unknown as number,
    sky: undefined as unknown as Sky,
    high: undefined as unknown as number,
    low: undefined as unknown as number,
    hours: undefined,
    unit: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #city: string = undefined as unknown as string
  get city(): string { return this.#city }
  set city(value: string) {
    this.#city = value
    this.#controller.setCity(value)
  }

  #temp: number = undefined as unknown as number
  get temp(): number { return this.#temp }
  set temp(value: number) {
    this.#temp = value
    this.#controller.setTemp(value)
  }

  #sky: Sky = undefined as unknown as Sky
  get sky(): Sky { return this.#sky }
  set sky(value: Sky) {
    this.#sky = value
    this.#controller.setSky(value)
  }

  #high: number = undefined as unknown as number
  get high(): number { return this.#high }
  set high(value: number) {
    this.#high = value
    this.#controller.setHigh(value)
  }

  #low: number = undefined as unknown as number
  get low(): number { return this.#low }
  set low(value: number) {
    this.#low = value
    this.#controller.setLow(value)
  }

  #hours?: WeatherHour[]
  get hours(): WeatherHour[] | undefined { return this.#hours }
  set hours(value: WeatherHour[] | undefined) {
    this.#hours = value
    this.#controller.setHours(value)
  }

  #unit?: 'c' | 'f'
  get unit(): 'c' | 'f' | undefined { return this.#unit }
  set unit(value: 'c' | 'f' | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('article')
    n0.setAttribute('data-slot', "weather-card")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "weather-card-sky")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "weather-card-sun")
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "weather-card-cloud")
    n1.append(n3)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (d: any) => d.id, (d: any) => {
      const n5 = document.createElement('i')
      n5.setAttribute('data-slot', "weather-card-drop")
      const update = (next: any) => {
        d = next
        n5.style.setProperty('--i', text(d.i))
      }
      update(d)
      return { node: n5, update }
    })
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('header')
    n6.setAttribute('data-slot', "weather-card-head")
    const n7 = document.createElement('div')
    const n8 = document.createElement('h3')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('p')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n7.append(n10)
    n6.append(n7)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "weather-card-unit")
    n12.setAttribute('role', "group")
    n12.setAttribute('aria-label', "Unit")
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.addEventListener('click', () => controller.setUnitTo('c'))
    const n14 = document.createTextNode("°C")
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.addEventListener('click', () => controller.setUnitTo('f'))
    const n16 = document.createTextNode("°F")
    n15.append(n16)
    n12.append(n15)
    n6.append(n12)
    n0.append(n6)
    const n17 = document.createElement('p')
    n17.setAttribute('data-slot', "weather-card-temp")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n0.append(n17)
    const n19 = document.createElement('p')
    n19.setAttribute('data-slot', "weather-card-range")
    const n20 = document.createTextNode('')
    n19.append(n20)
    n0.append(n19)
    const n21 = document.createElement('ol')
    n21.setAttribute('data-slot', "weather-card-hours")
    const n22 = document.createComment('each')
    const n22list = keyed(n22, (h: any) => h.id, (h: any) => {
      const n23 = document.createElement('li')
      const n24 = document.createElement('small')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      const n26 = document.createElement('span')
      n26.setAttribute('data-slot', "weather-card-glyph")
      n26.setAttribute('aria-hidden', "true")
      n23.append(n26)
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "weather-card-bar")
      n27.setAttribute('aria-hidden', "true")
      n23.append(n27)
      const n28 = document.createElement('b')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n23.append(n28)
      const update = (next: any) => {
        h = next
        attr(n23, 'data-sky', h.sky)
        n23.style.setProperty('--warmth', text(h.warmth))
        n23.style.setProperty('--i', text(h.i))
        n25.data = text(h.time)
        n29.data = text(h.temp)
      }
      update(h)
      return { node: n23, update }
    })
    n21.append(n22)
    n0.append(n21)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-sky', state.sky)
      attr(n0, 'class', (this.className || undefined))
      n4list(state.drops)
      n9.data = text(state.city)
      n11.data = text(state.condition)
      attr(n13, 'aria-pressed', state.c ? 'true' : 'false')
      attr(n15, 'aria-pressed', state.f ? 'true' : 'false')
      n18.data = text(state.temp)
      n20.data = text(state.range)
      n22list(state.hours)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-card', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineWeatherCard(tag = 'us-weather-card') {
  if (!customElements.get(tag)) customElements.define(tag, WeatherCardElement)
}
