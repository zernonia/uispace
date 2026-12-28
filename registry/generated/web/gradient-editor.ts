// Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.
// <us-gradient-editor>: set `value`, `label` as properties, listen for "change" (the event's detail).
import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'
import { defineNumberScrubber } from './number-scrubber'

export class GradientEditorElement extends HTMLElement {

  #controller = createGradientEditor({
    value: undefined,
    label: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: GradientValue
  get value(): GradientValue | undefined { return this.#value }
  set value(value: GradientValue | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberScrubber()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "gradient-editor")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "gradient-editor-view")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "gradient-editor-knob")
      n3.setAttribute('role', "slider")
      n3.setAttribute('aria-label', "Angle")
      n3.setAttribute('aria-valuemin', "0")
      n3.setAttribute('aria-valuemax', "359")
      return { nodes: [n3], update: () => {
        attr(n3, 'aria-valuenow', state.angle)
        attr(n3, 'aria-valuetext', state.angle + ' degrees')
        n3.style.setProperty('--x', text(state.kx))
        n3.style.setProperty('--y', text(state.ky))
      } }
    }, undefined)
    n1.append(n2)
    n0.append(n1)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "gradient-editor-strip")
    n4.setAttribute('role', "group")
    n4.setAttribute('aria-label', "Colours. Press between two to add one")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (x: any) => x.id, (x: any) => {
      const n6 = document.createElement('button')
      n6.setAttribute('type', "button")
      n6.setAttribute('data-slot', "gradient-editor-stop")
      n6.setAttribute('role', "slider")
      n6.setAttribute('aria-label', "Colour stop")
      n6.setAttribute('aria-valuemin', "0")
      n6.setAttribute('aria-valuemax', "100")
      const update = (next: any) => {
        x = next
        attr(n6, 'data-stop', x.id)
        attr(n6, 'aria-valuenow', x.now)
        attr(n6, 'aria-valuetext', x.said)
        attr(n6, 'data-picked', x.picked ? '' : undefined)
        attr(n6, 'data-away', x.away ? '' : undefined)
        n6.style.setProperty('--x', text(x.x))
        n6.style.setProperty('--c', text(x.color))
      }
      update(x)
      return { node: n6, update }
    })
    n4.append(n5)
    n0.append(n4)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "gradient-editor-row")
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "gradient-editor-swatch")
    const n9 = document.createElement('input')
    n9.setAttribute('data-slot', "gradient-editor-color")
    n9.setAttribute('type', "color")
    n9.setAttribute('aria-label', "Colour of this stop")
    n8.append(n9)
    const n10 = document.createElement('input')
    n10.setAttribute('data-slot', "gradient-editor-hex")
    n10.setAttribute('type', "text")
    n10.setAttribute('aria-label', "Hex")
    n10.setAttribute('autocomplete', "off")
    n10.setAttribute('maxlength', "7")
    n8.append(n10)
    n7.append(n8)
    const n11 = document.createElement('us-number-scrubber') as any
    n11.label = "At"
    n11.unit = "%"
    n11.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.place($event.value) })
    n7.append(n11)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-slot', "button")
    n12.setAttribute('data-variant', "outline")
    n12.setAttribute('data-size', "sm")
    n12.addEventListener('click', () => controller.remove())
    const n13 = document.createTextNode("Remove")
    n12.append(n13)
    n7.append(n12)
    n0.append(n7)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "gradient-editor-row")
    const n15 = document.createElement('ui-segmented-control')
    n15.setAttribute('data-part', "gradient-editor-kinds")
    n15.setAttribute('aria-label', "Kind of gradient")
    n15.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.kind($value) })
    const n16 = document.createElement('ui-segmented-control-indicator')
    n15.append(n16)
    const n17 = document.createElement('ui-segmented-control-item')
    n17.setAttribute('value', "linear")
    const n18 = document.createTextNode("Linear")
    n17.append(n18)
    n15.append(n17)
    const n19 = document.createElement('ui-segmented-control-item')
    n19.setAttribute('value', "radial")
    const n20 = document.createTextNode("Radial")
    n19.append(n20)
    n15.append(n19)
    const n21 = document.createElement('ui-segmented-control-item')
    n21.setAttribute('value', "conic")
    const n22 = document.createTextNode("Conic")
    n21.append(n22)
    n15.append(n21)
    n14.append(n15)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('us-number-scrubber') as any
      n24.label = "Angle"
      n24.unit = "°"
      n24.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.turn($event.value) })
      return { nodes: [n24], update: () => {
        if (n24.value !== (state.angle)) n24.value = state.angle
        if (n24.min !== (0)) n24.min = 0
        if (n24.max !== (360)) n24.max = 360
      } }
    }, undefined)
    n14.append(n23)
    n0.append(n14)
    const n25 = document.createElement('footer')
    n25.setAttribute('data-slot', "gradient-editor-foot")
    const n26 = document.createElement('button')
    n26.setAttribute('type', "button")
    n26.setAttribute('data-slot', "button")
    n26.setAttribute('data-variant', "outline")
    n26.setAttribute('data-size', "sm")
    n26.addEventListener('click', () => controller.flip())
    const n27 = document.createTextNode("Flip")
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createElement('button')
    n28.setAttribute('type', "button")
    n28.setAttribute('data-slot', "button")
    n28.setAttribute('data-variant', "outline")
    n28.setAttribute('data-size', "sm")
    n28.addEventListener('click', () => controller.toggleSmooth())
    const n29 = document.createTextNode("Smooth")
    n28.append(n29)
    n25.append(n28)
    const n30 = document.createElement('button')
    n30.setAttribute('type', "button")
    n30.setAttribute('data-slot', "button")
    n30.setAttribute('data-variant', "solid")
    n30.setAttribute('data-size', "sm")
    n30.addEventListener('click', () => controller.copy())
    const n31 = document.createTextNode('')
    n30.append(n31)
    n25.append(n30)
    n0.append(n25)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-kind', state.kind)
      attr(n0, 'class', (this.className || undefined))
      n1.style.setProperty('--paint', text(state.css))
      n2show(Boolean(state.turns))
      n4.style.setProperty('--paint', text(state.strip))
      n5list(state.stops)
      if (n11.value !== (state.at)) n11.value = state.at
      if (n11.min !== (0)) n11.min = 0
      if (n11.max !== (100)) n11.max = 100
      n12.toggleAttribute('disabled', Boolean(!state.canRemove))
      if ('value' in n15) { const n15$value = state.kind; queueMicrotask(() => { if ((n15 as any).value !== n15$value) (n15 as any).value = n15$value }) } else attr(n15, 'value', state.kind)
      n23show(Boolean(state.turns))
      attr(n28, 'aria-pressed', state.smooth ? 'true' : 'false')
      n31.data = text(state.copyLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'gradient-editor', controller: controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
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

export function defineGradientEditor(tag = 'us-gradient-editor') {
  if (!customElements.get(tag)) customElements.define(tag, GradientEditorElement)
}
