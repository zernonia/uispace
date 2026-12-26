// Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.
// <us-hero-rotating>: set `title`, `words`, `subtitle`, `primary`, `secondary`, `interval` as properties, listen for "action" (the event's detail).
import { createHeroRotating } from '@uispace/core/blocks/hero-rotating'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroRotatingElement extends HTMLElement {

  #controller = createHeroRotating({
    title: undefined as unknown as string,
    words: [] as string[],
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    interval: undefined,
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

  #words: string[] = [] as string[]
  get words(): string[] { return this.#words }
  set words(value: string[]) {
    this.#words = value
    this.#controller.setWords(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
  }

  #secondary?: string
  get secondary(): string | undefined { return this.#secondary }
  set secondary(value: string | undefined) {
    this.#secondary = value
    this.#controller.setSecondary(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "hero-rotating")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-rotating-layout")
    const n2 = document.createElement('h1')
    const n3 = document.createElement('span')
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createTextNode('')
    n3.append(n4)
    const n5 = document.createTextNode(" ")
    n3.append(n5)
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "hero-rotating-words")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (w: any) => w.id, (w: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "hero-rotating-word")
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        w = next
        attr(n8, 'data-active', w.active ? '' : undefined)
        attr(n8, 'data-leaving', w.leaving ? '' : undefined)
        n9.data = text(w.text)
      }
      update(w)
      return { node: n8, update }
    })
    n6.append(n7)
    n3.append(n6)
    n2.append(n3)
    const n10 = document.createElement('span')
    n10.setAttribute('data-slot', "sr-only")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n2.append(n10)
    n1.append(n2)
    const n12 = document.createElement('p')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n1.append(n12)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "hero-rotating-actions")
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "button")
    n15.setAttribute('data-variant', "solid")
    n15.addEventListener('click', () => controller.act('primary'))
    const n16 = document.createTextNode('')
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('button')
      n18.setAttribute('type', "button")
      n18.setAttribute('data-slot', "button")
      n18.setAttribute('data-variant', "outline")
      n18.addEventListener('click', () => controller.act('secondary'))
      const n19 = document.createTextNode('')
      n18.append(n19)
      return { nodes: [n18], update: () => {
        n19.data = text(state.secondary)
      } }
    }, undefined)
    n14.append(n17)
    n1.append(n14)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.title)
      n7list(state.words)
      n11.data = text(state.title + ' ' + state.current)
      n13.data = text(state.subtitle)
      n16.data = text(state.primary)
      n17show(Boolean(state.secondary))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-rotating', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroRotating(tag = 'us-hero-rotating') {
  if (!customElements.get(tag)) customElements.define(tag, HeroRotatingElement)
}
