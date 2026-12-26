// Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.
// <us-ai-chat>: set `heading`, `subheading`, `messages`, `replies`, `sources` as properties, listen for "send" (the event's detail).
import { createAiChat, type ChatMessage, type Source } from '@uispace/core/blocks/ai-chat'
import { attr, text, toggle } from '@uispace/web/render'
import { defineChat } from './chat'
import { defineSources } from './sources'

export class AiChatElement extends HTMLElement {

  #controller = createAiChat({
    heading: undefined,
    subheading: undefined,
    messages: [] as ChatMessage[],
    replies: undefined,
    sources: undefined,
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #messages: ChatMessage[] = [] as ChatMessage[]
  get messages(): ChatMessage[] { return this.#messages }
  set messages(value: ChatMessage[]) {
    this.#messages = value
    this.#controller.setMessages(value)
  }

  #replies?: string[]
  get replies(): string[] | undefined { return this.#replies }
  set replies(value: string[] | undefined) {
    this.#replies = value
    this.#controller.setReplies(value)
  }

  #sources?: Source[]
  get sources(): Source[] | undefined { return this.#sources }
  set sources(value: Source[] | undefined) {
    this.#sources = value
    this.#controller.setSources(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineChat()
    defineSources()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "ai-chat")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "ai-chat-grid")
    const n8 = document.createElement('us-chat') as any
    n8.addEventListener('send', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.send($event.text) })
    n7.append(n8)
    const n9 = document.createElement('article')
    n9.setAttribute('data-slot', "block-panel")
    n9.setAttribute('data-panel', "sources")
    const n10 = document.createElement('header')
    n10.setAttribute('data-slot', "block-panel-head")
    const n11 = document.createElement('h3')
    const n12 = document.createTextNode("Sources")
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "block-note")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n9.append(n10)
    const n15 = document.createElement('us-sources') as any
    n9.append(n15)
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.messages !== (state.messages)) n8.messages = state.messages
      if (n8.typing !== (state.typing)) n8.typing = state.typing
      n14.data = text(state.count)
      if (n15.items !== (state.sources)) n15.items = state.sources
      if (n15.open !== (true)) n15.open = true
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-chat', controller: controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAiChat(tag = 'us-ai-chat') {
  if (!customElements.get(tag)) customElements.define(tag, AiChatElement)
}
