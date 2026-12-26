// Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.
// <us-hero-calendar>: set `heading`, `subheading`, `placeholder`, `button`, `note`, `done`, `days`, `from`, `to`, `events`, `invites`, `invite`, `hint`, `moved` as properties, listen for "subscribe", "move" (the event's detail).
import { createHeroCalendar, type CalendarEvent, type CalendarInvite } from '@uispace/core/blocks/hero-calendar'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroCalendarElement extends HTMLElement {

  #controller = createHeroCalendar({
    heading: undefined as unknown as string,
    subheading: undefined,
    placeholder: undefined,
    button: undefined,
    note: undefined,
    done: undefined,
    days: [] as string[],
    from: undefined,
    to: undefined,
    events: [] as CalendarEvent[],
    invites: undefined,
    invite: undefined,
    hint: undefined,
    moved: undefined,
    onSubscribe: (detail) => this.dispatchEvent(new CustomEvent('subscribe', { detail })),
    onMove: (detail) => this.dispatchEvent(new CustomEvent('move', { detail })),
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

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #done?: string
  get done(): string | undefined { return this.#done }
  set done(value: string | undefined) {
    this.#done = value
    this.#controller.setDone(value)
  }

  #days: string[] = [] as string[]
  get days(): string[] { return this.#days }
  set days(value: string[]) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #from?: number
  get from(): number | undefined { return this.#from }
  set from(value: number | undefined) {
    this.#from = value
    this.#controller.setFrom(value)
  }

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
  }

  #events: CalendarEvent[] = [] as CalendarEvent[]
  get events(): CalendarEvent[] { return this.#events }
  set events(value: CalendarEvent[]) {
    this.#events = value
    this.#controller.setEvents(value)
  }

  #invites?: CalendarInvite[]
  get invites(): CalendarInvite[] | undefined { return this.#invites }
  set invites(value: CalendarInvite[] | undefined) {
    this.#invites = value
    this.#controller.setInvites(value)
  }

  #invite?: string
  get invite(): string | undefined { return this.#invite }
  set invite(value: string | undefined) {
    this.#invite = value
    this.#controller.setInvite(value)
  }

  #hint?: string
  get hint(): string | undefined { return this.#hint }
  set hint(value: string | undefined) {
    this.#hint = value
    this.#controller.setHint(value)
  }

  #moved?: string
  get moved(): string | undefined { return this.#moved }
  set moved(value: string | undefined) {
    this.#moved = value
    this.#controller.setMoved(value)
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
    n0.setAttribute('data-slot', "hero-calendar")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-calendar-copy")
    const n2 = document.createElement('h1')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "hero-calendar-side")
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.subheading)
      } }
    }, undefined)
    n4.append(n5)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('form')
      n9.setAttribute('data-slot', "hero-calendar-form")
      n9.setAttribute('novalidate', "")
      const n10 = document.createElement('input')
      n10.setAttribute('data-slot', "hero-calendar-input")
      n10.setAttribute('type', "email")
      n10.setAttribute('name', "email")
      n10.setAttribute('autocomplete', "email")
      n10.setAttribute('aria-label', "Email address")
      n9.append(n10)
      const n11 = document.createElement('button')
      n11.setAttribute('type', "submit")
      n11.setAttribute('data-slot', "button")
      n11.setAttribute('data-variant', "solid")
      n11.setAttribute('data-size', "lg")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n9.append(n11)
      return { nodes: [n9], update: () => {
        attr(n10, 'placeholder', state.placeholder)
        attr(n10, 'aria-invalid', state.error ? 'true' : undefined)
        n12.data = text(state.button)
      } }
    }, () => {
      const n13 = document.createElement('p')
      n13.setAttribute('data-slot', "hero-calendar-done")
      n13.setAttribute('role', "status")
      const n14 = document.createTextNode('')
      n13.append(n14)
      return { nodes: [n13], update: () => {
        n14.data = text(state.thanks)
      } }
    })
    n4.append(n8)
    const n15 = document.createElement('p')
    n15.setAttribute('data-slot', "hero-calendar-note")
    n15.setAttribute('aria-live', "polite")
    const n16 = document.createTextNode('')
    n15.append(n16)
    n4.append(n15)
    n1.append(n4)
    n0.append(n1)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "hero-calendar-week")
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "hero-calendar-bar")
    const n19 = document.createElement('p')
    n19.setAttribute('role', "status")
    const n20 = document.createTextNode('')
    n19.append(n20)
    n18.append(n19)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('button')
      n22.setAttribute('type', "button")
      n22.setAttribute('data-slot', "button")
      n22.setAttribute('data-variant', "outline")
      n22.setAttribute('data-size', "sm")
      n22.addEventListener('click', () => controller.receive())
      const n23 = document.createTextNode('')
      n22.append(n23)
      return { nodes: [n22], update: () => {
        n22.toggleAttribute('disabled', Boolean(state.busy))
        n23.data = text(state.invite)
      } }
    }, undefined)
    n18.append(n21)
    n17.append(n18)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "hero-calendar-days")
    n24.setAttribute('aria-hidden', "true")
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (d: any) => d.id, (d: any) => {
      const n26 = document.createElement('span')
      const n27 = document.createTextNode('')
      n26.append(n27)
      const update = (next: any) => {
        d = next
        n27.data = text(d.label)
      }
      update(d)
      return { node: n26, update }
    })
    n24.append(n25)
    n17.append(n24)
    const n28 = document.createElement('div')
    n28.setAttribute('data-slot', "hero-calendar-body")
    const n29 = document.createElement('div')
    n29.setAttribute('data-slot', "hero-calendar-hours")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (h: any) => h.id, (h: any) => {
      const n31 = document.createElement('span')
      const n32 = document.createTextNode('')
      n31.append(n32)
      const update = (next: any) => {
        h = next
        n32.data = text(h.label)
      }
      update(h)
      return { node: n31, update }
    })
    n29.append(n30)
    n28.append(n29)
    const n33 = document.createElement('ul')
    n33.setAttribute('data-slot', "hero-calendar-list")
    n33.setAttribute('aria-label', "This week")
    const n34 = document.createComment('each')
    const n34list = keyed(n34, (e: any) => e.id, (e: any) => {
      const n35 = document.createElement('li')
      n35.setAttribute('data-slot', "hero-calendar-event")
      const n36 = document.createElement('div')
      const n37 = document.createElement('b')
      const n38 = document.createTextNode('')
      n37.append(n38)
      n36.append(n37)
      const n39 = document.createElement('small')
      n39.setAttribute('aria-hidden', "true")
      const n40 = document.createTextNode('')
      n39.append(n40)
      n36.append(n39)
      const n41 = document.createElement('span')
      n41.setAttribute('data-slot', "sr-only")
      const n42 = document.createTextNode('')
      n41.append(n42)
      n36.append(n41)
      const n43 = document.createComment('if')
      const n43show = toggle(n43, () => {
        const n44 = document.createElement('small')
        n44.setAttribute('data-slot', "hero-calendar-who")
        const n45 = document.createTextNode('')
        n44.append(n45)
        return { nodes: [n44], update: () => {
          n45.data = text(e.who)
        } }
      }, undefined)
      n36.append(n43)
      n35.append(n36)
      const update = (next: any) => {
        e = next
        attr(n35, 'data-id', e.id)
        attr(n35, 'data-kind', e.kind)
        attr(n35, 'data-guard', e.guard ? '' : undefined)
        attr(n35, 'data-dragging', e.dragging ? '' : undefined)
        attr(n35, 'data-guest', e.guest ? '' : undefined)
        attr(n35, 'data-short', e.short ? '' : undefined)
        n35.style.setProperty('--d', text(e.d))
        n35.style.setProperty('--s', text(e.s))
        n35.style.setProperty('--l', text(e.l))
        n38.data = text(e.title)
        n40.data = text(e.when)
        n42.data = text(e.spoken)
        n43show(Boolean(e.who))
      }
      update(e)
      return { node: n35, update }
    })
    n33.append(n34)
    n28.append(n33)
    n17.append(n28)
    n0.append(n17)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5show(Boolean(state.subheading))
      n8show(Boolean(!state.joined))
      attr(n15, 'data-error', state.error ? '' : undefined)
      n16.data = text(state.error || state.note)
      n20.data = text(state.news || state.hint)
      n21show(Boolean(state.invite))
      n24.style.setProperty('--cols', text(state.cols))
      n25list(state.days)
      n28.style.setProperty('--cols', text(state.cols))
      n28.style.setProperty('--rows', text(state.rows))
      n30list(state.hours)
      n34list(state.events)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-calendar', controller: controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroCalendar(tag = 'us-hero-calendar') {
  if (!customElements.get(tag)) customElements.define(tag, HeroCalendarElement)
}
