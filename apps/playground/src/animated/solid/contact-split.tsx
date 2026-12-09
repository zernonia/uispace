// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ContactSplit } from '@registry/solid/contact-split'
import { useLog } from '../../components/solid/log'
import { contactWays } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ContactSplit heading={'Talk to a human'} subheading={'Questions about licences, a bug in a block, or a talk invitation: we read everything.'} ways={contactWays} city={'Kuala Lumpur'} onSend={(e) => log(`Sent (${e.topic}) from ${e.email}`)} />
  )
}
