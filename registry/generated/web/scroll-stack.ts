// Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.
// <us-scroll-stack>: set `items`, `depth`, `label` as properties, listen for  (the event's detail).
import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ScrollStackElement extends HTMLElement {

  #controller = createScrollStack({
    items: [] as ScrollStackItem[],
    depth: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: ScrollStackItem[] = [] as ScrollStackItem[]
  get items(): ScrollStackItem[] { return this.#items }
  set items(value: ScrollStackItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #depth?: number
  get depth(): number | undefined { return this.#depth }
  set depth(value: number | undefined) {
    this.#depth = value
    this.#controller.setDepth(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "scroll-stack")
    n0.setAttribute('role', "list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (x: any) => x.id, (x: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "scroll-stack-item")
      n2.setAttribute('role', "listitem")
      const n3 = document.createElement('article')
      n3.setAttribute('data-slot', "scroll-stack-card")
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "scroll-stack-words")
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('small')
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(x.eyebrow)
        } }
      }, undefined)
      n4.append(n5)
      const n8 = document.createElement('h3')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n4.append(n8)
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('p')
        const n12 = document.createTextNode('')
        n11.append(n12)
        return { nodes: [n11], update: () => {
          n12.data = text(x.text)
        } }
      }, undefined)
      n4.append(n10)
      n3.append(n4)
      const n13 = document.createComment('if')
      const n13show = toggle(n13, () => {
        const n14 = document.createElement('img')
        n14.setAttribute('alt', "")
        n14.setAttribute('draggable', "false")
        n14.setAttribute('decoding', "async")
        return { nodes: [n14], update: () => {
          attr(n14, 'src', x.image)
        } }
      }, undefined)
      n3.append(n13)
      n2.append(n3)
      const update = (next: any) => {
        x = next
        n2.style.setProperty('--i', text(x.i))
        n3.style.setProperty('--tint', text(x.color))
        n5show(Boolean(x.eyebrow))
        n9.data = text(x.title)
        n10show(Boolean(x.text))
        n13show(Boolean(x.image))
      }
      update(x)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-stack', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScrollStack(tag = 'us-scroll-stack') {
  if (!customElements.get(tag)) customElements.define(tag, ScrollStackElement)
}
