// Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
// Split-flap digits for the time (or a countdown); each digit flips down when it changes.
// <us-flip-clock>: set `to` as properties, listen for  (the event's detail).
import { createFlipClock } from '@uispace/core/flip-clock'
import { attr, keyed, text } from '@uispace/web/render'

export class FlipClockElement extends HTMLElement {

  #controller = createFlipClock({
    to: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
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
    n0.setAttribute('data-slot', "flip-clock")
    n0.setAttribute('role', "timer")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (group: any) => group.key, (group: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "flip-clock-group")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createComment('each')
      const n3list = keyed(n3, (d: any) => d.key, (d: any) => {
        const n4 = document.createElement('span')
        n4.setAttribute('data-slot', "flip-clock-digit")
        const n5 = document.createElement('span')
        n5.setAttribute('data-slot', "flip-clock-top")
        const n6 = document.createTextNode('')
        n5.append(n6)
        n4.append(n5)
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "flip-clock-bottom")
        const n8 = document.createTextNode('')
        n7.append(n8)
        n4.append(n7)
        const n9 = document.createElement('span')
        n9.setAttribute('data-slot', "flip-clock-flap-top")
        const n10 = document.createTextNode('')
        n9.append(n10)
        n4.append(n9)
        const n11 = document.createElement('span')
        n11.setAttribute('data-slot', "flip-clock-flap-bottom")
        const n12 = document.createTextNode('')
        n11.append(n12)
        n4.append(n11)
        const update = (next: any) => {
          d = next
          n6.data = text(d.digit)
          n8.data = text(d.previous)
          n10.data = text(d.previous)
          n12.data = text(d.digit)
        }
        update(d)
        return { node: n4, update }
      })
      n2.append(n3)
      const update = (next: any) => {
        group = next
        n3list(group.digits)
      }
      update(group)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.groups)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-clock', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFlipClock(tag = 'us-flip-clock') {
  if (!customElements.get(tag)) customElements.define(tag, FlipClockElement)
}
