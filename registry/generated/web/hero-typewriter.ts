// Generated from registry/hero-typewriter/hero-typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.
// <us-hero-typewriter>: set `heading`, `subheading`, `lead`, `words`, `badge`, `logos`, `primary`, `secondary` as properties, listen for "action" (the event's detail).
import { createHeroTypewriter } from '@uispace/core/blocks/hero-typewriter'
import { attr, text, toggle } from '@uispace/web/render'
import { defineScrambleText } from './scramble-text'
import { defineTypewriter } from './typewriter'
import { defineMarquee } from './marquee'

export class HeroTypewriterElement extends HTMLElement {

  #controller = createHeroTypewriter({
    heading: undefined,
    subheading: undefined,
    lead: undefined as unknown as string,
    words: [] as string[],
    badge: undefined,
    logos: undefined,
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

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #lead: string = undefined as unknown as string
  get lead(): string { return this.#lead }
  set lead(value: string) {
    this.#lead = value
    this.#controller.setLead(value)
  }

  #words: string[] = [] as string[]
  get words(): string[] { return this.#words }
  set words(value: string[]) {
    this.#words = value
    this.#controller.setWords(value)
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
  }

  #logos?: string[]
  get logos(): string[] | undefined { return this.#logos }
  set logos(value: string[] | undefined) {
    this.#logos = value
    this.#controller.setLogos(value)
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
    defineScrambleText()
    defineTypewriter()
    defineMarquee()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "hero-typewriter")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "hero-typewriter-badge")
    const n2 = document.createElement('us-scramble-text') as any
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('h1')
    const n4 = document.createTextNode('')
    n3.append(n4)
    const n5 = document.createTextNode(" ")
    n3.append(n5)
    const n6 = document.createElement('us-typewriter') as any
    n3.append(n6)
    n0.append(n3)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('p')
      n8.setAttribute('data-slot', "hero-typewriter-sub")
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n7)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "block-actions")
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "button")
    n11.setAttribute('data-variant', "solid")
    n11.addEventListener('click', () => controller.action('primary'))
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.setAttribute('data-variant', "outline")
    n13.addEventListener('click', () => controller.action('secondary'))
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n0.append(n10)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('us-marquee') as any
      return { nodes: [n16], update: () => {
        if (n16.items !== (state.logos)) n16.items = state.logos
      } }
    }, undefined)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      if (n2.text !== (state.badge)) n2.text = state.badge
      n4.data = text(state.lead)
      if (n6.words !== (state.words)) n6.words = state.words
      n7show(Boolean(state.subheading))
      n12.data = text(state.primary)
      n14.data = text(state.secondary)
      n15show(Boolean(state.logos.length))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-typewriter', controller: controller, agent: {'actions':{'action':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroTypewriter(tag = 'us-hero-typewriter') {
  if (!customElements.get(tag)) customElements.define(tag, HeroTypewriterElement)
}
