// Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
// <us-compare-slider>: set `position` as properties, listen for "change" (the event's detail); children fill slot="before", slot="after".
import { createCompareSlider } from '@uispace/core/compare-slider'
import { attr, slotted } from '@uispace/web/render'

export class CompareSliderElement extends HTMLElement {

  #given?: Node[]
  #controller = createCompareSlider({
    position: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #position?: number
  get position(): number | undefined { return this.#position }
  set position(value: number | undefined) {
    this.#position = value
    this.#controller.setPosition(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "compare-slider")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "slider")
    n0.setAttribute('aria-label', "Before and after")
    n0.setAttribute('aria-valuemin', "0")
    n0.setAttribute('aria-valuemax', "100")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "compare-slider-after")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'after')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "compare-slider-before")
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'before')
    const n4render = n4given.length ? () => n4given : undefined
    if (!n4render) (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "compare-slider-handle")
    n5.setAttribute('aria-hidden', "true")
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-valuenow', state.rounded)
      attr(n0, 'aria-valuetext', state.label)
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'compare-slider', controller: controller })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCompareSlider(tag = 'us-compare-slider') {
  if (!customElements.get(tag)) customElements.define(tag, CompareSliderElement)
}
