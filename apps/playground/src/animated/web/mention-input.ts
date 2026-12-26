// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMentionInput, type MentionInputElement } from '@registry/web/mention-input'
import { log } from '../../components/web/log'
import { mentionTriggers, mentionDraft } from '../items'

export function mount(root: HTMLElement) {
  defineMentionInput()

  const el = document.createElement('us-mention-input') as MentionInputElement
  const apply = () => {
    el.triggers = mentionTriggers
    el.value = mentionDraft
    el.placeholder = 'Write an update… @ for people, / for actions'
    el.label = 'Update'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(", ")}`)
  })
  root.append(el)
}
