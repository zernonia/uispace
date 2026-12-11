// Support chat: who's on and online, the conversation, and quick replies that send themselves.
import { define } from '../define'
import type { ChatMessage } from '../components/chat'
import type { Avatar } from '../components/avatar-stack'
export type { ChatMessage, Avatar }

type Options = { heading?: string; subheading?: string; messages: ChatMessage[]; agents: Avatar[]; quick?: string[]; answers?: Record<string, string>; onSend?: (e: { text: string }) => void }

export function createSupportChat(options: Options) {
  let n = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const now = () => new Date().toTimeString().slice(0, 5)
  return define(options, {
    props: ['heading', 'subheading', 'messages', 'agents', 'quick', 'answers'],
    defaults: { quick: [], answers: {} },
    local: { messages: null as ChatMessage[] | null, typing: false, used: [] as string[] },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      messages: l.messages ?? p.messages ?? [],
      typing: l.typing,
      agents: p.agents ?? [],
      quick: (p.quick ?? []).filter((q) => !l.used.includes(q)).map((q) => ({ id: q, q })),
      reply: `Usually replies in a few minutes · ${(p.agents ?? []).length} online`,
    }),
    actions: (ctx) => {
      const all = () => ctx.local().messages ?? ctx.props().messages ?? []
      return {
        send(text: string) {
          ctx.update({ messages: [...all(), { id: `me-${++n}`, from: 'me', text, time: now() }], typing: true, used: [...ctx.local().used, text] })
          ctx.emit('send', { text })
          clearTimeout(timer)
          const answer = ctx.props().answers?.[text] ?? 'Thanks! Someone from the team will be with you shortly.'
          timer = setTimeout(() => ctx.update({ messages: [...all(), { id: `them-${n}`, from: 'them', text: answer, time: now() }], typing: false }), 1000)
        },
      }
    },
    mount: () => () => clearTimeout(timer),
  })
}
