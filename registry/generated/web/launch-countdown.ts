// Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.
// <us-launch-countdown>: set `heading`, `subheading`, `to`, `days`, `people`, `count`, `button` as properties, listen for "join" (the event's detail).
import { createLaunchCountdown, type Avatar } from '@uispace/core/blocks/launch-countdown'
import { attr, text, toggle } from '@uispace/web/render'
import { defineFlipClock } from './flip-clock'
import { defineAvatarStack } from './avatar-stack'

export class LaunchCountdownElement extends HTMLElement {

  #controller = createLaunchCountdown({
    heading: undefined,
    subheading: undefined,
    to: undefined,
    days: undefined,
    people: undefined,
    count: undefined,
    button: undefined,
    onJoin: (detail) => this.dispatchEvent(new CustomEvent('join', { detail })),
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

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
  }

  #days?: number
  get days(): number | undefined { return this.#days }
  set days(value: number | undefined) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #people?: Avatar[]
  get people(): Avatar[] | undefined { return this.#people }
  set people(value: Avatar[] | undefined) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  #count?: number
  get count(): number | undefined { return this.#count }
  set count(value: number | undefined) {
    this.#count = value
    this.#controller.setCount(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineFlipClock()
    defineAvatarStack()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "launch-countdown")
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
    const n7 = document.createElement('us-flip-clock') as any
    n0.append(n7)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('p')
      n9.setAttribute('data-slot', "launch-countdown-thanks")
      n9.setAttribute('role', "status")
      const n10 = document.createTextNode('')
      n9.append(n10)
      return { nodes: [n9], update: () => {
        n10.data = text(state.thanks)
      } }
    }, () => {
      const n11 = document.createElement('form')
      n11.setAttribute('data-slot', "launch-countdown-form")
      n11.setAttribute('novalidate', "")
      const n12 = document.createElement('input')
      n12.setAttribute('data-slot', "input")
      n12.setAttribute('type', "email")
      n12.setAttribute('name', "email")
      n12.setAttribute('placeholder', "you@company.com")
      n12.setAttribute('aria-label', "Email")
      n12.setAttribute('autocomplete', "email")
      n11.append(n12)
      const n13 = document.createElement('button')
      n13.setAttribute('type', "submit")
      n13.setAttribute('data-slot', "button")
      n13.setAttribute('data-variant', "solid")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n11.append(n13)
      return { nodes: [n11], update: () => {
        n14.data = text(state.button)
      } }
    })
    n0.append(n8)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('p')
      n16.setAttribute('data-slot', "launch-countdown-error")
      n16.setAttribute('role', "alert")
      const n17 = document.createTextNode('')
      n16.append(n17)
      return { nodes: [n16], update: () => {
        n17.data = text(state.error)
      } }
    }, undefined)
    n0.append(n15)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "launch-countdown-people")
    const n19 = document.createElement('us-avatar-stack') as any
    n18.append(n19)
    const n20 = document.createElement('small')
    const n21 = document.createTextNode('')
    n20.append(n21)
    n18.append(n20)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n7.to !== (state.to)) n7.to = state.to
      n8show(Boolean(state.joined))
      n15show(Boolean(state.error))
      if (n19.items !== (state.people)) n19.items = state.people
      if (n19.max !== (5)) n19.max = 5
      n21.data = text(state.countText)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'launch-countdown', controller: controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLaunchCountdown(tag = 'us-launch-countdown') {
  if (!customElements.get(tag)) customElements.define(tag, LaunchCountdownElement)
}
