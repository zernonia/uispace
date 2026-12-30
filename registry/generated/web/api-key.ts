// Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.
// <us-api-key>: set `value`, `name`, `created`, `keyPrefix` as properties, listen for "rotate", "copy" (the event's detail).
import { createApiKey } from '@uispace/core/api-key'
import { attr, text, toggle } from '@uispace/web/render'

export class ApiKeyElement extends HTMLElement {

  #controller = createApiKey({
    value: undefined as unknown as string,
    name: undefined,
    created: undefined,
    keyPrefix: undefined,
    onRotate: (detail) => this.dispatchEvent(new CustomEvent('rotate', { detail })),
    onCopy: (detail) => this.dispatchEvent(new CustomEvent('copy', { detail })),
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

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #created?: string
  get created(): string | undefined { return this.#created }
  set created(value: string | undefined) {
    this.#created = value
    this.#controller.setCreated(value)
  }

  #keyPrefix?: string
  get keyPrefix(): string | undefined { return this.#keyPrefix }
  set keyPrefix(value: string | undefined) {
    this.#keyPrefix = value
    this.#controller.setKeyPrefix(value)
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
    n0.setAttribute('data-slot', "api-key")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "api-key-head")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('small')
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6.data = text(state.created)
      } }
    }, undefined)
    n1.append(n4)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "api-key-field")
    const n8 = document.createElement('code')
    n8.setAttribute('data-slot', "api-key-value")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "api-key-reveal")
    n10.addEventListener('click', () => controller.reveal())
    n7.append(n10)
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-slot', "api-key-copy")
    n11.addEventListener('click', () => controller.copy())
    const n12 = document.createElement('span')
    n12.setAttribute('aria-live', "polite")
    const n13 = document.createTextNode('')
    n12.append(n13)
    n11.append(n12)
    n7.append(n11)
    n0.append(n7)
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "api-key-rotate")
    n14.setAttribute('data-agent-confirm', "Replace the API key with a new one.")
    n14.addEventListener('click', () => controller.rotate())
    const n15 = document.createTextNode("Roll a new key")
    n14.append(n15)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-rolling', state.rolling ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.name)
      n4show(Boolean(state.created))
      attr(n8, 'data-shown', state.shown ? '' : undefined)
      n9.data = text(state.display)
      attr(n10, 'aria-label', state.toggle)
      attr(n10, 'aria-pressed', state.shown ? 'true' : 'false')
      attr(n11, 'data-copied', state.copied ? '' : undefined)
      n13.data = text(state.copyLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-key', controller: controller, agent: {'actions':{'reveal':'Show or mask the key.','copy':'Copy the key to the clipboard.','rotate':'Replace the API key with a new one. The old key stops being shown.'},'confirm':{'rotate':'Replace the API key with a new one.'},'secret':['display']} })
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

export function defineApiKey(tag = 'us-api-key') {
  if (!customElements.get(tag)) customElements.define(tag, ApiKeyElement)
}
