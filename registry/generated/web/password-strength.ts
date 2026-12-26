// Generated from registry/password-strength/password-strength.spec.mjs: edit the spec, then run `pnpm generate`.
// A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.
// <us-password-strength>: set `label`, `minLength` as properties, listen for "score" (the event's detail).
import { createPasswordStrength } from '@uispace/core/password-strength'
import { attr, keyed, text } from '@uispace/web/render'

export class PasswordStrengthElement extends HTMLElement {

  #controller = createPasswordStrength({
    label: undefined,
    minLength: undefined,
    onScore: (detail) => this.dispatchEvent(new CustomEvent('score', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #minLength?: number
  get minLength(): number | undefined { return this.#minLength }
  set minLength(value: number | undefined) {
    this.#minLength = value
    this.#controller.setMinLength(value)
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
    n0.setAttribute('data-slot', "password-strength")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('label')
    n1.setAttribute('data-slot', "password-strength-label")
    const n2 = document.createTextNode('')
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "password-strength-field")
    const n4 = document.createElement('input')
    n4.setAttribute('data-slot', "password-strength-input")
    n4.setAttribute('autocomplete', "new-password")
    n3.append(n4)
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "password-strength-reveal")
    n5.addEventListener('click', () => controller.reveal())
    n3.append(n5)
    n1.append(n3)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "password-strength-meter")
    n6.setAttribute('aria-hidden', "true")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (s: any) => s.id, (s: any) => {
      const n8 = document.createElement('i')
      const update = (next: any) => {
        s = next
        attr(n8, 'data-on', s.on ? '' : undefined)
      }
      update(s)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n9 = document.createElement('p')
    n9.setAttribute('data-slot', "password-strength-word")
    n9.setAttribute('aria-live', "polite")
    const n10 = document.createTextNode('')
    n9.append(n10)
    n0.append(n9)
    const n11 = document.createElement('ul')
    n11.setAttribute('data-slot', "password-strength-rules")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (r: any) => r.id, (r: any) => {
      const n13 = document.createElement('li')
      const n14 = document.createTextNode('')
      n13.append(n14)
      const update = (next: any) => {
        r = next
        attr(n13, 'data-met', r.met ? '' : undefined)
        n13.style.setProperty('--i', text(r.i))
        n14.data = text(r.text)
      }
      update(r)
      return { node: n13, update }
    })
    n11.append(n12)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-score', state.score)
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.label)
      attr(n4, 'type', state.type)
      attr(n5, 'aria-label', state.toggle)
      attr(n5, 'aria-pressed', state.shown ? 'true' : 'false')
      n7list(state.segments)
      n10.data = text(state.word)
      n12list(state.rules)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'password-strength', controller: controller, agent: {'actions':{'reveal':'Show or hide the password.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePasswordStrength(tag = 'us-password-strength') {
  if (!customElements.get(tag)) customElements.define(tag, PasswordStrengthElement)
}
