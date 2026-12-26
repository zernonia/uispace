/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MentionInput } from '@registry/react/mention-input'
import { useLog } from '../../components/react/log'
import { mentionTriggers, mentionDraft } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MentionInput triggers={mentionTriggers} value={mentionDraft} placeholder={'Write an update… @ for people, / for actions'} label={'Update'} onValueChange={(e) => log(`${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(", ")}`)} />
  )
}
