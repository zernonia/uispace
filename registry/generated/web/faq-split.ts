// Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading on one side and questions on the other; one answer opens at a time, its height easing open.
// <us-faq-split>: set `title`, `subtitle`, `items`, `open` as properties, listen for  (the event's detail).
import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'
import { attr, keyed, text } from '@uispace/web/render'

export class FaqSplitElement extends HTMLElement {

  #controller = createFaqSplit({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Faq[],
    open: undefined,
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

  #items: Faq[] = [] as Faq[]
  get items(): Faq[] { return this.#items }
  set items(value: Faq[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #open?: string
  get open(): string | undefined { return this.#open }
  set open(value: string | undefined) {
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
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "faq-split")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "faq-split-layout")
    const n2 = document.createElement('header')
    n2.setAttribute('data-slot', "faq-split-head")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "faq-split-list")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (f: any) => f.id, (f: any) => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "faq-split-item")
      const n10 = document.createElement('h3')
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.setAttribute('data-slot', "faq-split-question")
      n11.addEventListener('click', () => controller.toggle(f.id))
      const n12 = document.createElement('span')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('i')
      n14.setAttribute('aria-hidden', "true")
      n11.append(n14)
      n10.append(n11)
      n9.append(n10)
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "faq-split-answer")
      const n16 = document.createElement('div')
      const n17 = document.createElement('p')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      n15.append(n16)
      n9.append(n15)
      const update = (next: any) => {
        f = next
        attr(n9, 'data-open', f.open ? '' : undefined)
        attr(n11, 'aria-expanded', f.open ? 'true' : 'false')
        n13.data = text(f.question)
        n18.data = text(f.answer)
      }
      update(f)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.title)
      n6.data = text(state.subtitle)
      n8list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'faq-split', controller: controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFaqSplit(tag = 'us-faq-split') {
  if (!customElements.get(tag)) customElements.define(tag, FaqSplitElement)
}
