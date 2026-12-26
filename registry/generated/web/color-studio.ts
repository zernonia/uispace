// Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.
// <us-color-studio>: set `heading`, `subheading`, `colors`, `max` as properties, listen for "add" (the event's detail).
import { createColorStudio, type Swatch } from '@uispace/core/blocks/color-studio'
import { attr, text, toggle } from '@uispace/web/render'
import { defineBlossomPicker } from './blossom-picker'
import { defineColorPalette } from './color-palette'

export class ColorStudioElement extends HTMLElement {

  #controller = createColorStudio({
    heading: undefined,
    subheading: undefined,
    colors: undefined,
    max: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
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

  #colors?: Swatch[]
  get colors(): Swatch[] | undefined { return this.#colors }
  set colors(value: Swatch[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineBlossomPicker()
    defineColorPalette()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "color-studio")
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
    n7.setAttribute('data-slot', "color-studio-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "pick")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Pick a colour")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-blossom-picker') as any
    n12.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.hex) })
    n8.append(n12)
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.addEventListener('click', () => controller.add())
    const n14 = document.createElement('i')
    n14.setAttribute('aria-hidden', "true")
    n13.append(n14)
    const n15 = document.createTextNode('')
    n13.append(n15)
    n8.append(n13)
    n7.append(n8)
    const n16 = document.createElement('us-color-palette') as any
    n7.append(n16)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n13.toggleAttribute('disabled', Boolean(!state.canAdd))
      n13.style.setProperty('--swatch', text(state.hex))
      n15.data = text(state.addLabel)
      if (n16.colors !== (state.swatches)) n16.colors = state.swatches
      if (n16.heading !== (state.paletteHeading)) n16.heading = state.paletteHeading
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-studio', controller: controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineColorStudio(tag = 'us-color-studio') {
  if (!customElements.get(tag)) customElements.define(tag, ColorStudioElement)
}
