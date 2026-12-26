// Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
// The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
// <us-sources>: set `items`, `open` as properties, listen for  (the event's detail).
import { createSources, type Source } from '@uispace/core/sources'
import { attr, keyed, text } from '@uispace/web/render'

export class SourcesElement extends HTMLElement {

  #controller = createSources({
    items: [] as Source[],
    open: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Source[] = [] as Source[]
  get items(): Source[] { return this.#items }
  set items(value: Source[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #open?: boolean
  get open(): boolean | undefined { return this.#open }
  set open(value: boolean | undefined) {
    this.#open = value
    this.#controller.setOpen(value)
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
    n0.setAttribute('data-slot', "sources")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "sources-trigger")
    n1.addEventListener('click', () => controller.toggle())
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "sources-stack")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (row: any) => row.id, (row: any) => {
      const n4 = document.createElement('i')
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        row = next
        n4.style.setProperty('--hue', text(row.hue))
        n5.data = text(row.initial)
      }
      update(row)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n6 = document.createElement('span')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n1.append(n6)
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "sources-caret")
    n8.setAttribute('aria-hidden', "true")
    n1.append(n8)
    n0.append(n1)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "sources-panel")
    const n10 = document.createElement('ol')
    n10.setAttribute('data-slot', "sources-list")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (row: any) => row.id, (row: any) => {
      const n12 = document.createElement('li')
      const n13 = document.createElement('a')
      n13.setAttribute('data-slot', "sources-link")
      n13.setAttribute('target', "_blank")
      n13.setAttribute('rel', "noopener")
      const n14 = document.createElement('i')
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('span')
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      n13.append(n16)
      n12.append(n13)
      const update = (next: any) => {
        row = next
        n12.style.setProperty('--i', text(row.index))
        attr(n13, 'href', row.url)
        n14.style.setProperty('--hue', text(row.hue))
        n15.data = text(row.initial)
        n18.data = text(row.title)
        n20.data = text(row.host)
      }
      update(row)
      return { node: n12, update }
    })
    n10.append(n11)
    n9.append(n10)
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-expanded', state.open ? 'true' : 'false')
      n3list(state.rows.slice(0, 4))
      n7.data = text(state.label)
      n11list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sources', controller: controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSources(tag = 'us-sources') {
  if (!customElements.get(tag)) customElements.define(tag, SourcesElement)
}
