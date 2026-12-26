// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
// <us-relative-time>: set `date`, `locale` as properties, listen for  (the event's detail).
import { createRelativeTime } from '@uispace/core/relative-time'
import { attr, text } from '@uispace/web/render'

export class RelativeTimeElement extends HTMLElement {

  #controller = createRelativeTime({
    date: undefined as unknown as string | number | Date,
    locale: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('time')
    n0.setAttribute('data-slot', "relative-time")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createTextNode('')
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'datetime', state.iso)
      attr(n0, 'title', state.title)
      attr(n0, 'class', (this.className || undefined))
      n1.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'relative-time', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRelativeTime(tag = 'us-relative-time') {
  if (!customElements.get(tag)) customElements.define(tag, RelativeTimeElement)
}
