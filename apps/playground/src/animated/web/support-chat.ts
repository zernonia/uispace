// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSupportChat, type SupportChatElement } from '@registry/web/support-chat'
import { log } from '../../components/web/log'
import { supportMessages, incidentResponders, supportQuick, supportAnswers } from '../items'

export function mount(root: HTMLElement) {
  defineSupportChat()

  const el = document.createElement('us-support-chat') as SupportChatElement
  const apply = () => {
    el.heading = 'We’re here to help'
    el.subheading = 'Ask anything.'
    el.messages = supportMessages
    el.agents = incidentResponders
    el.quick = supportQuick
    el.answers = supportAnswers
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent: ${e.text}`)
  })
  root.append(el)
}
