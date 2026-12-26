// Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
// Weather for a few cities: pick one for its weather card and a chart of the hours ahead.
// <us-weather-board>: set `heading`, `subheading`, `cities`, `unit`, `city` as properties, listen for "citychange" (the event's detail).
import { createWeatherBoard, type CityWeather } from '@uispace/core/blocks/weather-board'
import { attr, text, toggle } from '@uispace/web/render'
import { definePillTabs } from './pill-tabs'
import { defineWeatherCard } from './weather-card'
import { defineLineChart } from './line-chart'

export class WeatherBoardElement extends HTMLElement {

  #controller = createWeatherBoard({
    heading: undefined,
    subheading: undefined,
    cities: [] as CityWeather[],
    unit: undefined,
    city: undefined,
    onCityChange: (detail) => this.dispatchEvent(new CustomEvent('citychange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #cities: CityWeather[] = [] as CityWeather[]
  get cities(): CityWeather[] { return this.#cities }
  set cities(value: CityWeather[]) {
    this.#cities = value
    this.#controller.setCities(value)
  }

  #unit?: 'c' | 'f'
  get unit(): 'c' | 'f' | undefined { return this.#unit }
  set unit(value: 'c' | 'f' | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  #city?: string
  get city(): string | undefined { return this.#city }
  set city(value: string | undefined) {
    this.#city = value
    this.#controller.setCity(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePillTabs()
    defineWeatherCard()
    defineLineChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "weather-board")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('us-pill-tabs') as any
    n7.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.city($event.item.id) })
    n0.append(n7)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "weather-board-grid")
    const n9 = document.createElement('us-weather-card') as any
    n8.append(n9)
    const n10 = document.createElement('article')
    n10.setAttribute('data-slot', "block-panel")
    n10.setAttribute('data-panel', "hours")
    const n11 = document.createElement('header')
    n11.setAttribute('data-slot', "block-panel-head")
    const n12 = document.createElement('h3')
    const n13 = document.createTextNode("Next hours")
    n12.append(n13)
    n11.append(n12)
    n10.append(n11)
    const n14 = document.createElement('us-line-chart') as any
    n10.append(n14)
    const n15 = document.createElement('p')
    n15.setAttribute('data-slot', "block-note")
    const n16 = document.createTextNode('')
    n15.append(n16)
    n10.append(n15)
    n8.append(n10)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n7.items !== (state.tabs)) n7.items = state.tabs
      if (n7.value !== (state.cityId)) n7.value = state.cityId
      if (n9.city !== (state.city)) n9.city = state.city
      if (n9.temp !== (state.temp)) n9.temp = state.temp
      if (n9.sky !== (state.sky)) n9.sky = state.sky
      if (n9.high !== (state.high)) n9.high = state.high
      if (n9.low !== (state.low)) n9.low = state.low
      if (n9.hours !== (state.hours)) n9.hours = state.hours
      if (n9.unit !== (state.unit)) n9.unit = state.unit
      if (n14.data !== (state.temps)) n14.data = state.temps
      n16.data = text(state.summary)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-board', controller: controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineWeatherBoard(tag = 'us-weather-board') {
  if (!customElements.get(tag)) customElements.define(tag, WeatherBoardElement)
}
