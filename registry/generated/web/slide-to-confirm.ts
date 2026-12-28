// Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
// For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.
// <us-slide-to-confirm>: set `label`, `mode`, `tone`, `status`, `pendingLabel`, `doneLabel`, `failedLabel`, `holdFor`, `disabled` as properties, listen for "confirm" (the event's detail).
import { createSlideToConfirm, type ConfirmMode, type ConfirmStatus } from '@uispace/core/slide-to-confirm'
import { attr, text } from '@uispace/web/render'

export class SlideToConfirmElement extends HTMLElement {

  #controller = createSlideToConfirm({
    label: undefined,
    mode: undefined,
    tone: undefined,
    status: undefined,
    pendingLabel: undefined,
    doneLabel: undefined,
    failedLabel: undefined,
    holdFor: undefined,
    disabled: undefined,
    onConfirm: (detail) => this.dispatchEvent(new CustomEvent('confirm', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #mode?: ConfirmMode
  get mode(): ConfirmMode | undefined { return this.#mode }
  set mode(value: ConfirmMode | undefined) {
    this.#mode = value
    this.#controller.setMode(value)
  }

  #tone?: 'primary' | 'danger'
  get tone(): 'primary' | 'danger' | undefined { return this.#tone }
  set tone(value: 'primary' | 'danger' | undefined) {
    this.#tone = value
    this.#controller.setTone(value)
  }

  #status?: ConfirmStatus
  get status(): ConfirmStatus | undefined { return this.#status }
  set status(value: ConfirmStatus | undefined) {
    this.#status = value
    this.#controller.setStatus(value)
  }

  #pendingLabel?: string
  get pendingLabel(): string | undefined { return this.#pendingLabel }
  set pendingLabel(value: string | undefined) {
    this.#pendingLabel = value
    this.#controller.setPendingLabel(value)
  }

  #doneLabel?: string
  get doneLabel(): string | undefined { return this.#doneLabel }
  set doneLabel(value: string | undefined) {
    this.#doneLabel = value
    this.#controller.setDoneLabel(value)
  }

  #failedLabel?: string
  get failedLabel(): string | undefined { return this.#failedLabel }
  set failedLabel(value: string | undefined) {
    this.#failedLabel = value
    this.#controller.setFailedLabel(value)
  }

  #holdFor?: number
  get holdFor(): number | undefined { return this.#holdFor }
  set holdFor(value: number | undefined) {
    this.#holdFor = value
    this.#controller.setHoldFor(value)
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#controller.setDisabled(value)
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
    n0.setAttribute('data-slot', "slide-to-confirm")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "slide-to-confirm-track")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "slide-to-confirm-label")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "slide-to-confirm-fill")
    n4.setAttribute('aria-hidden', "true")
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "slide-to-confirm-label")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n4.append(n5)
    n1.append(n4)
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "slide-to-confirm-thumb")
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n8.setAttribute('viewBox', "0 0 20 20")
    n8.setAttribute('aria-hidden', "true")
    n8.setAttribute('data-icon', "go")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n9.setAttribute('d', "m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n10.setAttribute('viewBox', "0 0 20 20")
    n10.setAttribute('aria-hidden', "true")
    n10.setAttribute('data-icon', "wait")
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n11.setAttribute('d', "M10 3a7 7 0 1 0 7 7")
    n10.append(n11)
    n7.append(n10)
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n12.setAttribute('viewBox', "0 0 20 20")
    n12.setAttribute('aria-hidden', "true")
    n12.setAttribute('data-icon', "done")
    const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n13.setAttribute('d', "m4.500 10.500 3.800 3.800 7.500-8.300")
    n12.append(n13)
    n7.append(n12)
    const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n14.setAttribute('viewBox', "0 0 20 20")
    n14.setAttribute('aria-hidden', "true")
    n14.setAttribute('data-icon', "failed")
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n15.setAttribute('d', "m5.500 5.500 9 9M14.500 5.500l-9 9")
    n14.append(n15)
    n7.append(n14)
    n1.append(n7)
    n0.append(n1)
    const n16 = document.createElement('span')
    n16.setAttribute('data-slot', "sr-only")
    n16.setAttribute('role', "status")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-mode', state.mode)
      attr(n0, 'data-tone', state.tone)
      attr(n0, 'data-status', state.status)
      attr(n0, 'data-armed', state.armed ? '' : undefined)
      attr(n0, 'data-disabled', state.disabled ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.armed ? state.hint : state.said)
      n6.data = text(state.armed ? state.hint : state.said)
      attr(n7, 'aria-label', state.label)
      n7.toggleAttribute('disabled', Boolean(state.disabled))
      attr(n7, 'aria-disabled', state.busy ? 'true' : undefined)
      n17.data = text(state.live)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSlideToConfirm(tag = 'us-slide-to-confirm') {
  if (!customElements.get(tag)) customElements.define(tag, SlideToConfirmElement)
}
