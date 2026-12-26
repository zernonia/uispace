// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
// <us-loader>: set `variant`, `label`, `text`, `size` as properties, listen for  (the event's detail).
import { createLoader, type LoaderVariant } from '@uispace/core/loader'
import { attr, keyed, text } from '@uispace/web/render'

export class LoaderElement extends HTMLElement {

  #controller = createLoader({
    variant: undefined,
    label: undefined,
    text: undefined,
    size: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #variant?: LoaderVariant
  get variant(): LoaderVariant | undefined { return this.#variant }
  set variant(value: LoaderVariant | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #text?: string
  get text(): string | undefined { return this.#text }
  set text(value: string | undefined) {
    this.#text = value
    this.#controller.setText(value)
  }

  #size?: 'sm' | 'md' | 'lg'
  get size(): 'sm' | 'md' | 'lg' | undefined { return this.#size }
  set size(value: 'sm' | 'md' | 'lg' | undefined) {
    this.#size = value
    this.#controller.setSize(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('role', "status")
    n0.setAttribute('data-slot', "loader")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "loader-art")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (p: any) => p.i, (p: any) => {
      const n3 = document.createElement('i')
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        p = next
        n3.style.setProperty('--i', text(p.i))
        n4.data = text(p.t)
      }
      update(p)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "loader-label")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-size', state.size)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-loader', state.variant)
      n1.style.setProperty('--n', text(state.count))
      n2list(state.parts)
      n6.data = text(state.label)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'loader', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLoader(tag = 'us-loader') {
  if (!customElements.get(tag)) customElements.define(tag, LoaderElement)
}
