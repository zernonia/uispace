/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ContactForm } from '@registry/react/contact-form'
import { useLog } from '../../components/react/log'
import { contactDetails } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ContactForm title={'Talk to us'} subtitle={'Questions about Pro, licences or a custom component? We’re happy to help.'} details={contactDetails} onSend={(e) => log(`Sent by ${e.name}`)} />
  )
}
