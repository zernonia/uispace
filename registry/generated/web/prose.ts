// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
// <us-prose>: set  as properties, listen for  (the event's detail); children fill the content.
import { createProse } from '@uispace/core/prose'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ProseElement extends HTMLElement {

  #given?: Node[]
  #controller = createProse({
  })
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "prose")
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
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'prose', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineProse(tag = 'us-prose') {
  if (!customElements.get(tag)) customElements.define(tag, ProseElement)
}
