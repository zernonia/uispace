// Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
// <us-kbd>: set `keys` as properties, listen for  (the event's detail).
import { createKbd } from '@uispace/core/kbd'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class KbdElement extends HTMLElement {

  #given?: Node[]
  #controller = createKbd({
    keys: undefined as unknown as string[] | string,
  })
  #unsubscribe?: () => void

  #keys: string[] | string = undefined as unknown as string[] | string
  get keys(): string[] | string { return this.#keys }
  set keys(value: string[] | string) {
    this.#keys = value
    this.#controller.setKeys(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "kbd-group")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (key: any) => key.id, (key: any) => {
      const n2 = document.createElement('kbd')
      n2.setAttribute('data-slot', "kbd")
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        key = next
        n3.data = text(key.label)
      }
      update(key)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-pressed', state.pressed ? '' : undefined)
      n1list(state.keys)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'kbd', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineKbd(tag = 'us-kbd') {
  if (!customElements.get(tag)) customElements.define(tag, KbdElement)
}
