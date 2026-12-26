// Generated from registry/expanding-search/expanding-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search button that springs open into a field; Escape or leaving it empty closes it, Enter searches.
// <us-expanding-search>: set  as properties, listen for "query" (the event's detail).
import { createExpandingSearch } from '@uispace/core/expanding-search'
import { attr } from '@uispace/web/render'

export class ExpandingSearchElement extends HTMLElement {

  #controller = createExpandingSearch({

    onSearch: (detail) => this.dispatchEvent(new CustomEvent('query', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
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
    n0.setAttribute('data-slot', "expanding-search")
    n0.setAttribute('role', "search")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "expanding-search-button")
    n1.addEventListener('click', () => controller.toggle())
    n0.append(n1)
    const n2 = document.createElement('input')
    n2.setAttribute('type', "search")
    n2.setAttribute('data-slot', "expanding-search-input")
    n2.setAttribute('placeholder', "Search…")
    n2.setAttribute('aria-label', "Search")
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.open ? 'Close search' : 'Search')
      attr(n1, 'aria-expanded', state.open ? 'true' : 'false')
      attr(n2, 'tabindex', state.open ? 0 : -1)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-search', controller: controller, agent: {'actions':{'open':'Open the search field.','close':'Close the search field.','toggle':'Open the search field, or close it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineExpandingSearch(tag = 'us-expanding-search') {
  if (!customElements.get(tag)) customElements.define(tag, ExpandingSearchElement)
}
