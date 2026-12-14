// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.
// <us-status>: set `status`, `label` as properties, listen for  (the event's detail).
import { createStatus, type StatusKind } from '@uispace/core/status'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class StatusElement extends HTMLElement {

  #given?: Node[]
  #controller = createStatus({
    status: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void

  #status?: StatusKind
  get status(): StatusKind | undefined { return this.#status }
  set status(value: StatusKind | undefined) {
    this.#status = value
    this.#controller.setStatus(value)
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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "status")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "status-dot")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "status-label")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-status', state.status)
      n3.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'status', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineStatus(tag = 'us-status') {
  if (!customElements.get(tag)) customElements.define(tag, StatusElement)
}
