// Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.
// <us-hero-booking>: set `heading`, `subheading`, `image`, `alt`, `ink`, `note`, `choices`, `choicesLabel`, `days`, `daysLabel`, `cta`, `currency`, `done` as properties, listen for "book" (the event's detail).
import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class HeroBookingElement extends HTMLElement {

  #controller = createHeroBooking({
    heading: undefined as unknown as string,
    subheading: undefined,
    image: undefined as unknown as string,
    alt: undefined,
    ink: undefined,
    note: undefined,
    choices: [] as BookingChoice[],
    choicesLabel: undefined,
    days: [] as BookingDay[],
    daysLabel: undefined,
    cta: undefined,
    currency: undefined,
    done: undefined,
    onBook: (detail) => this.dispatchEvent(new CustomEvent('book', { detail })),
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

  #image: string = undefined as unknown as string
  get image(): string { return this.#image }
  set image(value: string) {
    this.#image = value
    this.#controller.setImage(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #ink?: 'light' | 'dark'
  get ink(): 'light' | 'dark' | undefined { return this.#ink }
  set ink(value: 'light' | 'dark' | undefined) {
    this.#ink = value
    this.#controller.setInk(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #choices: BookingChoice[] = [] as BookingChoice[]
  get choices(): BookingChoice[] { return this.#choices }
  set choices(value: BookingChoice[]) {
    this.#choices = value
    this.#controller.setChoices(value)
  }

  #choicesLabel?: string
  get choicesLabel(): string | undefined { return this.#choicesLabel }
  set choicesLabel(value: string | undefined) {
    this.#choicesLabel = value
    this.#controller.setChoicesLabel(value)
  }

  #days: BookingDay[] = [] as BookingDay[]
  get days(): BookingDay[] { return this.#days }
  set days(value: BookingDay[]) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #daysLabel?: string
  get daysLabel(): string | undefined { return this.#daysLabel }
  set daysLabel(value: string | undefined) {
    this.#daysLabel = value
    this.#controller.setDaysLabel(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #done?: string
  get done(): string | undefined { return this.#done }
  set done(value: string | undefined) {
    this.#done = value
    this.#controller.setDone(value)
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
    n0.setAttribute('data-slot', "hero-booking")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('img')
    n1.setAttribute('data-slot', "hero-booking-image")
    n1.setAttribute('draggable', "false")
    n1.setAttribute('decoding', "async")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-booking-layout")
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "hero-booking-copy")
    const n4 = document.createElement('h1')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('p')
      const n8 = document.createTextNode('')
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8.data = text(state.subheading)
      } }
    }, undefined)
    n3.append(n6)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('p')
      n10.setAttribute('data-slot', "hero-booking-note")
      const n11 = document.createTextNode('')
      n10.append(n11)
      return { nodes: [n10], update: () => {
        n11.data = text(state.note)
      } }
    }, undefined)
    n3.append(n9)
    n2.append(n3)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "hero-booking-bar")
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "hero-booking-field")
    const n14 = document.createElement('b')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('ui-radio-group')
    n16.setAttribute('data-variant', "tiles")
    n16.setAttribute('data-part', "hero-booking-choices")
    n16.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (c: any) => c.id, (c: any) => {
      const n18 = document.createElement('ui-radio')
      const n19 = document.createElement('span')
      const n20 = document.createElement('strong')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      const n22 = document.createComment('if')
      const n22show = toggle(n22, () => {
        const n23 = document.createElement('small')
        const n24 = document.createTextNode('')
        n23.append(n24)
        return { nodes: [n23], update: () => {
          n24.data = text(c.text)
        } }
      }, undefined)
      n19.append(n22)
      n18.append(n19)
      const update = (next: any) => {
        c = next
        n21.data = text(c.label)
        n22show(Boolean(c.text))
        if ('value' in n18) { const n18$value = c.id; queueMicrotask(() => { if ((n18 as any).value !== n18$value) (n18 as any).value = n18$value }) } else attr(n18, 'value', c.id)
      }
      update(c)
      return { node: n18, update }
    })
    n16.append(n17)
    n13.append(n16)
    n12.append(n13)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "hero-booking-field")
    const n26 = document.createElement('b')
    const n27 = document.createTextNode('')
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createElement('ui-radio-group')
    n28.setAttribute('data-variant', "tiles")
    n28.setAttribute('data-part', "hero-booking-days")
    n28.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.pick($value) })
    const n29 = document.createComment('each')
    const n29list = keyed(n29, (d: any) => d.id, (d: any) => {
      const n30 = document.createElement('ui-radio')
      const n31 = document.createElement('span')
      const n32 = document.createElement('strong')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createComment('if')
      const n34show = toggle(n34, () => {
        const n35 = document.createElement('small')
        const n36 = document.createTextNode('')
        n35.append(n36)
        return { nodes: [n35], update: () => {
          n36.data = text(d.detail)
        } }
      }, undefined)
      n31.append(n34)
      const n37 = document.createComment('if')
      const n37show = toggle(n37, () => {
        const n38 = document.createElement('small')
        const n39 = document.createTextNode('')
        n38.append(n39)
        return { nodes: [n38], update: () => {
          attr(n38, 'data-low', d.low ? '' : undefined)
          n39.data = text(d.left)
        } }
      }, undefined)
      n31.append(n37)
      n30.append(n31)
      const update = (next: any) => {
        d = next
        n33.data = text(d.label)
        n34show(Boolean(d.detail))
        n37show(Boolean(d.left))
        if ('value' in n30) { const n30$value = d.id; queueMicrotask(() => { if ((n30 as any).value !== n30$value) (n30 as any).value = n30$value }) } else attr(n30, 'value', d.id)
        if ('disabled' in n30) { const n30$disabled = d.full; queueMicrotask(() => { if ((n30 as any).disabled !== n30$disabled) (n30 as any).disabled = n30$disabled }) } else attr(n30, 'disabled', d.full)
      }
      update(d)
      return { node: n30, update }
    })
    n28.append(n29)
    n25.append(n28)
    n12.append(n25)
    const n40 = document.createElement('div')
    n40.setAttribute('data-slot', "hero-booking-go")
    const n41 = document.createElement('button')
    n41.setAttribute('type', "button")
    n41.setAttribute('data-slot', "button")
    n41.setAttribute('data-variant', "solid")
    n41.setAttribute('data-size', "lg")
    n41.setAttribute('data-agent-confirm', "Book this?")
    n41.addEventListener('click', () => controller.book())
    const n42 = document.createElement('span')
    const n43 = document.createTextNode('')
    n42.append(n43)
    n41.append(n42)
    const n44 = document.createComment('if')
    const n44show = toggle(n44, () => {
      const n45 = document.createElement('span')
      n45.setAttribute('data-slot', "hero-booking-price")
      const n46 = document.createTextNode('')
      n45.append(n46)
      return { nodes: [n45], update: () => {
        n46.data = text(state.price)
      } }
    }, undefined)
    n41.append(n44)
    n40.append(n41)
    const n47 = document.createElement('p')
    n47.setAttribute('role', "status")
    const n48 = document.createTextNode('')
    n47.append(n48)
    n40.append(n47)
    n12.append(n40)
    n2.append(n12)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-ink', state.ink)
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'src', state.image)
      attr(n1, 'alt', state.alt)
      n5.data = text(state.heading)
      n6show(Boolean(state.subheading))
      n9show(Boolean(state.note))
      n15.data = text(state.choicesLabel)
      attr(n16, 'aria-label', state.choicesLabel)
      n17list(state.choices)
      if ('value' in n16) { const n16$value = state.choice; queueMicrotask(() => { if ((n16 as any).value !== n16$value) (n16 as any).value = n16$value }) } else attr(n16, 'value', state.choice)
      n27.data = text(state.daysLabel)
      attr(n28, 'aria-label', state.daysLabel)
      n29list(state.days)
      if ('value' in n28) { const n28$value = state.day; queueMicrotask(() => { if ((n28 as any).value !== n28$value) (n28 as any).value = n28$value }) } else attr(n28, 'value', state.day)
      n41.toggleAttribute('disabled', Boolean(state.none))
      n43.data = text(state.action)
      n44show(Boolean(state.price))
      n48.data = text(state.thanks)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-booking', controller: controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroBooking(tag = 'us-hero-booking') {
  if (!customElements.get(tag)) customElements.define(tag, HeroBookingElement)
}
