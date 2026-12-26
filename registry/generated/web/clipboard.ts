// Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A value (a command, a key, a link) with a copy button whose icon morphs into a check.
// <us-clipboard>: set `value` as properties, listen for "copied" (the event's detail).
import { createClipboard } from '@uispace/core/clipboard'
import { attr, text } from '@uispace/web/render'

export class ClipboardElement extends HTMLElement {

  #controller = createClipboard({
    value: undefined as unknown as string,
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copied', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value: string = undefined as unknown as string
  get value(): string { return this.#value }
  set value(value: string) {
    this.#value = value
    this.#controller.setValue(value)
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
    n0.setAttribute('data-slot', "clipboard")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('code')
    n1.setAttribute('data-slot', "clipboard-value")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('button')
    n3.setAttribute('type', "button")
    n3.setAttribute('data-slot', "clipboard-button")
    n3.addEventListener('click', () => controller.copy())
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "clipboard-icon")
    n4.setAttribute('aria-hidden', "true")
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "clipboard-status")
    n5.setAttribute('aria-live', "polite")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-copied', state.copied ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.value)
      attr(n3, 'aria-label', state.label)
      n6.data = text(state.copied ? 'Copied' : '')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'clipboard', controller: controller, agent: {'actions':{'copy':'Copy the value to the clipboard.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineClipboard(tag = 'us-clipboard') {
  if (!customElements.get(tag)) customElements.define(tag, ClipboardElement)
}
