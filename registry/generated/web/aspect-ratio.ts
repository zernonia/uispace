// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
// <us-aspect-ratio>: set `ratio` as properties, listen for  (the event's detail); children fill the content.
import { createAspectRatio } from '@uispace/core/aspect-ratio'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class AspectRatioElement extends HTMLElement {

  #given?: Node[]
  #controller = createAspectRatio({
    ratio: undefined,
  })
  #unsubscribe?: () => void

  #ratio?: number
  get ratio(): number | undefined { return this.#ratio }
  set ratio(value: number | undefined) {
    this.#ratio = value
    this.#controller.setRatio(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "aspect-ratio")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n0.style.setProperty('--aspect-ratio', text(state.ratio ?? 16 / 9))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'aspect-ratio', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineAspectRatio(tag = 'us-aspect-ratio') {
  if (!customElements.get(tag)) customElements.define(tag, AspectRatioElement)
}
