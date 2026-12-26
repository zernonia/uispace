// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.
// <us-settings-appearance>: set `heading`, `subheading`, `dark`, `selected` as properties, listen for "change" (the event's detail).
import { createSettingsAppearance } from '@uispace/core/blocks/settings-appearance'
import { attr, text, toggle } from '@uispace/web/render'
import { defineThemeToggle } from './theme-toggle'
import { defineBlossomPicker } from './blossom-picker'

export class SettingsAppearanceElement extends HTMLElement {

  #controller = createSettingsAppearance({
    heading: undefined,
    subheading: undefined,
    dark: undefined,
    selected: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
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

  #dark?: boolean
  get dark(): boolean | undefined { return this.#dark }
  set dark(value: boolean | undefined) {
    this.#dark = value
    this.#controller.setDark(value)
  }

  #selected?: number
  get selected(): number | undefined { return this.#selected }
  set selected(value: number | undefined) {
    this.#selected = value
    this.#controller.setSelected(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineThemeToggle()
    defineBlossomPicker()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "settings-appearance")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "settings-appearance-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "theme")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Theme")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "settings-appearance-mode")
    const n13 = document.createElement('us-theme-toggle') as any
    n13.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.mode($event.dark) })
    n12.append(n13)
    const n14 = document.createElement('p')
    const n15 = document.createElement('b')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createElement('small')
    const n18 = document.createTextNode('')
    n17.append(n18)
    n14.append(n17)
    n12.append(n14)
    n8.append(n12)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "settings-appearance-preview")
    const n20 = document.createElement('header')
    const n21 = document.createElement('i')
    n20.append(n21)
    const n22 = document.createElement('b')
    const n23 = document.createTextNode("Weekly report")
    n22.append(n23)
    n20.append(n22)
    const n24 = document.createElement('span')
    const n25 = document.createTextNode("Share")
    n24.append(n25)
    n20.append(n24)
    n19.append(n20)
    const n26 = document.createElement('div')
    n26.setAttribute('aria-hidden', "true")
    const n27 = document.createElement('i')
    n26.append(n27)
    const n28 = document.createElement('i')
    n26.append(n28)
    const n29 = document.createElement('i')
    n26.append(n29)
    const n30 = document.createElement('i')
    n26.append(n30)
    const n31 = document.createElement('i')
    n26.append(n31)
    n19.append(n26)
    const n32 = document.createElement('p')
    const n33 = document.createTextNode("Sign-ups are up 12% on last week.")
    n32.append(n33)
    n19.append(n32)
    n8.append(n19)
    n7.append(n8)
    const n34 = document.createElement('article')
    n34.setAttribute('data-slot', "block-panel")
    n34.setAttribute('data-panel', "accent")
    const n35 = document.createElement('header')
    n35.setAttribute('data-slot', "block-panel-head")
    const n36 = document.createElement('h3')
    const n37 = document.createTextNode("Accent")
    n36.append(n37)
    n35.append(n36)
    n34.append(n35)
    const n38 = document.createElement('us-blossom-picker') as any
    n38.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.accent($event.hex) })
    n34.append(n38)
    n7.append(n34)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n13.dark !== (state.dark)) n13.dark = state.dark
      n16.data = text(state.mode)
      n18.data = text(state.modeText)
      attr(n19, 'data-dark', state.dark ? '' : undefined)
      n19.style.setProperty('--accent', text(state.accent))
      if (n38.selected !== (state.selected)) n38.selected = state.selected
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-appearance', controller: controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsAppearance(tag = 'us-settings-appearance') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsAppearanceElement)
}
