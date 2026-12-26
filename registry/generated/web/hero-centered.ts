// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
// <us-hero-centered>: set `badge`, `title`, `subtitle`, `primary`, `secondary` as properties, listen for "action" (the event's detail).
import { createHeroCentered } from '@uispace/core/blocks/hero-centered'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeroCenteredElement extends HTMLElement {

  #controller = createHeroCentered({
    badge: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    primary: undefined,
    secondary: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "hero-centered")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-centered-inner")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "hero-centered-badge")
      const n4 = document.createElement('i')
      const n5 = document.createTextNode("New")
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createTextNode('')
      n3.append(n6)
      return { nodes: [n3], update: () => {
        n6.data = text(state.badge)
      } }
    }, undefined)
    n1.append(n2)
    const n7 = document.createElement('h1')
    n7.setAttribute('data-slot', "hero-centered-title")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (w: any) => w.id, (w: any) => {
      const n9 = document.createElement('span')
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      const update = (next: any) => {
        w = next
        n9.style.setProperty('--i', text(w.index))
        n10.data = text(w.word)
      }
      update(w)
      return { node: n9, update }
    })
    n7.append(n8)
    n1.append(n7)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('p')
      n12.setAttribute('data-slot', "hero-centered-subtitle")
      const n13 = document.createTextNode('')
      n12.append(n13)
      return { nodes: [n12], update: () => {
        n13.data = text(state.subtitle)
      } }
    }, undefined)
    n1.append(n11)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "hero-centered-actions")
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "button")
    n15.setAttribute('data-variant', "solid")
    n15.setAttribute('data-size', "lg")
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
      n18.setAttribute('data-size', "lg")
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
      n2show(Boolean(state.badge))
      attr(n7, 'aria-label', state.title)
      n8list(state.words)
      n11show(Boolean(state.subtitle))
      n16.data = text(state.primary)
      n17show(Boolean(state.secondary))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-centered', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroCentered(tag = 'us-hero-centered') {
  if (!customElements.get(tag)) customElements.define(tag, HeroCenteredElement)
}
