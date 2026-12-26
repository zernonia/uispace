// Generated from registry/support-chat/support-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Support chat: who is online, the conversation, and quick replies that send themselves.
// <us-support-chat>: set `heading`, `subheading`, `messages`, `agents`, `quick`, `answers` as properties, listen for "send" (the event's detail).
import { createSupportChat, type ChatMessage, type Avatar } from '@uispace/core/blocks/support-chat'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineAvatarStack } from './avatar-stack'
import { defineStatus } from './status'
import { defineChat } from './chat'

export class SupportChatElement extends HTMLElement {

  #controller = createSupportChat({
    heading: undefined,
    subheading: undefined,
    messages: [] as ChatMessage[],
    agents: [] as Avatar[],
    quick: undefined,
    answers: undefined,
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

  #agents: Avatar[] = [] as Avatar[]
  get agents(): Avatar[] { return this.#agents }
  set agents(value: Avatar[]) {
    this.#agents = value
    this.#controller.setAgents(value)
  }

  #quick?: string[]
  get quick(): string[] | undefined { return this.#quick }
  set quick(value: string[] | undefined) {
    this.#quick = value
    this.#controller.setQuick(value)
  }

  #answers?: Record<string, string>
  get answers(): Record<string, string> | undefined { return this.#answers }
  set answers(value: Record<string, string> | undefined) {
    this.#answers = value
    this.#controller.setAnswers(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAvatarStack()
    defineStatus()
    defineChat()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "support-chat")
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
    n7.setAttribute('data-slot', "support-chat-card")
    const n8 = document.createElement('header')
    const n9 = document.createElement('us-avatar-stack') as any
    n8.append(n9)
    const n10 = document.createElement('div')
    const n11 = document.createElement('b')
    const n12 = document.createTextNode("Support")
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('small')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n8.append(n10)
    const n15 = document.createElement('us-status') as any
    n15.status = "online"
    n15.label = "Online"
    n8.append(n15)
    n7.append(n8)
    const n16 = document.createElement('us-chat') as any
    n16.addEventListener('send', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.send($event.text) })
    n7.append(n16)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "support-chat-quick")
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (x: any) => x.id, (x: any) => {
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.addEventListener('click', () => controller.send(x.q))
      const n20 = document.createTextNode('')
      n19.append(n20)
      const update = (next: any) => {
        x = next
        n20.data = text(x.q)
      }
      update(x)
      return { node: n19, update }
    })
    n17.append(n18)
    n7.append(n17)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.items !== (state.agents)) n9.items = state.agents
      if (n9.max !== (3)) n9.max = 3
      n14.data = text(state.reply)
      if (n16.messages !== (state.messages)) n16.messages = state.messages
      if (n16.typing !== (state.typing)) n16.typing = state.typing
      n18list(state.quick)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'support-chat', controller: controller, agent: {'actions':{'send':'Send a message to support: pass the text.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSupportChat(tag = 'us-support-chat') {
  if (!customElements.get(tag)) customElements.define(tag, SupportChatElement)
}
