// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
// <uv-coverflow>: set `items` as properties, listen for "change" (the event's detail).
import { createCoverflow, type CoverflowItem } from '@uiverse/core/coverflow'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class CoverflowElement extends HTMLElement {

  #given?: Node[]
  #controller = createCoverflow({
    items: [] as CoverflowItem[],
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void

  #items: CoverflowItem[] = [] as CoverflowItem[]
  get items(): CoverflowItem[] { return this.#items }
  set items(value: CoverflowItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "coverflow")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-roledescription', "carousel")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "coverflow-stage")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "coverflow-item")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "coverflow-title")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        attr(n3, 'aria-label', item.title)
        n3.style.setProperty('--coverflow-color', String((item.color) ?? ''))
        n5.data = String((item.title) ?? '')
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n6 = document.createElement('p')
    n6.setAttribute('data-slot', "coverflow-caption")
    n6.setAttribute('aria-live', "polite")
    const n7 = document.createTextNode('')
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      n2list(state.items)
      n7.data = String((state.current.title) ?? '')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineCoverflow(tag = 'uv-coverflow') {
  if (!customElements.get(tag)) customElements.define(tag, CoverflowElement)
}
