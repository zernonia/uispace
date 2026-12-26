// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.
// <us-color-palette>: set `colors`, `heading` as properties, listen for "copy" (the event's detail).
import { createColorPalette, type Swatch } from '@uispace/core/color-palette'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ColorPaletteElement extends HTMLElement {

  #controller = createColorPalette({
    colors: [] as Swatch[],
    heading: undefined,
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copy', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #colors: Swatch[] = [] as Swatch[]
  get colors(): Swatch[] { return this.#colors }
  set colors(value: Swatch[]) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "color-palette")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('p')
      n2.setAttribute('data-slot', "color-palette-title")
      const n3 = document.createTextNode('')
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "color-palette-swatches")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (c: any) => c.id, (c: any) => {
      const n6 = document.createElement('button')
      n6.setAttribute('type', "button")
      n6.setAttribute('data-slot', "color-palette-swatch")
      n6.addEventListener('click', () => controller.copy(c.value))
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "color-palette-name")
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('small')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n7.append(n10)
      n6.append(n7)
      const update = (next: any) => {
        c = next
        attr(n6, 'aria-label', c.label)
        attr(n6, 'data-copied', c.copied ? '' : undefined)
        n6.style.setProperty('--swatch', text(c.value))
        n6.style.setProperty('--i', text(c.i))
        n9.data = text(c.name)
        n11.data = text(c.note)
      }
      update(c)
      return { node: n6, update }
    })
    n4.append(n5)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n5list(state.swatches)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-palette', controller: controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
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

export function defineColorPalette(tag = 'us-color-palette') {
  if (!customElements.get(tag)) customElements.define(tag, ColorPaletteElement)
}
