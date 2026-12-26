// Generated from registry/wheel-picker/wheel-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.
// <us-wheel-picker>: set `columns`, `value`, `label` as properties, listen for "valuechange" (the event's detail).
import { createWheelPicker, type WheelColumn } from '@uispace/core/wheel-picker'
import { attr, keyed, text } from '@uispace/web/render'

export class WheelPickerElement extends HTMLElement {

  #controller = createWheelPicker({
    columns: [] as WheelColumn[],
    value: undefined,
    label: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #columns: WheelColumn[] = [] as WheelColumn[]
  get columns(): WheelColumn[] { return this.#columns }
  set columns(value: WheelColumn[]) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #value?: string[]
  get value(): string[] | undefined { return this.#value }
  set value(value: string[] | undefined) {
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

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "wheel-picker")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (c: any) => c.id, (c: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "wheel-picker-column")
      n2.setAttribute('role', "spinbutton")
      n2.setAttribute('tabindex', "0")
      n2.setAttribute('aria-valuemin', "0")
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "wheel-picker-drum")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createComment('each')
      const n4list = keyed(n4, (o: any) => o.id, (o: any) => {
        const n5 = document.createElement('span')
        n5.setAttribute('data-slot', "wheel-picker-option")
        const n6 = document.createTextNode('')
        n5.append(n6)
        const update = (next: any) => {
          o = next
          attr(n5, 'data-active', o.on ? '' : undefined)
          n5.style.setProperty('--i', text(o.i))
          n6.data = text(o.label)
        }
        update(o)
        return { node: n5, update }
      })
      n3.append(n4)
      n2.append(n3)
      const update = (next: any) => {
        c = next
        attr(n2, 'data-id', c.id)
        attr(n2, 'aria-label', c.label)
        attr(n2, 'aria-valuenow', c.index)
        attr(n2, 'aria-valuemax', c.last)
        attr(n2, 'aria-valuetext', c.text)
        n4list(c.options)
      }
      update(c)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.columns)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'wheel-picker', controller: controller, agent: {'actions':{'pick':'Turn a column to a value: pass the column id and the value.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineWheelPicker(tag = 'us-wheel-picker') {
  if (!customElements.get(tag)) customElements.define(tag, WheelPickerElement)
}
