// Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A week strip: step a week at a time with the days sliding across, pick a day; today is marked.
// <us-mini-calendar>: set `value`, `locale` as properties, listen for "valuechange" (the event's detail).
import { createMiniCalendar } from '@uispace/core/mini-calendar'
import { attr, keyed, text } from '@uispace/web/render'

export class MiniCalendarElement extends HTMLElement {

  #controller = createMiniCalendar({
    value: undefined,
    locale: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #locale?: string
  get locale(): string | undefined { return this.#locale }
  set locale(value: string | undefined) {
    this.#locale = value
    this.#controller.setLocale(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "mini-calendar")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "mini-calendar-head")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "mini-calendar-month")
    n2.setAttribute('aria-live', "polite")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "mini-calendar-nav")
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "mini-calendar-prev")
    n5.setAttribute('aria-label', "Previous week")
    n5.addEventListener('click', () => controller.previous())
    const n6 = document.createTextNode("‹")
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "mini-calendar-today")
    n7.addEventListener('click', () => controller.today())
    const n8 = document.createTextNode("Today")
    n7.append(n8)
    n4.append(n7)
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "mini-calendar-next")
    n9.setAttribute('aria-label', "Next week")
    n9.addEventListener('click', () => controller.next())
    const n10 = document.createTextNode("›")
    n9.append(n10)
    n4.append(n9)
    n1.append(n4)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "mini-calendar-days")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (day: any) => day.iso, (day: any) => {
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "mini-calendar-day")
      n13.addEventListener('click', () => controller.select(day.iso))
      const n14 = document.createElement('span')
      n14.setAttribute('data-slot', "mini-calendar-weekday")
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "mini-calendar-date")
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sr-only")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n13.append(n18)
      const update = (next: any) => {
        day = next
        attr(n13, 'data-iso', day.iso)
        attr(n13, 'aria-pressed', day.selected ? 'true' : 'false')
        attr(n13, 'data-today', day.today ? '' : undefined)
        n15.data = text(day.weekday)
        n17.data = text(day.day)
        n19.data = text(day.label)
      }
      update(day)
      return { node: n13, update }
    })
    n11.append(n12)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.month)
      n12list(state.days)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'mini-calendar', controller: controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMiniCalendar(tag = 'us-mini-calendar') {
  if (!customElements.get(tag)) customElements.define(tag, MiniCalendarElement)
}
