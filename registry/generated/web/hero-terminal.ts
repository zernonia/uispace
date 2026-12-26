// Generated from registry/hero-terminal/hero-terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.
// <us-hero-terminal>: set `badge`, `title`, `subtitle`, `command`, `output`, `primary` as properties, listen for "copy", "start" (the event's detail).
import { createHeroTerminal } from '@uispace/core/blocks/hero-terminal'
import { attr, text, toggle } from '@uispace/web/render'

export class HeroTerminalElement extends HTMLElement {

  #controller = createHeroTerminal({
    badge: undefined,
    title: undefined as unknown as string,
    subtitle: undefined,
    command: undefined as unknown as string,
    output: undefined,
    primary: undefined,
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copy', { detail })),
    onStart: (detail) => this.dispatchEvent(new CustomEvent('start', { detail })),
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

  #command: string = undefined as unknown as string
  get command(): string { return this.#command }
  set command(value: string) {
    this.#command = value
    this.#controller.setCommand(value)
  }

  #output?: string
  get output(): string | undefined { return this.#output }
  set output(value: string | undefined) {
    this.#output = value
    this.#controller.setOutput(value)
  }

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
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
    n0.setAttribute('data-slot', "hero-terminal")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-terminal-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-terminal-copy")
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('p')
      n4.setAttribute('data-slot', "hero-terminal-badge")
      const n5 = document.createTextNode('')
      n4.append(n5)
      return { nodes: [n4], update: () => {
        n5.data = text(state.badge)
      } }
    }, undefined)
    n2.append(n3)
    const n6 = document.createElement('h1')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n2.append(n6)
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "hero-terminal-subtitle")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n2.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "button")
    n10.setAttribute('data-variant', "solid")
    n10.addEventListener('click', () => controller.start())
    const n11 = document.createTextNode('')
    n10.append(n11)
    n2.append(n10)
    n1.append(n2)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "hero-terminal-window")
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "hero-terminal-bar")
    n13.setAttribute('aria-hidden', "true")
    const n14 = document.createElement('i')
    n13.append(n14)
    const n15 = document.createElement('i')
    n13.append(n15)
    const n16 = document.createElement('i')
    n13.append(n16)
    const n17 = document.createElement('span')
    const n18 = document.createTextNode("zsh")
    n17.append(n18)
    n13.append(n17)
    n12.append(n13)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "hero-terminal-line")
    const n20 = document.createElement('span')
    n20.setAttribute('data-slot', "hero-terminal-prompt")
    n20.setAttribute('aria-hidden', "true")
    const n21 = document.createTextNode("$")
    n20.append(n21)
    n19.append(n20)
    const n22 = document.createElement('code')
    const n23 = document.createElement('span')
    n23.setAttribute('aria-hidden', "true")
    const n24 = document.createTextNode('')
    n23.append(n24)
    n22.append(n23)
    const n25 = document.createElement('span')
    n25.setAttribute('data-slot', "sr-only")
    const n26 = document.createTextNode('')
    n25.append(n26)
    n22.append(n25)
    const n27 = document.createElement('span')
    n27.setAttribute('data-slot', "hero-terminal-caret")
    n27.setAttribute('aria-hidden', "true")
    n22.append(n27)
    n19.append(n22)
    const n28 = document.createElement('button')
    n28.setAttribute('type', "button")
    n28.setAttribute('data-slot', "hero-terminal-copy-button")
    n28.addEventListener('click', () => controller.copy())
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n29.setAttribute('viewBox', "0 0 24 24")
    n29.setAttribute('fill', "none")
    n29.setAttribute('stroke', "currentColor")
    n29.setAttribute('stroke-width', "2")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    n30.setAttribute('x', "9")
    n30.setAttribute('y', "9")
    n30.setAttribute('width', "13")
    n30.setAttribute('height', "13")
    n30.setAttribute('rx', "2")
    n29.append(n30)
    const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n31.setAttribute('d', "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1")
    n29.append(n31)
    n28.append(n29)
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n32.setAttribute('viewBox', "0 0 24 24")
    n32.setAttribute('fill', "none")
    n32.setAttribute('stroke', "currentColor")
    n32.setAttribute('stroke-width', "2")
    n32.setAttribute('aria-hidden', "true")
    const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n33.setAttribute('d', "M20 6 9 17l-5-5")
    n32.append(n33)
    n28.append(n32)
    n19.append(n28)
    n12.append(n19)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('p')
      n35.setAttribute('data-slot', "hero-terminal-output")
      n35.setAttribute('aria-hidden', "true")
      const n36 = document.createTextNode("✓ ")
      n35.append(n36)
      const n37 = document.createTextNode('')
      n35.append(n37)
      return { nodes: [n35], update: () => {
        n37.data = text(state.output)
      } }
    }, undefined)
    n12.append(n34)
    const n38 = document.createElement('span')
    n38.setAttribute('data-slot', "sr-only")
    n38.setAttribute('role', "status")
    const n39 = document.createTextNode('')
    n38.append(n39)
    n12.append(n38)
    n1.append(n12)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3show(Boolean(state.badge))
      n7.data = text(state.title)
      n9.data = text(state.subtitle)
      n11.data = text(state.primary)
      n24.data = text(state.typed)
      n26.data = text(state.command)
      attr(n27, 'data-done', state.done ? '' : undefined)
      attr(n28, 'data-copied', state.copied ? '' : undefined)
      attr(n28, 'aria-label', state.copied ? 'Copied' : 'Copy command')
      n34show(Boolean(state.done && state.output))
      n39.data = text(state.copied ? 'Copied to clipboard' : '')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-terminal', controller: controller, agent: {'actions':{'copy':'Copy the install command.','start':'Follow the Get started button.'}} })
    root.addEventListener('copy', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroTerminal(tag = 'us-hero-terminal') {
  if (!customElements.get(tag)) customElements.define(tag, HeroTerminalElement)
}
