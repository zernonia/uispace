// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
// <us-relative-time>: set `date`, `locale` as properties, listen for  (the event's detail).
import { createRelativeTime } from '@uispace/core/relative-time'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class RelativeTimeElement extends HTMLElement {

  #given?: Node[]
  #controller = createRelativeTime({
    date: undefined as unknown as string | number | Date,
    locale: undefined,
  })
  #unsubscribe?: () => void

  #date: string | number | Date = undefined as unknown as string | number | Date
  get date(): string | number | Date { return this.#date }
  set date(value: string | number | Date) {
    this.#date = value
    this.#controller.setDate(value)
  }

  #locale?: string
  get locale(): string | undefined { return this.#locale }
  set locale(value: string | undefined) {
    this.#locale = value
    this.#controller.setLocale(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('time')
    n0.setAttribute('data-slot', "relative-time")
    root = n0
    const n1 = document.createTextNode('')
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'datetime', state.iso)
      attr(n0, 'title', state.title)
      n1.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'relative-time', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineRelativeTime(tag = 'us-relative-time') {
  if (!customElements.get(tag)) customElements.define(tag, RelativeTimeElement)
}
