// Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.
// <us-hero-search>: set `heading`, `subheading`, `examples`, `popular`, `button` as properties, listen for "search" (the event's detail).
import { createHeroSearch } from '@uispace/core/blocks/hero-search'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroSearchElement extends HTMLElement {

  #controller = createHeroSearch({
    heading: undefined as unknown as string,
    subheading: undefined,
    examples: undefined,
    popular: undefined,
    button: undefined,
    onSearch: (detail) => this.dispatchEvent(new CustomEvent('search', { detail })),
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

  #examples?: string[]
  get examples(): string[] | undefined { return this.#examples }
  set examples(value: string[] | undefined) {
    this.#examples = value
    this.#controller.setExamples(value)
  }

  #popular?: string[]
  get popular(): string[] | undefined { return this.#popular }
  set popular(value: string[] | undefined) {
    this.#popular = value
    this.#controller.setPopular(value)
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
    n0.setAttribute('data-slot', "hero-search")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('h1')
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('p')
    n3.setAttribute('data-slot', "hero-search-sub")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('form')
    n5.setAttribute('data-slot', "hero-search-form")
    n5.setAttribute('role', "search")
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "hero-search-icon")
    n6.setAttribute('aria-hidden', "true")
    n5.append(n6)
    const n7 = document.createElement('input')
    n7.setAttribute('type', "search")
    n7.setAttribute('name', "q")
    n7.setAttribute('aria-label', "Search")
    n7.setAttribute('autocomplete', "off")
    n5.append(n7)
    const n8 = document.createElement('button')
    n8.setAttribute('type', "submit")
    n8.setAttribute('data-slot', "button")
    n8.setAttribute('data-variant', "solid")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n5.append(n8)
    n0.append(n5)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "hero-search-popular")
    const n11 = document.createElement('span')
    const n12 = document.createTextNode("Popular:")
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (p: any) => p.id, (p: any) => {
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.addEventListener('click', () => controller.pick(p.q))
      const n15 = document.createTextNode('')
      n14.append(n15)
      const update = (next: any) => {
        p = next
        n14.style.setProperty('--i', text(p.i))
        n15.data = text(p.q)
      }
      update(p)
      return { node: n14, update }
    })
    n10.append(n13)
    n0.append(n10)
    const n16 = document.createElement('p')
    n16.setAttribute('data-slot', "hero-search-result")
    n16.setAttribute('aria-live', "polite")
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('span')
      const n19 = document.createTextNode("Searching for “")
      n18.append(n19)
      const n20 = document.createTextNode('')
      n18.append(n20)
      const n21 = document.createTextNode("”…")
      n18.append(n21)
      return { nodes: [n18], update: () => {
        n20.data = text(state.searched)
      } }
    }, undefined)
    n16.append(n17)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.heading)
      n4.data = text(state.subheading)
      attr(n7, 'placeholder', state.hint)
      n9.data = text(state.button)
      n13list(state.popular)
      n17show(Boolean(state.searched))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-search', controller: controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroSearch(tag = 'us-hero-search') {
  if (!customElements.get(tag)) customElements.define(tag, HeroSearchElement)
}
