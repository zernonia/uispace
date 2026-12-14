// Generated from registry/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
// <us-sand-dunes>: set `colors`, `speed` as properties, listen for  (the event's detail); children fill the content.
import { createSandDunes } from '@uispace/scenes/sand-dunes'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class SandDunesElement extends HTMLElement {

  #given?: Node[]
  #controller = createSandDunes({
    colors: undefined,
    speed: undefined,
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "sand-dunes")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "sand-dunes-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "sand-dunes-content")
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'sand-dunes', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineSandDunes(tag = 'us-sand-dunes') {
  if (!customElements.get(tag)) customElements.define(tag, SandDunesElement)
}
