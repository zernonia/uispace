// Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.
// <us-hero-split>: set `title`, `subtitle`, `points`, `cta`, `image`, `alt` as properties, listen for "action" (the event's detail).
import { createHeroSplit } from '@uispace/core/blocks/hero-split'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroSplitElement extends HTMLElement {

  #controller = createHeroSplit({
    title: undefined as unknown as string,
    subtitle: undefined,
    points: undefined,
    cta: undefined,
    image: undefined,
    alt: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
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

  #points?: string[]
  get points(): string[] | undefined { return this.#points }
  set points(value: string[] | undefined) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #cta?: string
  get cta(): string | undefined { return this.#cta }
  set cta(value: string | undefined) {
    this.#cta = value
    this.#controller.setCta(value)
  }

  #image?: string
  get image(): string | undefined { return this.#image }
  set image(value: string | undefined) {
    this.#image = value
    this.#controller.setImage(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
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
    n0.setAttribute('data-slot', "hero-split")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-split-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-split-copy")
    const n3 = document.createElement('h1')
    n3.setAttribute('data-slot', "hero-split-title")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    n5.setAttribute('data-slot', "hero-split-subtitle")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    const n7 = document.createElement('ul')
    n7.setAttribute('data-slot', "hero-split-points")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (p: any) => p.id, (p: any) => {
      const n9 = document.createElement('li')
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        p = next
        n9.style.setProperty('--i', text(p.index))
        n10.data = text(p.text)
      }
      update(p)
      return { node: n9, update }
    })
    n7.append(n8)
    n2.append(n7)
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "button")
    n11.setAttribute('data-variant', "solid")
    n11.setAttribute('data-size', "lg")
    n11.addEventListener('click', () => controller.act())
    const n12 = document.createTextNode('')
    n11.append(n12)
    n2.append(n11)
    n1.append(n2)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('img')
      n14.setAttribute('data-slot', "hero-split-image")
      n14.setAttribute('draggable', "false")
      n14.setAttribute('decoding', "async")
      return { nodes: [n14], update: () => {
        attr(n14, 'src', state.image)
        attr(n14, 'alt', state.alt)
      } }
    }, () => {
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "hero-split-art")
      n15.setAttribute('aria-hidden', "true")
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "hero-split-stack")
      const n17 = document.createElement('div')
      n17.setAttribute('data-slot', "hero-split-card")
      n17.setAttribute('data-layer', "back")
      n16.append(n17)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "hero-split-card")
      n18.setAttribute('data-layer', "mid")
      const n19 = document.createElement('i')
      n18.append(n19)
      const n20 = document.createElement('i')
      n18.append(n20)
      const n21 = document.createElement('i')
      n18.append(n21)
      n16.append(n18)
      const n22 = document.createElement('div')
      n22.setAttribute('data-slot', "hero-split-card")
      n22.setAttribute('data-layer', "front")
      const n23 = document.createElement('b')
      const n24 = document.createTextNode("Revenue")
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('strong')
      const n26 = document.createTextNode("$48,210")
      n25.append(n26)
      n22.append(n25)
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "hero-split-spark")
      n22.append(n27)
      n16.append(n22)
      n15.append(n16)
      return { nodes: [n15], update: () => {
      } }
    })
    n1.append(n13)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.title)
      n6.data = text(state.subtitle)
      n8list(state.points)
      n12.data = text(state.cta)
      n13show(Boolean(state.image))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-split', controller: controller, agent: {'actions':{'act':'Follow the call to action.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroSplit(tag = 'us-hero-split') {
  if (!customElements.get(tag)) customElements.define(tag, HeroSplitElement)
}
