// Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
// Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
// <us-neon-sign>: set `colors`, `speed`, `text` as properties, listen for  (the event's detail); children fill the content.
import { createNeonSign } from '@uispace/pro/neon-sign'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class NeonSignElement extends HTMLElement {

  #given?: Node[]
  #controller = createNeonSign({
    colors: undefined,
    speed: undefined,
    text: undefined,
  })
  #unsubscribe?: () => void

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  #text?: string
  get text(): string | undefined { return this.#text }
  set text(value: string | undefined) {
    this.#text = value
    this.#controller.setText(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "neon-sign")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "neon-sign-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "neon-sign-content")
    const n3 = document.createElement('span')
    n3.style.display = 'contents'
    const n3given = slotted(given, 'default')
    const n3render = n3given.length ? () => n3given : undefined
    const n3fallback = n3render ? undefined : (() => {

      n3.append()
      return () => {
      }
    })()
    if (n3render) n3.append(...[n3render()].flat())
    n2.append(n3)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-sign', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineNeonSign(tag = 'us-neon-sign') {
  if (!customElements.get(tag)) customElements.define(tag, NeonSignElement)
}
