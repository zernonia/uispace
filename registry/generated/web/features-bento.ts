// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.
// <us-features-bento>: set `title`, `subtitle`, `items` as properties, listen for  (the event's detail).
import { createFeaturesBento, type BentoTile } from '@uispace/core/blocks/features-bento'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesBentoElement extends HTMLElement {

  #controller = createFeaturesBento({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as BentoTile[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: BentoTile[] = [] as BentoTile[]
  get items(): BentoTile[] { return this.#items }
  set items(value: BentoTile[]) {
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
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "features-bento")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "features-bento-grid")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (t: any) => t.id, (t: any) => {
      const n8 = document.createElement('article')
      n8.setAttribute('data-slot', "features-bento-tile")
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('strong')
        n10.setAttribute('data-slot', "features-bento-stat")
        const n11 = document.createTextNode('')
        n10.append(n11)
        return { nodes: [n10], update: () => {
          n11.data = text(t.stat)
        } }
      }, undefined)
      n8.append(n9)
      const n12 = document.createElement('h3')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n8.append(n12)
      const n14 = document.createElement('p')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n8.append(n14)
      const update = (next: any) => {
        t = next
        attr(n8, 'data-size', t.size)
        n8.style.setProperty('--i', text(t.index))
        n9show(Boolean(t.stat))
        n13.data = text(t.title)
        n15.data = text(t.text)
      }
      update(t)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-bento', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesBento(tag = 'us-features-bento') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesBentoElement)
}
