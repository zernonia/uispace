// An assistant chat: send a message and it answers after a moment of typing, with the sources it
// used listed beside the conversation.
import { define } from '../define'
import type { ChatMessage } from '../components/chat'
import type { Source } from '../components/sources'
export type { ChatMessage, Source }

type Options = { heading?: string; subheading?: string; messages: ChatMessage[]; replies?: string[]; sources?: Source[]; onSend?: (e: { text: string }) => void }

export function createAiChat(options: Options) {
  let n = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const now = () => new Date().toTimeString().slice(0, 5)
  return define(options, {
    props: ['heading', 'subheading', 'messages', 'replies', 'sources'],
    defaults: { replies: ['On it — here is what I found.'], sources: [] },
    local: { messages: null as ChatMessage[] | null, typing: false },
    reveal: 0.15,
    view: (p, l) => {
      const sources = p.sources ?? []
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', messages: l.messages ?? p.messages ?? [], typing: l.typing, sources, count: `${sources.length} cited` }
    },
    actions: (ctx) => {
      const all = () => ctx.local().messages ?? ctx.props().messages ?? []
      return {
        send(text: string) {
          ctx.update({ messages: [...all(), { id: `me-${++n}`, from: 'me', text, time: now() }], typing: true })
          ctx.emit('send', { text })
          clearTimeout(timer)
          const replies = ctx.props().replies ?? []
          const reply = replies[(n - 1) % Math.max(1, replies.length)] ?? 'Noted.'
          timer = setTimeout(() => ctx.update({ messages: [...all(), { id: `them-${n}`, from: 'them', text: reply, time: now() }], typing: false }), 1100)
        },
      }
    },
    mount: () => () => clearTimeout(timer),
  })
}
