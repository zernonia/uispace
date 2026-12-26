// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
// <us-blossom-picker>: set `hues`, `pastels`, `selected`, `shade`, `closed` as properties, listen for "change", "openchange" (the event's detail).
import { createBlossomPicker } from '@uispace/core/blossom-picker'
import { attr, keyed, text } from '@uispace/web/render'

export class BlossomPickerElement extends HTMLElement {

  #controller = createBlossomPicker({
    hues: undefined,
    pastels: undefined,
    selected: undefined,
    shade: undefined,
    closed: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
    onOpenChange: (detail) => this.dispatchEvent(new CustomEvent('openchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #hues?: number[]
  get hues(): number[] | undefined { return this.#hues }
  set hues(value: number[] | undefined) {
    this.#hues = value
    this.#controller.setHues(value)
  }

  #pastels?: number[]
  get pastels(): number[] | undefined { return this.#pastels }
  set pastels(value: number[] | undefined) {
    this.#pastels = value
    this.#controller.setPastels(value)
  }

  #selected?: number
  get selected(): number | undefined { return this.#selected }
  set selected(value: number | undefined) {
    this.#selected = value
    this.#controller.setSelected(value)
  }

  #shade?: number
  get shade(): number | undefined { return this.#shade }
  set shade(value: number | undefined) {
    this.#shade = value
    this.#controller.setShade(value)
  }

  #closed?: boolean
  get closed(): boolean | undefined { return this.#closed }
  set closed(value: boolean | undefined) {
    this.#closed = value
    this.#controller.setClosed(value)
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
    n0.setAttribute('data-slot', "blossom-picker")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "blossom-picker-flower")
    n1.setAttribute('role', "radiogroup")
    n1.setAttribute('aria-label', "Colour")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (x: any) => x.id, (x: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "blossom-picker-petal")
      n3.setAttribute('role', "radio")
      n3.addEventListener('click', () => controller.pick(x.i))
      const update = (next: any) => {
        x = next
        attr(n3, 'aria-hidden', state.open ? undefined : 'true')
        attr(n3, 'data-ring', x.ring)
        attr(n3, 'aria-checked', x.on ? 'true' : 'false')
        attr(n3, 'aria-label', x.label)
        attr(n3, 'title', x.label)
        attr(n3, 'tabindex', x.tab)
        n3.style.setProperty('--angle', text(x.angle))
        n3.style.setProperty('--petal', text(x.color))
        n3.style.setProperty('--din', text(x.din))
        n3.style.setProperty('--dout', text(x.dout))
      }
      update(x)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n4 = document.createElement('button')
    n4.setAttribute('type', "button")
    n4.setAttribute('data-slot', "blossom-picker-center")
    n4.addEventListener('click', () => controller.toggle())
    n0.append(n4)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "blossom-picker-arc")
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "blossom-picker-thumb")
    n6.setAttribute('role', "slider")
    n6.setAttribute('aria-label', "Shade")
    n6.setAttribute('aria-valuemin', "0")
    n6.setAttribute('aria-valuemax', "100")
    n6.setAttribute('aria-orientation', "vertical")
    n5.append(n6)
    n0.append(n5)
    const n7 = document.createElement('output')
    n7.setAttribute('data-slot', "blossom-picker-value")
    n7.setAttribute('aria-live', "polite")
    const n8 = document.createElement('span')
    n8.setAttribute('aria-hidden', "true")
    n7.append(n8)
    const n9 = document.createElement('b')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n7.append(n9)
    const n11 = document.createElement('small')
    const n12 = document.createTextNode('')
    n11.append(n12)
    const n13 = document.createTextNode(" · ")
    n11.append(n13)
    const n14 = document.createTextNode('')
    n11.append(n14)
    n7.append(n11)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-closed', state.open ? undefined : '')
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--blossom', text(state.color))
      n0.style.setProperty('--blossom-base', text(state.base))
      n0.style.setProperty('--blossom-light', text(state.light))
      n0.style.setProperty('--blossom-dark', text(state.dark))
      n0.style.setProperty('--blossom-thumb', text(state.thumb))
      n2list(state.petals)
      attr(n4, 'aria-expanded', state.open ? 'true' : 'false')
      attr(n4, 'aria-label', state.toggleLabel)
      attr(n6, 'tabindex', state.open ? 0 : -1)
      attr(n6, 'aria-hidden', state.open ? undefined : 'true')
      attr(n6, 'aria-valuenow', state.shade)
      attr(n6, 'aria-valuetext', state.shadeText)
      n10.data = text(state.hex)
      n12.data = text(state.name)
      n14.data = text(state.shadeText)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'blossom-picker', controller: controller, agent: {'actions':{'pick':'Pick a colour by its petal index (outer petals first).','shadeTo':'Set the shade from 0 (lightest) to 100 (darkest).','toggle':'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.'}} })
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

export function defineBlossomPicker(tag = 'us-blossom-picker') {
  if (!customElements.get(tag)) customElements.define(tag, BlossomPickerElement)
}
