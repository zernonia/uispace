// Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
// <us-lightbox>: set `items` as properties, listen for "openchange" (the event's detail).
import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class LightboxElement extends HTMLElement {

  #controller = createLightbox({
    items: [] as LightboxItem[],
    onOpenChange: (detail) => this.dispatchEvent(new CustomEvent('openchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: LightboxItem[] = [] as LightboxItem[]
  get items(): LightboxItem[] { return this.#items }
  set items(value: LightboxItem[]) {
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
    n0.setAttribute('data-slot', "lightbox")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "lightbox-grid")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "lightbox-cell")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('button')
        n5.setAttribute('type', "button")
        n5.setAttribute('data-slot', "lightbox-tile")
        n5.addEventListener('click', () => controller.open(item.id))
        const n6 = document.createComment('if')
        const n6show = toggle(n6, () => {
          const n7 = document.createElement('img')
          n7.setAttribute('alt', "")
          n7.setAttribute('draggable', "false")
          return { nodes: [n7], update: () => {
            attr(n7, 'src', item.src)
          } }
        }, undefined)
        n5.append(n6)
        return { nodes: [n5], update: () => {
          attr(n5, 'aria-label', item.title)
          n5.style.setProperty('--lightbox-color', text(item.color))
          n6show(Boolean(item.src))
        } }
      }, undefined)
      n3.append(n4)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-id', item.id)
        n4show(Boolean(!state.isOpen || state.current.id !== item.id))
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "lightbox-overlay")
      n9.setAttribute('role', "dialog")
      n9.setAttribute('aria-modal', "true")
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "lightbox-backdrop")
      n10.setAttribute('aria-hidden', "true")
      n10.addEventListener('click', () => controller.close())
      n9.append(n10)
      const n11 = document.createElement('figure')
      n11.setAttribute('data-slot', "lightbox-photo")
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('img')
        n13.setAttribute('draggable', "false")
        return { nodes: [n13], update: () => {
          attr(n13, 'src', state.current.src)
          attr(n13, 'alt', state.current.title)
        } }
      }, undefined)
      n11.append(n12)
      const n14 = document.createElement('figcaption')
      n14.setAttribute('data-slot', "lightbox-caption")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      n9.append(n11)
      const n16 = document.createElement('button')
      n16.setAttribute('type', "button")
      n16.setAttribute('data-slot', "lightbox-close")
      n16.setAttribute('aria-label', "Close")
      n16.addEventListener('click', () => controller.close())
      const n17 = document.createTextNode("×")
      n16.append(n17)
      n9.append(n16)
      return { nodes: [n9], update: () => {
        attr(n9, 'aria-label', state.current.title)
        n11.style.setProperty('--lightbox-color', text(state.current.color))
        n12show(Boolean(state.current.src))
        n15.data = text(state.current.title)
      } }
    }, undefined)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
      n8show(Boolean(state.isOpen))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'lightbox', controller: controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
    controller.mount(root, () => {})
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLightbox(tag = 'us-lightbox') {
  if (!customElements.get(tag)) customElements.define(tag, LightboxElement)
}
