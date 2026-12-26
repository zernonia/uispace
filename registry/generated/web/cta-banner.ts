// Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
// A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
// <us-cta-banner>: set `title`, `subtitle`, `primary`, `secondary` as properties, listen for "action" (the event's detail).
import { createCtaBanner } from '@uispace/core/blocks/cta-banner'
import { attr, text, toggle } from '@uispace/web/render'

export class CtaBannerElement extends HTMLElement {

  #controller = createCtaBanner({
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
    n0.setAttribute('data-slot', "cta-banner")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "cta-banner-panel")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "cta-banner-actions")
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "cta-banner-primary")
    n7.addEventListener('click', () => controller.act('primary'))
    const n8 = document.createTextNode('')
    n7.append(n8)
    n6.append(n7)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('data-slot', "cta-banner-secondary")
      n10.addEventListener('click', () => controller.act('secondary'))
      const n11 = document.createTextNode('')
      n10.append(n11)
      return { nodes: [n10], update: () => {
        n11.data = text(state.secondary)
      } }
    }, undefined)
    n6.append(n9)
    n1.append(n6)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n8.data = text(state.primary)
      n9show(Boolean(state.secondary))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-banner', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCtaBanner(tag = 'us-cta-banner') {
  if (!customElements.get(tag)) customElements.define(tag, CtaBannerElement)
}
