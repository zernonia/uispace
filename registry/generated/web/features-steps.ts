// Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.
// <us-features-steps>: set `title`, `subtitle`, `items` as properties, listen for  (the event's detail).
import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'
import { attr, keyed, text } from '@uispace/web/render'

export class FeaturesStepsElement extends HTMLElement {

  #controller = createFeaturesSteps({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Step[],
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

  #items: Step[] = [] as Step[]
  get items(): Step[] { return this.#items }
  set items(value: Step[]) {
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
    n0.setAttribute('data-slot', "features-steps")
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
    const n6 = document.createElement('ol')
    n6.setAttribute('data-slot', "features-steps-list")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (s: any) => s.id, (s: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "features-steps-item")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "features-steps-number")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('h3')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      const n13 = document.createElement('p')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n8.append(n13)
      const update = (next: any) => {
        s = next
        n8.style.setProperty('--i', text(s.index))
        n10.data = text(s.number)
        n12.data = text(s.title)
        n14.data = text(s.text)
      }
      update(s)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--count', text(state.count))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-steps', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesSteps(tag = 'us-features-steps') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesStepsElement)
}
