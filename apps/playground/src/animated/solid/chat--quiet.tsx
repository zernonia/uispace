// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Chat } from '@registry/solid/chat'
import { useLog } from '../../components/solid/log'
import { chatMessages, addReply, sayIn } from '../items'

export function Example() {
  const log = useLog()
  const [messages, setMessages] = createSignal(chatMessages)
  const [typing, setTyping] = createSignal(false)
  return (
    <div data-slot="stack">
      <Chat messages={messages()} typing={typing()} onSend={(e) => { setMessages(sayIn(messages(), e.text)); log(`You sent “${e.text}”`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setMessages(addReply(messages()))}>New message</button><button type="button" onClick={() => setTyping(!typing())}>Typing</button></div>
    </div>
  )
}
