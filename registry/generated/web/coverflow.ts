// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
// <us-coverflow>: set `items` as properties, listen for "change" (the event's detail).
import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CoverflowElement extends HTMLElement {

  #controller = createCoverflow({
    items: [] as CoverflowItem[],
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: CoverflowItem[] = [] as CoverflowItem[]
  get items(): CoverflowItem[] { return this.#items }
  set items(value: CoverflowItem[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "coverflow")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-roledescription', "carousel")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "coverflow-stage")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "coverflow-item")
      n3.setAttribute('role', "group")
      n3.setAttribute('aria-roledescription', "slide")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('img')
        n5.setAttribute('data-slot', "coverflow-image")
        n5.setAttribute('alt', "")
        n5.setAttribute('draggable', "false")
        n5.setAttribute('decoding', "async")
        return { nodes: [n5], update: () => {
          attr(n5, 'src', item.image)
        } }
      }, undefined)
      n3.append(n4)
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "coverflow-title")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n3.append(n6)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        attr(n3, 'aria-label', item.title)
        n3.style.setProperty('--coverflow-color', text(item.color))
        n4show(Boolean(item.image))
        n7.data = text(item.title)
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "coverflow-caption")
    n8.setAttribute('aria-live', "polite")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
      n9.data = text(state.current.title)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'coverflow', controller: controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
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

export function defineCoverflow(tag = 'us-coverflow') {
  if (!customElements.get(tag)) customElements.define(tag, CoverflowElement)
}
