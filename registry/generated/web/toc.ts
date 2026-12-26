// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
// <us-toc>: set `items` as properties, listen for "navigate" (the event's detail); children fill the content.
import { createToc, type TocEntry } from '@uispace/core/toc'
import { attr, keyed, slotted, text } from '@uispace/web/render'

export class TocElement extends HTMLElement {

  #given?: Node[]
  #controller = createToc({
    items: [] as TocEntry[],
    onNavigate: (detail) => this.dispatchEvent(new CustomEvent('navigate', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: TocEntry[] = [] as TocEntry[]
  get items(): TocEntry[] { return this.#items }
  set items(value: TocEntry[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "toc")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "toc-content")
    n1.setAttribute('tabindex', "0")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('nav')
    n3.setAttribute('aria-label', "On this page")
    n3.setAttribute('data-slot', "toc-nav")
    const n4 = document.createElement('p')
    n4.setAttribute('data-slot', "toc-heading")
    const n5 = document.createTextNode("On this page")
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "toc-rail")
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "toc-marker")
    n7.setAttribute('aria-hidden', "true")
    n6.append(n7)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (row: any) => row.id, (row: any) => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('data-slot', "toc-link")
      n9.addEventListener('click', () => controller.go(row.id))
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        row = next
        attr(n9, 'data-id', row.id)
        attr(n9, 'aria-current', row.active ? 'location' : undefined)
        n9.style.setProperty('--depth', text(row.depth))
        n10.data = text(row.label)
      }
      update(row)
      return { node: n9, update }
    })
    n6.append(n8)
    n3.append(n6)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n8list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'toc', controller: controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineToc(tag = 'us-toc') {
  if (!customElements.get(tag)) customElements.define(tag, TocElement)
}
