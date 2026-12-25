// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineChat, type ChatElement } from '@registry/web/chat'
import { log } from '../../components/web/log'
import { chatMessages, addReply, sayIn } from '../items'

export function mount(root: HTMLElement) {
  defineChat()
  let messages = chatMessages
  let typing = false
  const el = document.createElement('us-chat') as ChatElement
  const apply = () => {
    el.messages = messages
    el.typing = typing
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    messages = sayIn(messages, e.text)
    apply()
    log(root, `You sent “${e.text}”`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New message"
  b0.addEventListener('click', () => {
    messages = addReply(messages)
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Typing"
  b1.addEventListener('click', () => {
    typing = !typing
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}
