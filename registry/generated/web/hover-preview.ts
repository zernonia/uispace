// Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A list whose rows show a preview card that trails the pointer and leans with its speed.
// <us-hover-preview>: set `items` as properties, listen for  (the event's detail).
import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HoverPreviewElement extends HTMLElement {

  #controller = createHoverPreview({
    items: [] as PreviewItem[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: PreviewItem[] = [] as PreviewItem[]
  get items(): PreviewItem[] { return this.#items }
  set items(value: PreviewItem[]) {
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
    n0.setAttribute('data-slot', "hover-preview")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ul')
    n1.setAttribute('data-slot', "hover-preview-list")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "hover-preview-item")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "hover-preview-title")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "hover-preview-meta")
        const n8 = document.createTextNode('')
        n7.append(n8)
        return { nodes: [n7], update: () => {
          n8.data = text(item.meta)
        } }
      }, undefined)
      n3.append(n6)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        attr(n3, 'data-active', state.active?.id === item.id ? '' : undefined)
        n5.data = text(item.title)
        n6show(Boolean(item.meta))
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "hover-preview-card")
    n9.setAttribute('aria-hidden', "true")
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('img')
      n11.setAttribute('data-slot', "hover-preview-image")
      n11.setAttribute('alt', "")
      n11.setAttribute('draggable', "false")
      n11.setAttribute('decoding', "async")
      return { nodes: [n11], update: () => {
        attr(n11, 'src', state.current.image)
      } }
    }, undefined)
    n9.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "hover-preview-label")
    const n13 = document.createTextNode('')
    n12.append(n13)
    n9.append(n12)
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
      attr(n9, 'data-open', state.open ? '' : undefined)
      n9.style.setProperty('--preview-color', text(state.current.color))
      n10show(Boolean(state.current.image))
      n13.data = text(state.current.title)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hover-preview', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHoverPreview(tag = 'us-hover-preview') {
  if (!customElements.get(tag)) customElements.define(tag, HoverPreviewElement)
}
