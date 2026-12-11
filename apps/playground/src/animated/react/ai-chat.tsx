/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AiChat } from '@registry/react/ai-chat'
import { useLog } from '../../components/react/log'
import { chatMessages, assistantReplies, sourceLinks } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AiChat heading={'Ask the assistant'} subheading={'It answers from your docs and cites them.'} messages={chatMessages} replies={assistantReplies} sources={sourceLinks} onSend={(e) => log(`Sent: ${e.text}`)} />
  )
}
