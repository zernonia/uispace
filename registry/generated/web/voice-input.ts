// Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.
// <us-voice-input>: set `language`, `transcribe`, `text`, `placeholder`, `sample` as properties, listen for "start", "stop", "cancel", "error" (the event's detail).
import { createVoiceInput } from '@uispace/core/voice-input'
import { attr, text, toggle } from '@uispace/web/render'

export class VoiceInputElement extends HTMLElement {

  #controller = createVoiceInput({
    language: undefined,
    transcribe: undefined,
    text: undefined,
    placeholder: undefined,
    sample: undefined,
    onStart: (detail) => this.dispatchEvent(new CustomEvent('start', { detail })),
    onStop: (detail) => this.dispatchEvent(new CustomEvent('stop', { detail })),
    onCancel: (detail) => this.dispatchEvent(new CustomEvent('cancel', { detail })),
    onError: (detail) => this.dispatchEvent(new CustomEvent('error', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #language?: string
  get language(): string | undefined { return this.#language }
  set language(value: string | undefined) {
    this.#language = value
    this.#controller.setLanguage(value)
  }

  #transcribe?: boolean
  get transcribe(): boolean | undefined { return this.#transcribe }
  set transcribe(value: boolean | undefined) {
    this.#transcribe = value
    this.#controller.setTranscribe(value)
  }

  #text?: string
  get text(): string | undefined { return this.#text }
  set text(value: string | undefined) {
    this.#text = value
    this.#controller.setText(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #sample?: string
  get sample(): string | undefined { return this.#sample }
  set sample(value: string | undefined) {
    this.#sample = value
    this.#controller.setSample(value)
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
    n0.setAttribute('data-slot', "voice-input")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-label', "Voice input")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "voice-input-words")
    n1.setAttribute('aria-live', "polite")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "voice-input-error")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.error)
      } }
    }, () => {
      const n5 = document.createElement('span')
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        const n8 = document.createTextNode('')
        n7.append(n8)
        const n9 = document.createTextNode(" ")
        n7.append(n9)
        const n10 = document.createElement('i')
        const n11 = document.createTextNode('')
        n10.append(n11)
        n7.append(n10)
        return { nodes: [n7], update: () => {
          n8.data = text(state.said)
          n11.data = text(state.next)
        } }
      }, () => {
        const n12 = document.createElement('span')
        n12.setAttribute('data-slot', "voice-input-hint")
        const n13 = document.createTextNode('')
        n12.append(n13)
        return { nodes: [n12], update: () => {
          n13.data = text(state.on ? 'Listening…' : state.hint)
        } }
      })
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6show(Boolean(state.text))
      } }
    })
    n1.append(n2)
    n0.append(n1)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "voice-input-bar")
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "voice-input-cancel")
    n15.setAttribute('aria-label', "Cancel")
    n15.addEventListener('click', () => controller.cancel())
    n14.append(n15)
    const n16 = document.createElement('canvas')
    n16.setAttribute('data-slot', "voice-input-wave")
    n16.setAttribute('aria-hidden', "true")
    n14.append(n16)
    const n17 = document.createElement('time')
    n17.setAttribute('data-slot', "voice-input-time")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n14.append(n17)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "voice-input-button")
    n19.addEventListener('click', () => controller.toggle())
    const n20 = document.createElement('i')
    n20.setAttribute('aria-hidden', "true")
    n19.append(n20)
    n14.append(n19)
    n0.append(n14)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-phase', state.phase)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.error))
      n15.toggleAttribute('inert', Boolean(state.on ? undefined : true))
      n18.data = text(state.time)
      attr(n19, 'aria-label', state.label)
      attr(n19, 'aria-pressed', state.on ? 'true' : 'false')
      attr(n19, 'aria-busy', state.wait ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'voice-input', controller: controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineVoiceInput(tag = 'us-voice-input') {
  if (!customElements.get(tag)) customElements.define(tag, VoiceInputElement)
}
