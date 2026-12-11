/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SupportChat } from '@registry/react/support-chat'
import { useLog } from '../../components/react/log'
import { supportMessages, incidentResponders, supportQuick, supportAnswers } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SupportChat heading={'We’re here to help'} subheading={'Ask anything.'} messages={supportMessages} agents={incidentResponders} quick={supportQuick} answers={supportAnswers} onSend={(e) => log(`Sent: ${e.text}`)} />
  )
}
