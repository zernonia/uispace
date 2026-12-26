// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.
// <us-chat>: set `messages`, `typing` as properties, listen for "send" (the event's detail).
import { createChat, type ChatMessage } from '@uispace/core/chat'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ChatElement extends HTMLElement {

  #controller = createChat({
    messages: [] as ChatMessage[],
    typing: undefined,
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #messages: ChatMessage[] = [] as ChatMessage[]
  get messages(): ChatMessage[] { return this.#messages }
  set messages(value: ChatMessage[]) {
    this.#messages = value
    this.#controller.setMessages(value)
  }

  #typing?: boolean
  get typing(): boolean | undefined { return this.#typing }
  set typing(value: boolean | undefined) {
    this.#typing = value
    this.#controller.setTyping(value)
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
    n0.setAttribute('data-slot', "chat")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "chat-list")
    n1.setAttribute('role', "log")
    n1.setAttribute('aria-live', "polite")
    n1.setAttribute('aria-label', "Messages")
    n1.setAttribute('tabindex', "0")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (row: any) => row.id, (row: any) => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "chat-message")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "chat-bubble")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "chat-time")
        const n8 = document.createTextNode('')
        n7.append(n8)
        return { nodes: [n7], update: () => {
          n8.data = text(row.time ?? '')
        } }
      }, undefined)
      n3.append(n6)
      const update = (next: any) => {
        row = next
        attr(n3, 'data-from', row.from)
        attr(n3, 'data-first', row.first ? '' : undefined)
        attr(n3, 'data-last', row.last ? '' : undefined)
        n5.data = text(row.text)
        n6show(Boolean(row.last && row.time))
      }
      update(row)
      return { node: n3, update }
    })
    n1.append(n2)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "chat-message")
      n10.setAttribute('data-from', "them")
      n10.setAttribute('data-first', "")
      n10.setAttribute('data-last', "")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "chat-typing")
      n11.setAttribute('role', "img")
      n11.setAttribute('aria-label', "Typing")
      const n12 = document.createElement('i')
      n11.append(n12)
      const n13 = document.createElement('i')
      n11.append(n13)
      const n14 = document.createElement('i')
      n11.append(n14)
      n10.append(n11)
      return { nodes: [n10], update: () => {
      } }
    }, undefined)
    n1.append(n9)
    n0.append(n1)
    const n15 = document.createElement('form')
    n15.setAttribute('data-slot', "chat-form")
    const n16 = document.createElement('input')
    n16.setAttribute('data-slot', "chat-input")
    n16.setAttribute('placeholder', "Message…")
    n16.setAttribute('aria-label', "Message")
    n16.setAttribute('autocomplete', "off")
    n15.append(n16)
    const n17 = document.createElement('button')
    n17.setAttribute('type', "submit")
    n17.setAttribute('data-slot', "chat-send")
    n17.setAttribute('aria-label', "Send")
    const n18 = document.createTextNode("↑")
    n17.append(n18)
    n15.append(n17)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.rows)
      n9show(Boolean(state.typing))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'chat', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineChat(tag = 'us-chat') {
  if (!customElements.get(tag)) customElements.define(tag, ChatElement)
}
