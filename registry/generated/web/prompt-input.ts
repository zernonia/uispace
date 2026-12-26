// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.
// <us-prompt-input>: set `value`, `placeholder`, `loading`, `models`, `model` as properties, listen for "send", "stop", "valuechange", "modelchange" (the event's detail).
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PromptInputElement extends HTMLElement {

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
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('form')
    n0.setAttribute('data-slot', "prompt-input")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('ul')
      n2.setAttribute('data-slot', "prompt-input-files")
      const n3 = document.createComment('each')
      const n3list = keyed(n3, (file: any) => file.id, (file: any) => {
        const n4 = document.createElement('li')
        n4.setAttribute('data-slot', "prompt-input-chip")
        const n5 = document.createElement('span')
        const n6 = document.createTextNode('')
        n5.append(n6)
        n4.append(n5)
        const n7 = document.createElement('button')
        n7.setAttribute('type', "button")
        n7.addEventListener('click', () => controller.detach(file.id))
        n4.append(n7)
        const update = (next: any) => {
          file = next
          n6.data = text(file.name)
          attr(n7, 'aria-label', 'Remove ' + file.name)
        }
        update(file)
        return { node: n4, update }
      })
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3list(state.files)
      } }
    }, undefined)
    n0.append(n1)
    const n8 = document.createElement('textarea')
    n8.setAttribute('data-slot', "prompt-input-field")
    n8.setAttribute('aria-label', "Message")
    n0.append(n8)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "prompt-input-bar")
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "prompt-input-attach")
    n10.setAttribute('aria-label', "Attach files")
    n10.addEventListener('click', () => controller.browse())
    n9.append(n10)
    const n11 = document.createElement('input')
    n11.setAttribute('type', "file")
    n11.setAttribute('multiple', "")
    n11.setAttribute('data-slot', "prompt-input-file")
    n11.setAttribute('tabindex', "-1")
    n9.append(n11)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('select')
      n13.setAttribute('data-slot', "prompt-input-model")
      n13.setAttribute('aria-label', "Model")
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (m: any) => m.id, (m: any) => {
        const n15 = document.createElement('option')
        const n16 = document.createTextNode('')
        n15.append(n16)
        const update = (next: any) => {
          m = next
          attr(n15, 'value', m.id)
          n16.data = text(m.label)
        }
        update(m)
        return { node: n15, update }
      })
      n13.append(n14)
      return { nodes: [n13], update: () => {
        n14list(state.models)
      } }
    }, undefined)
    n9.append(n12)
    const n17 = document.createElement('button')
    n17.setAttribute('type', "submit")
    n17.setAttribute('data-slot', "prompt-input-send")
    n9.append(n17)
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-loading', state.loading ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.files.length > 0))
      attr(n8, 'placeholder', state.placeholder)
      n12show(Boolean(state.models.length > 0))
      attr(n17, 'aria-label', state.loading ? 'Stop' : 'Send')
      n17.toggleAttribute('disabled', Boolean(!state.loading && !state.canSend))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePromptInput(tag = 'us-prompt-input') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputElement)
}
