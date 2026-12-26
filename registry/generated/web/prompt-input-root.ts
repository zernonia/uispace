// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
// <us-prompt-input-root>: set `value`, `placeholder`, `loading`, `models`, `model` as properties, listen for "send", "stop", "valuechange", "modelchange" (the event's detail); children fill the content.
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'
import { attr, slotted } from '@uispace/web/render'

export class PromptInputRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createPromptInput({
    value: undefined,
    placeholder: undefined,
    loading: undefined,
    models: undefined,
    model: undefined,
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
    onStop: (detail) => this.dispatchEvent(new CustomEvent('stop', { detail })),
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onModelChange: (detail) => this.dispatchEvent(new CustomEvent('modelchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #loading?: boolean
  get loading(): boolean | undefined { return this.#loading }
  set loading(value: boolean | undefined) {
    this.#loading = value
    this.#controller.setLoading(value)
  }

  #models?: PromptModel[]
  get models(): PromptModel[] | undefined { return this.#models }
  set models(value: PromptModel[] | undefined) {
    this.#models = value
    this.#controller.setModels(value)
  }

  #model?: string
  get model(): string | undefined { return this.#model }
  set model(value: string | undefined) {
    this.#model = value
    this.#controller.setModel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('form')
    n0.setAttribute('data-slot', "prompt-input")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const n2 = document.createElement('input')
    n2.setAttribute('type', "file")
    n2.setAttribute('multiple', "")
    n2.setAttribute('data-slot', "prompt-input-file")
    n2.setAttribute('tabindex', "-1")
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-loading', state.loading ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePromptInputRoot(tag = 'us-prompt-input-root') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputRootElement)
}
