/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { useLog } from '../../components/react/log'
import { newsletterColumns } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FooterNewsletter brand={'uispace'} tagline={'Motion-first components for every framework.'} columns={newsletterColumns} note={'Made in Kuala Lumpur'} onSubscribe={(e) => log(`Subscribed ${e.email}`)} onNavigate={(e) => log(`Go to ${e.label}`)} />
  )
}
