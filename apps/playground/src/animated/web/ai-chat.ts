// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAiChat, type AiChatElement } from '@registry/web/ai-chat'
import { log } from '../../components/web/log'
import { chatMessages, assistantReplies, sourceLinks } from '../items'

export function mount(root: HTMLElement) {
  defineAiChat()

  const el = document.createElement('us-ai-chat') as AiChatElement
  const apply = () => {
    el.heading = 'Ask the assistant'
    el.subheading = 'It answers from your docs and cites them.'
    el.messages = chatMessages
    el.replies = assistantReplies
    el.sources = sourceLinks
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent: ${e.text}`)
  })
  root.append(el)
}
