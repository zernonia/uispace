// Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.
// <us-features-list>: set `heading`, `subheading`, `eyebrow`, `items`, `button` as properties, listen for "action" (the event's detail).
import { createFeaturesList, type ListFeature } from '@uispace/core/blocks/features-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesListElement extends HTMLElement {

  #controller = createFeaturesList({
    heading: undefined as unknown as string,
    subheading: undefined,
    eyebrow: undefined,
    items: [] as ListFeature[],
    button: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #eyebrow?: string
  get eyebrow(): string | undefined { return this.#eyebrow }
  set eyebrow(value: string | undefined) {
    this.#eyebrow = value
    this.#controller.setEyebrow(value)
  }

  #items: ListFeature[] = [] as ListFeature[]
  get items(): ListFeature[] { return this.#items }
  set items(value: ListFeature[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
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
    n0.setAttribute('data-slot', "features-list")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "features-list-copy")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('p')
      n3.setAttribute('data-slot', "block-eyebrow")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.eyebrow)
      } }
    }, undefined)
    n1.append(n2)
    const n5 = document.createElement('h2')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n1.append(n5)
    const n7 = document.createElement('p')
    const n8 = document.createTextNode('')
    n7.append(n8)
    n1.append(n7)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('data-slot', "button")
      n10.setAttribute('data-variant', "outline")
      n10.addEventListener('click', () => controller.action())
      const n11 = document.createTextNode('')
      n10.append(n11)
      return { nodes: [n10], update: () => {
        n11.data = text(state.button)
      } }
    }, undefined)
    n1.append(n9)
    n0.append(n1)
    const n12 = document.createElement('ul')
    n12.setAttribute('data-slot', "features-list-items")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (it: any) => it.id, (it: any) => {
      const n14 = document.createElement('li')
      n14.setAttribute('data-slot', "features-list-item")
      n14.addEventListener('pointerenter', () => controller.open(it.id))
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.addEventListener('focus', () => controller.open(it.id))
      n15.addEventListener('click', () => controller.open(it.id))
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElement('em')
        const n22 = document.createTextNode('')
        n21.append(n22)
        return { nodes: [n21], update: () => {
          n22.data = text(it.tag)
        } }
      }, undefined)
      n15.append(n20)
      n14.append(n15)
      const n23 = document.createElement('div')
      n23.setAttribute('data-slot', "features-list-detail")
      const n24 = document.createElement('p')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      n14.append(n23)
      const update = (next: any) => {
        it = next
        attr(n14, 'data-open', it.on ? '' : undefined)
        n14.style.setProperty('--i', text(it.i))
        attr(n15, 'aria-expanded', it.on ? 'true' : 'false')
        n17.data = text(it.n)
        n19.data = text(it.title)
        n20show(Boolean(it.tag))
        n25.data = text(it.text)
      }
      update(it)
      return { node: n14, update }
    })
    n12.append(n13)
    n0.append(n12)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.eyebrow))
      n6.data = text(state.heading)
      n8.data = text(state.subheading)
      n9show(Boolean(state.button))
      n13list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-list', controller: controller, agent: {'actions':{'open':'Open one feature’s detail: pass its id.','action':'Follow the section’s button.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesList(tag = 'us-features-list') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesListElement)
}
